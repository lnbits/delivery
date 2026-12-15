use rust_decimal::{Decimal, RoundingStrategy, prelude::ToPrimitive};
use serde_json::{Value, json};

pub type Result<T> = std::result::Result<T, &'static str>;

pub const DEFAULTS: [&str; 11] = [
    "Africa",
    "Asia",
    "Europe",
    "UK/Ireland",
    "North America",
    "South America",
    "Central America",
    "Caribbean",
    "Oceania",
    "Middle East",
    "Antarctica",
];

pub fn label(value: &Value) -> Result<&str> {
    value
        .as_str()
        .map(str::trim)
        .filter(|s| !s.is_empty() && s.len() <= 255)
        .ok_or("Expected a non-empty label up to 255 bytes.")
}

pub fn labels(value: &Value) -> Result<Vec<&str>> {
    let values = value.as_array().ok_or("Expected a list of regions.")?;
    let mut result = Vec::new();
    for item in values {
        let name = label(item)?;
        if result.contains(&name) {
            return Err("Duplicate region.");
        }
        result.push(name);
    }
    Ok(result)
}

pub fn settings(input: &Value, currencies: &[String]) -> Result<Value> {
    let currency = label(&input["currency"])?;
    if !matches!(currency, "sat" | "yen")
        && !currencies.iter().any(|c| c.eq_ignore_ascii_case(currency))
    {
        return Err("Unsupported currency.");
    }
    let mut available = labels(&input["available_regions"])?;
    if available.is_empty() {
        available = DEFAULTS.to_vec();
    }
    Ok(json!({"currency":currency,"available_regions":available}))
}

pub fn region(input: &Value, rows: &[Value], id: &str) -> Result<Value> {
    let selected = labels(&input["regions"])?;
    if selected.is_empty() {
        return Err("Select at least one region.");
    }
    for row in rows {
        if row["id"] != id
            && labels(&row["regions"])?
                .iter()
                .any(|item| selected.contains(item))
        {
            return Err("Region already assigned.");
        }
    }
    let threshold = &input["weight_threshold"];
    let per_g = &input["price_per_g"];
    Ok(json!({
        "name":label(&input["name"])?,
        "regions":selected,
        "price":number(decimal(&input["price"])?)?,
        "weight_threshold": if threshold.is_null(){None}else{Some(weight(threshold)?)},
        "price_per_g": if per_g.is_null(){None}else{Some(number(decimal(per_g)?)?)}
    }))
}

pub fn method(input: &Value, rows: &[Value]) -> Result<Value> {
    let selected = match input.get("regions") {
        Some(v) => labels(v)?,
        None => vec![],
    };
    if selected
        .iter()
        .any(|id| !rows.iter().any(|row| row["id"] == *id))
    {
        return Err("Invalid region.");
    }
    let fee = input
        .get("cost_percentage")
        .map(decimal)
        .transpose()?
        .unwrap_or_default();
    Ok(json!({"title":label(&input["title"])?,"cost_percentage":number(fee)?,"regions":selected}))
}

pub fn quote(
    input: &Value,
    settings: &Value,
    regions: &[Value],
    methods: &[Value],
) -> Result<Value> {
    let name = label(&input["region"])?;
    let grams = weight(&input["weight"])?;
    let currency = label(&settings["currency"])?;
    if !labels(&settings["available_regions"])?.contains(&name) {
        return Err("Region is not available.");
    }
    let mut matched = None;
    for row in regions {
        if labels(&row["regions"])?.contains(&name) {
            let amount = decimal(&row["price"])?;
            if matched.is_none_or(|(price, _)| amount < price) {
                matched = Some((amount, row));
            }
        }
    }
    let (mut base, rule) = matched.ok_or("Region not found for any pricing rule.")?;
    if let Some(threshold) = rule["weight_threshold"].as_u64()
        && !rule["price_per_g"].is_null()
    {
        let additional = Decimal::from(grams.saturating_sub(threshold))
            .checked_mul(decimal(&rule["price_per_g"])?)
            .ok_or("Price overflow.")?;
        base = base.checked_add(additional).ok_or("Price overflow.")?;
    }
    let (method, pct) = if input["method"].is_null() || input["method"] == "" {
        (&Value::Null, Decimal::ZERO)
    } else {
        let key = label(&input["method"])?;
        let m = methods
            .iter()
            .find(|m| m["id"] == key)
            .or_else(|| methods.iter().find(|m| m["title"] == key))
            .ok_or("Method not found.")?;
        let ids = labels(&m["regions"])?;
        if !ids.is_empty() && !ids.contains(&label(&rule["id"])?) {
            return Err("Method not available for this region.");
        }
        (m, decimal(&m["cost_percentage"])?)
    };
    let fee = base
        .checked_mul(pct)
        .and_then(|v| v.checked_div(Decimal::ONE_HUNDRED))
        .ok_or("Price overflow.")?;
    let places = if matches!(
        currency.to_ascii_lowercase().as_str(),
        "sat" | "yen" | "jpy"
    ) {
        0
    } else {
        2
    };
    let rounded = |price: Decimal| {
        number(price.round_dp_with_strategy(places, RoundingStrategy::MidpointAwayFromZero))
    };
    let total = rounded(base.checked_add(fee).ok_or("Price overflow.")?)?;
    Ok(
        json!({"regions_id":rule["id"],"regions_name":rule["name"],"regions":rule["regions"],"region":name,
        "weight":grams,"base_price":rounded(base)?,"cost_percentage":number(pct)?,"method_fee":rounded(fee)?,
        "final_price":total,"fiat_price":total,"currency":currency,"method_id":method["id"],"method_title":method["title"]}),
    )
}

