const bridge = window.deliveryBridge
const notify = error =>
  bridge.request({
    action: 'ui.notify',
    level: 'negative',
    message: error.message
  })
const request = async (method, path, _, body) => ({
  data: await bridge.call(path, method, body)
})
const confirmDialog = message => Quasar.Dialog.create({message, cancel: true})
function relativeTime(seconds) {
  const delta = Number(seconds) - Date.now() / 1000
  for (const [unit, amount] of [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
    ['second', 1]
  ]) {
    if (Math.abs(delta) >= amount || unit === 'second')
      return new Intl.RelativeTimeFormat().format(
        Math.round(delta / amount),
        unit
      )
  }
}
function filters(table, props) {
  const p = (table.pagination = props?.pagination || table.pagination)
  const limit = p.rowsPerPage || 1000
  return new URLSearchParams({
    limit,
    offset: limit * (p.page - 1),
    sortby: p.sortBy || 'updated_at',
    direction: p.descending ? 'desc' : 'asc',
    search: table.search || ''
  })
}
function exportCSV(cols, rows, filename) {
  return bridge
    .request({
      action: 'ui.download_csv',
      filename,
      columns: cols.map(c => c.label),
      rows: rows.map(r => cols.map(c => String(r[c.field] ?? '')))
    })
    .catch(notify)
}
const page = {
  render,
  data: function () {
    return {
      currencyOptions: ['sat'],
      defaultRegions: [
        'Africa',
        'Asia',
        'Europe',
        'UK/Ireland',
        'North America',
        'South America',
        'Central America',
        'Caribbean',
        'Oceania',
        'Middle East',
        'Antarctica'
      ],
      settingsFormDialog: {
        show: false,
        data: {
          available_regions: []
        }
      },

      regionsFormDialog: {
        show: false,
        data: {
          name: null,
          regions: [],
          price: null,
          weight_threshold: null,
          price_per_g: null
        }
      },
      regionsList: [],
      regionsTable: {
        search: '',
        loading: false,
        columns: [
          {
            name: 'name',
            align: 'left',
            label: 'Name',
            field: 'name',
            sortable: true
          },
          {
            name: 'regions',
            align: 'left',
            label: 'Regions',
            field: 'regions',
            sortable: true
          },
          {
            name: 'price',
            align: 'left',
            label: 'Price',
            field: 'price',
            sortable: true
          },
          {
            name: 'weight_threshold',
            align: 'left',
            label: 'Weight threshold in grams',
            field: 'weight_threshold',
            sortable: true
          },
          {
            name: 'price_per_g',
            align: 'left',
            label: 'Price per gram',
            field: 'price_per_g',
            sortable: true
          },
          {
            name: 'updated_at',
            align: 'left',
            label: 'Updated At',
            field: 'updated_at',
            sortable: true
          },
          {name: 'id', align: 'left', label: 'ID', field: 'id', sortable: true}
        ],
        pagination: {
          sortBy: 'updated_at',
          rowsPerPage: 10,
          page: 1,
          descending: true,
          rowsNumber: 10
        }
      },

      methodsFormDialog: {
        show: false,
        data: {
          title: null,
          cost_percentage: 0,
          regions: []
        }
      },
      methodsList: [],
      methodsTable: {
        search: '',
        loading: false,
        columns: [
          {
            name: 'title',
            align: 'left',
            label: 'Title',
            field: 'title',
            sortable: true
          },
          {
            name: 'cost_percentage',
            align: 'left',
            label: 'Cost %',
            field: 'cost_percentage',
            sortable: true
          },
          {
            name: 'regions',
            align: 'left',
            label: 'Regions',
            field: 'regions',
            sortable: true
          },
          {
            name: 'updated_at',
            align: 'left',
            label: 'Updated At',
            field: 'updated_at',
            sortable: true
          },
          {name: 'id', align: 'left', label: 'ID', field: 'id', sortable: true}
        ],
        pagination: {
          sortBy: 'updated_at',
          rowsPerPage: 10,
          page: 1,
          descending: true,
          rowsNumber: 10
        }
      }
    }
  },
  watch: {
    'regionsTable.search': {
      handler() {
        this.getRegions()
      }
    },
    'methodsTable.search': {
      handler() {
        this.getMethods()
      }
    }
  },

  methods: {
    openInfo() {
      bridge
        .request({
          action: 'navigation.open_new_tab',
          url: 'https://github.com/lnbits'
        })
        .catch(notify)
    },
    async updateSettings() {
      try {
        const data = {...this.settingsFormDialog.data}

        await request('PUT', '/settings', null, data)
        this.settingsFormDialog.show = false
      } catch (error) {
        notify(error)
      }
    },
    async getSettings() {
      try {
        const {data} = await request('GET', '/settings')
        const availableRegions =
          Array.isArray(data.available_regions) && data.available_regions.length
            ? data.available_regions
            : [...this.defaultRegions]
        this.settingsFormDialog.data = {
          ...data,
          available_regions: availableRegions
        }
      } catch (error) {
        notify(error)
      }
    },
    async showSettingsDataForm() {
      await this.getSettings()
      this.settingsFormDialog.show = true
    },

    async showNewRegionsForm() {
      this.regionsFormDialog.data = {
        name: null,
        regions: [],
        price: null,
        weight_threshold: null,
        price_per_g: null
      }
      this.regionsFormDialog.show = true
    },
    async showEditRegionsForm(data) {
      this.regionsFormDialog.data = {...data}
      this.regionsFormDialog.show = true
    },
    async saveRegions() {
      try {
        const data = {...this.regionsFormDialog.data}
        for (const key of ['weight_threshold', 'price_per_g'])
          if (data[key] === '') data[key] = null
        const method = data.id ? 'PUT' : 'POST'
        const entry = data.id ? `/${data.id}` : ''
        await request(method, '/regions' + entry, null, data)
        this.getRegions()
        this.regionsFormDialog.show = false
      } catch (error) {
        notify(error)
      }
    },

    async getRegions(props) {
      try {
        this.regionsTable.loading = true
        const params = filters(this.regionsTable, props)
        const {data} = await request(
          'GET',
          `/regions/paginated?${params}`,
          null
        )
        this.regionsList = data.data
        this.regionsTable.pagination.rowsNumber = data.total
      } catch (error) {
        notify(error)
      } finally {
        this.regionsTable.loading = false
      }
    },
    async deleteRegions(regionsId) {
      await confirmDialog('Are you sure you want to delete this Regions?').onOk(
        async () => {
          try {
            await request('DELETE', '/regions/' + regionsId, null)
            await this.getRegions()
          } catch (error) {
            notify(error)
          }
        }
      )
    },
    async exportRegionsCSV() {
      await exportCSV(
        this.regionsTable.columns,
        this.regionsList,
        'regions_' + new Date().toISOString().slice(0, 10) + '.csv'
      )
    },

    async showNewMethodForm() {
      this.methodsFormDialog.data = {
        title: null,
        cost_percentage: 0,
        regions: []
      }
      this.methodsFormDialog.show = true
    },
    async showEditMethodForm(data) {
      this.methodsFormDialog.data = {...data}
      this.methodsFormDialog.show = true
    },
    async saveMethod() {
      try {
        const data = {extra: {}, ...this.methodsFormDialog.data}
        const method = data.id ? 'PUT' : 'POST'
        const entry = data.id ? `/${data.id}` : ''
        await request(method, '/methods' + entry, null, data)
        this.getMethods()
        this.methodsFormDialog.show = false
      } catch (error) {
        notify(error)
      }
    },

    async getMethods(props) {
      try {
        this.methodsTable.loading = true
        const params = filters(this.methodsTable, props)
        const {data} = await request(
          'GET',
          `/methods/paginated?${params}`,
          null
        )
        this.methodsList = data.data
        this.methodsTable.pagination.rowsNumber = data.total
      } catch (error) {
        notify(error)
      } finally {
        this.methodsTable.loading = false
      }
    },
    async deleteMethod(methodId) {
      await confirmDialog('Are you sure you want to delete this Method?').onOk(
        async () => {
          try {
            await request('DELETE', '/methods/' + methodId, null)
            await this.getMethods()
          } catch (error) {
            notify(error)
          }
        }
      )
    },

    async exportMethodsCSV() {
      await exportCSV(
        this.methodsTable.columns,
        this.methodsList,
        'methods_' + new Date().toISOString().slice(0, 10) + '.csv'
      )
    },
    methodRegionsLabel(regionLabels) {
      if (!Array.isArray(regionLabels)) {
        return ''
      }
      const regionMap = new Map(
        this.regionsList.map(region => [region.id, region])
      )
      return regionLabels
        .map(regionId => regionMap.get(regionId)?.name || regionId)
        .join(', ')
    },
    methodRegionOptions() {
      return this.regionsList.map(region => {
        const regionLabels = Array.isArray(region.regions)
          ? region.regions.join(', ')
          : ''
        return {
          label: regionLabels
            ? `${region.name} — ${regionLabels}`
            : region.name,
          value: region.id
        }
      })
    },

    dateFromNow(date) {
      return relativeTime(date)
    },
    async fetchCurrencies() {
      try {
        const response = await request('GET', '/currencies')
        this.currencyOptions = ['sat', ...response.data.currencies]
      } catch (error) {
        notify(error)
      }
    }
  },
  async created() {
    this.fetchCurrencies()
    await this.getSettings()
    await this.getRegions()
    this.getMethods()
  }
}

const app = Vue.createApp(page)
app.use(Quasar)
app.mount('#delivery')
bridge.followTheme().catch(notify)
