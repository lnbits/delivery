use crate::pricing::{self, Result, label};
use lnbits::extension::{host, utils_currencies};
use serde_json::{Value, json};

wit_bindgen::generate!({path:"wasm/delivery.wit",world:"delivery",generate_all});
struct Delivery;
export!(Delivery);

macro_rules! routes {
    ($($name:ident($input:ident) => $status:literal, $handler:expr;)+) => {
        impl Guest for Delivery {
            $(fn $name(raw:String)->String{
                request(raw,$status,|$input|$handler)
            })+
        }
    };
}

routes! {
    get_settings(_v)=>200, settings(None);
    update_settings(v)=>200, update_settings(v);
    currencies(_v)=>200, Ok(json!({"currencies":utils_currencies::list_currencies().currencies}));
    create_region(v)=>201, save("regions",v,None);
    update_region(v)=>201, save("regions",v,Some(label(&v["regionId"])?));
    get_region(v)=>200, get("regions",label(&v["regionId"])?,None);
    delete_region(v)=>200, remove("regions",label(&v["regionId"])?);
    list_regions(v)=>200, page("regions",v,None);
    create_method(v)=>201, save("methods",v,None);
    update_method(v)=>200, save("methods",v,Some(label(&v["methodId"])?));
    get_method(v)=>200, get("methods",label(&v["methodId"])?,None);
    delete_method(v)=>200, remove("methods",label(&v["methodId"])?);
    list_methods(v)=>200, page("methods",v,None);
    available(_v)=>200, Ok(json!({"regions":all("regions",None)?,"methods":all("methods",None)?,"available_regions":settings(None)?["available_regions"]}));
    quote(v)=>200, pricing::quote(v,&settings(None)?,&all("regions",None)?,&all("methods",None)?);
}

fn request(raw: String, status: u16, handler: impl FnOnce(&Value) -> Result<Value>) -> String {
    let response = serde_json::from_str::<Value>(&raw)
        .map_err(|_| "Invalid JSON.")
        .and_then(|v| handler(&v));
    match response {
        Ok(body) => json!({"status":status,"body":body}),
        Err(detail) => {
            json!({"status":if detail=="Record not found."{404}else{400},"body":{"detail":detail}})
        }
    }
    .to_string()
}

fn settings(tx: Option<&str>) -> Result<Value> {
    if let Some(row) = all("settings", tx)?.pop() {
        return Ok(row);
    }
    Ok(json!({"currency":"sat","available_regions":pricing::DEFAULTS}))
}

fn update_settings(input: &Value) -> Result<Value> {
    let mut row = pricing::settings(input, &utils_currencies::list_currencies().currencies)?;
    transaction(|tx| {
        row["id"] = settings(Some(tx))?
            .get("id")
            .cloned()
            .unwrap_or_else(new_id);
        row["updated_at"] = json!(host::now().timestamp);
        put("settings", row, tx)
    })
}

fn save(table: &str, input: &Value, existing: Option<&str>) -> Result<Value> {
    transaction(|tx| {
        let now = json!(host::now().timestamp);
        let (id, created) = match existing {
            Some(id) => (json!(id), get(table, id, Some(tx))?["created_at"].clone()),
            None => (new_id(), now.clone()),
        };
        let regions = all("regions", Some(tx))?;
        let mut row = if table == "regions" {
            pricing::region(input, &regions, label(&id)?)?
        } else {
            pricing::method(input, &regions)?
        };
        row["id"] = id;
        row["created_at"] = created;
        row["updated_at"] = now;
        put(table, row, tx)
    })
}

fn new_id() -> Value {
    json!(host::random_id(&host::Prefix { prefix: "d".into() }).id)
}

fn put(table: &str, row: Value, tx: &str) -> Result<Value> {
    if !host::storage_set(&host::Write {
        tx_id: Some(tx.into()),
        table: table.into(),
        data_json: row.to_string(),
    })
    .ok
    {
        return Err("Save failed.");
    }
    Ok(row)
}

fn get(table: &str, id: &str, tx: Option<&str>) -> Result<Value> {
    let data = host::storage_get(&host::Key {
        tx_id: tx.map(str::to_owned),
        table: table.into(),
        id: id.into(),
    })
    .data_json
    .ok_or("Record not found.")?;
    serde_json::from_str(&data).map_err(|_| "Invalid stored record.")
}

fn remove(table: &str, id: &str) -> Result<Value> {
    transaction(|tx| {
        get(table, id, Some(tx))?;
        if !host::storage_delete(&host::Key {
            tx_id: Some(tx.into()),
            table: table.into(),
            id: id.into(),
        })
        .ok
        {
            return Err("Delete failed.");
        }
        Ok(
            json!({"success":true,"message":if table=="methods"{"Method Deleted"}else{"Regions Deleted"}}),
        )
    })
}

fn page(table: &str, input: &Value, tx: Option<&str>) -> Result<Value> {
    let fields = match table {
        "regions" => vec![
            "name",
            "regions",
            "price",
            "price_per_g",
            "weight_threshold",
        ],
        "methods" => vec!["title", "regions", "cost_percentage"],
        _ => vec![],
    };
    let sort = input["sortby"]
        .as_str()
        .or(input["sortBy"].as_str())
        .unwrap_or("updated_at");
    if !fields.contains(&sort) && !matches!(sort, "id" | "created_at" | "updated_at") {
        return Err("Invalid sort field.");
    }
    let arg = |key: &str, default: u32| {
        input
            .get(key)
            .map(|s| {
                s.as_str()
                    .ok_or("Invalid pagination.")?
                    .parse::<u32>()
                    .map_err(|_| "Invalid pagination.")
            })
            .unwrap_or(Ok(default))
    };
    let limit = arg("limit", 10)?;
    if limit > 1000 {
        return Err("Limit may not exceed 1000.");
    }
    let page = host::storage_get_paginated(&host::PageRequest {
        tx_id: tx.map(str::to_owned),
        table: table.into(),
        search: input["search"].as_str().unwrap_or_default().into(),
        search_fields: fields.into_iter().map(String::from).collect(),
        sort_by: sort.into(),
        descending: input["direction"] != "asc",
        filters_json: "{}".into(),
        limit,
        offset: arg("offset", 0)?,
    });
    let rows: Vec<Value> =
        serde_json::from_str(&page.rows_json).map_err(|_| "Invalid stored data.")?;
    Ok(json!({"data":rows,"total":page.total}))
}

fn all(table: &str, tx: Option<&str>) -> Result<Vec<Value>> {
    let mut rows = Vec::new();
    loop {
        let mut batch = page(
            table,
            &json!({"limit":"1000","offset":rows.len().to_string(),"sortby":"id"}),
            tx,
        )?;
        let data = batch["data"].as_array_mut().ok_or("Invalid stored data.")?;
        if data.is_empty() {
            return Ok(rows);
        }
        rows.append(data);
        if rows.len() as u64 >= batch["total"].as_u64().ok_or("Invalid row count.")? {
            return Ok(rows);
        }
    }
}

fn transaction<T>(op: impl FnOnce(&str) -> Result<T>) -> Result<T> {
    let tx = host::storage_start_transaction();
    match op(&tx.tx_id) {
        Ok(value) if host::storage_commit_transaction(&tx).ok => Ok(value),
        Ok(_) => Err("Storage commit failed."),
        Err(error) => {
            host::storage_rollback_transaction(&tx);
            Err(error)
        }
    }
}