fn weight(value: &Value) -> Result<u64> {
    value
        .as_u64()
        .or_else(|| value.as_str()?.parse().ok())
        .filter(|n| *n <= i64::MAX as u64)
        .ok_or("Weight must be a whole number of grams, zero or greater.")
}

fn decimal(value: &Value) -> Result<Decimal> {
    let raw = value.to_string();
    let text = value.as_str().unwrap_or(&raw);
    text.parse::<Decimal>()
        .or_else(|_| Decimal::from_scientific(text))
        .ok()
        .filter(|v| *v >= Decimal::ZERO)
        .ok_or("Enter a non-negative number.")
}

fn number(value: Decimal) -> Result<f64> {
    value
        .to_f64()
        .filter(|v| *v < 9_007_199_254_740_992.)
        .ok_or("Price out of range.")
}

#[cfg(test)]
mod tests {
    use super::*;
    fn example() -> (Value, Value, Value) {
        (
            json!({"currency":"USD","available_regions":["Europe","Asia"]}),
            json!({"id":"a","regions":["Europe"],"name":"EU","price":1.005,"weight_threshold":20,"price_per_g":0.1}),
            json!({"id":"b","title":"Fast","regions":["a"],"cost_percentage":10}),
        )
    }
    #[test]
    fn settings_reset() {
        let v = settings(&json!({"available_regions":[],"currency":"sat"}), &[]).unwrap();
        assert_eq!(v["available_regions"], json!(DEFAULTS));
        assert!(settings(&v, &[]).is_ok());
        assert!(settings(&json!({"currency":"XX","available_regions":[]}), &[]).is_err());
    }
    #[test]
    fn validate_assignments() {
        let (_, r, m) = example();
        let rows = [r.clone()];
        assert!(region(&r, &rows, "a").is_ok());
        assert!(region(&r, &rows, "new").is_err());
        assert!(method(&m, &rows).is_ok());
        assert!(method(&m, &[]).is_err());
        assert!(labels(&json!(["A", " A "])).is_err());
        assert!(
            region(
                &json!({"name":"A","regions":["Asia"],"price":"-1"}),
                &[],
                "a"
            )
            .is_err()
        );
    }
    #[test]
    fn reassignment_uses_current_region_ownership() {
        let (_, mut input, _) = example();
        let other = json!({"id":"other","regions":["Asia"]});
        let rows = [input.clone(), other];
        input["regions"] = json!(["Europe", "Asia"]);
        assert_eq!(
            region(&input, &rows, "a").unwrap_err(),
            "Region already assigned."
        );
        assert!(region(&input, &rows[..1], "a").is_ok());
    }
    #[test]
    fn round_components_independently() {
        let (s, r, m) = example();
        let input = json!({"region":"Europe","weight":20,"method":"Fast"});
        let q = quote(&input, &s, &[r], &[m]).unwrap();
        assert_eq!(q["base_price"], 1.01);
        assert_eq!(q["method_fee"], 0.1);
        assert_eq!(q["final_price"], 1.11);
        assert_eq!(q["method_id"], "b");
    }
    #[test]
    fn charge_only_excess_grams() {
        let (mut s, r, _) = example();
        s["currency"] = json!("JPY");
        let q = quote(&json!({"region":"Europe","weight":25}), &s, &[r], &[]).unwrap();
        assert_eq!(q["final_price"], 2.0);
        assert!(q["method_id"].is_null());
    }
    #[test]
    fn invalid_quotes() {
        let (s, r, mut m) = example();
        m["regions"] = json!(["other"]);
        for request in [
            json!({"region":"Europe","weight":1,"method":"b"}),
            json!({"region":"Asia","weight":3}),
            json!({"region":"Europe","weight":-1}),
            json!({"region":"Europe","weight":1.2}),
            json!({"region":"Europe","weight":1,"method":"unknown"}),
            json!({"region":"Africa","weight":0}),
        ] {
            assert!(
                quote(
                    &request,
                    &s,
                    std::slice::from_ref(&r),
                    std::slice::from_ref(&m)
                )
                .is_err()
            );
        }
    }
    #[test]
    fn overflow() {
        let (s, mut r, _) = example();
        r["price_per_g"] = json!(999999999999999_i64);
        assert!(quote(&json!({"region":"Europe","weight":i64::MAX}), &s, &[r], &[]).is_err());
    }
}
