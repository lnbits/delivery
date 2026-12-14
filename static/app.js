// Generated from dev/index.vue and dev/controller.js
;(() => {
  const render = (() => {
const { createElementVNode: _createElementVNode, resolveComponent: _resolveComponent, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, withCtx: _withCtx, createVNode: _createVNode, createTextVNode: _createTextVNode, renderList: _renderList, Fragment: _Fragment, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, withModifiers: _withModifiers, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", { class: "row q-col-gutter-md" }, [
    _createElementVNode("div", { class: "col-12 col-md-8 col-lg-7 q-gutter-y-md" }, [
      _createVNode(_component_q_card, { id: "settingsCard" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", { class: "row" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("span", { class: "text-h5" }, "Shipping"),
                  true
                    ? (_openBlock(), _createBlock(_component_q_btn, {
                        key: 0,
                        onClick: $event => (_ctx.showSettingsDataForm()),
                        unelevated: "",
                        split: "",
                        color: "primary",
                        icon: "settings",
                        class: "float-right"
                      }, null, 8 /* PROPS */, ["onClick"]))
                    : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createElementVNode("div", { class: "q-mt-lg" }, [
        _createElementVNode("span", { class: "text-h5" }, "Regions")
      ]),
      _createVNode(_component_q_card, {
        id: "regionsCard",
        class: "q-mt-xs"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createVNode(_component_q_input, {
                    label: "Search",
                    dense: "",
                    class: "q-pr-xl",
                    modelValue: _ctx.regionsTable.search,
                    "onUpdate:modelValue": $event => ((_ctx.regionsTable.search) = $event)
                  }, {
                    before: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    append: _withCtx(() => [
                      (_ctx.regionsTable.search !== '')
                        ? (_openBlock(), _createBlock(_component_q_icon, {
                            key: 0,
                            name: "close",
                            onClick: $event => (_ctx.regionsTable.search = ''),
                            class: "cursor-pointer"
                          }, null, 8 /* PROPS */, ["onClick"]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", { class: "col-auto" }, [
                  _createVNode(_component_q_btn, {
                    onClick: $event => (_ctx.showNewRegionsForm()),
                    unelevated: "",
                    split: "",
                    color: "primary"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(" New Regions ")
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    icon: "file_download",
                    onClick: _ctx.exportRegionsCSV
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("CSV")
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.regionsList,
                "row-key": "id",
                columns: _ctx.regionsTable.columns,
                pagination: _ctx.regionsTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.regionsTable.pagination) = $event),
                loading: _ctx.regionsTable.loading,
                onRequest: _ctx.getRegions
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.showEditRegionsForm(props.row)),
                            icon: "edit",
                            color: "light-blue",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createTextVNode(" Edit ")
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deleteRegions(props.row.id)),
                            icon: "cancel",
                            color: "pink",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createTextVNode(" Delete ")
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (col.field == 'updated_at')
                              ? (_openBlock(), _createElementBlock("div", { key: 0 }, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.dateFromNow(col.value))
                                  }, null, 8 /* PROPS */, ["textContent"])
                                ]))
                              : (
                      Array.isArray(col.value) && col.field == 'regions'
                    )
                                ? (_openBlock(), _createElementBlock("div", { key: 1 }, _toDisplayString(_ctx.methodRegionsLabel(col.value)), 1 /* TEXT */))
                                : (Array.isArray(col.value))
                                  ? (_openBlock(), _createElementBlock("div", { key: 2 }, _toDisplayString(col.value.join(', ')), 1 /* TEXT */))
                                  : (_openBlock(), _createElementBlock("div", { key: 3 }, _toDisplayString(col.value), 1 /* TEXT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "loading", "onRequest"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createElementVNode("div", { class: "q-mt-lg" }, [
        _createElementVNode("span", { class: "text-h5" }, "Methods")
      ]),
      _createVNode(_component_q_card, {
        id: "methodsCard",
        class: "q-mt-xs"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createVNode(_component_q_input, {
                    label: "Search",
                    dense: "",
                    class: "q-pr-xl",
                    modelValue: _ctx.methodsTable.search,
                    "onUpdate:modelValue": $event => ((_ctx.methodsTable.search) = $event)
                  }, {
                    before: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    append: _withCtx(() => [
                      (_ctx.methodsTable.search !== '')
                        ? (_openBlock(), _createBlock(_component_q_icon, {
                            key: 0,
                            name: "close",
                            onClick: $event => (_ctx.methodsTable.search = ''),
                            class: "cursor-pointer"
                          }, null, 8 /* PROPS */, ["onClick"]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", { class: "col-auto" }, [
                  _createVNode(_component_q_btn, {
                    onClick: $event => (_ctx.showNewMethodForm()),
                    unelevated: "",
                    split: "",
                    color: "primary",
                    class: "q-mb-md"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(" New Method ")
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    icon: "file_download",
                    class: "q-mb-md",
                    onClick: _ctx.exportMethodsCSV
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("CSV")
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.methodsList,
                "row-key": "id",
                columns: _ctx.methodsTable.columns,
                pagination: _ctx.methodsTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.methodsTable.pagination) = $event),
                loading: _ctx.methodsTable.loading,
                onRequest: _ctx.getMethods
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.showEditMethodForm(props.row)),
                            icon: "edit",
                            color: "light-blue",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createTextVNode(" Edit ")
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deleteMethod(props.row.id)),
                            icon: "cancel",
                            color: "pink",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createTextVNode(" Delete ")
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (col.field == 'updated_at')
                              ? (_openBlock(), _createElementBlock("div", { key: 0 }, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.dateFromNow(col.value))
                                  }, null, 8 /* PROPS */, ["textContent"])
                                ]))
                              : (Array.isArray(col.value))
                                ? (_openBlock(), _createElementBlock("div", { key: 1 }, _toDisplayString(col.value.join(', ')), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("div", { key: 2 }, _toDisplayString(col.value), 1 /* TEXT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "loading", "onRequest"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", { class: "col-12 col-md-4 col-lg-5 q-gutter-y-md" }, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, "Shipping"),
              _createElementVNode("p", null, "Add shipping to webshop and other extensions")
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createCommentVNode(" {% include \"shipping/_api_docs.html\" %} "),
                  _createVNode(_component_q_separator),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: "More info"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _createElementVNode("p", null, "Some more info about Shipping."),
                              _createElementVNode("small", null, [
                                _createTextVNode("Created by "),
                                _createElementVNode("a", {
                                  class: "text-secondary",
                                  href: "https://github.com/lnbits",
                                  onClick: _withModifiers(_ctx.openInfo, ["prevent"])
                                }, "LNbits extension builder", 8 /* PROPS */, ["onClick"]),
                                _createTextVNode(".")
                              ])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createCommentVNode("/////////////////////////////////////////////////"),
    _createCommentVNode("//////////////FORM DIALOG////////////////////////"),
    _createCommentVNode("/////////////////////////////////////////////////"),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.settingsFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.settingsFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-xl lnbits__dialog-card q-col-gutter-md"
            }, {
              default: _withCtx(() => [
                _createElementVNode("span", { class: "text-h5" }, "Settings"),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.settingsFormDialog.data.currency,
                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.currency) = $event),
                  label: "currency",
                  hint: " ",
                  options: _ctx.currencyOptions
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  multiple: "",
                  "use-chips": "",
                  modelValue: _ctx.settingsFormDialog.data.available_regions,
                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.available_regions) = $event),
                  label: "Available Regions",
                  hint: "Select available regions",
                  options: _ctx.defaultRegions
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createElementVNode("div", { class: "row q-mt-lg" }, [
                  _createVNode(_component_q_btn, {
                    onClick: _ctx.updateSettings,
                    unelevated: "",
                    color: "primary",
                    type: "button"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("Update")
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("Cancel")
                    ]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.regionsFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.regionsFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-md lnbits__dialog-card q-col-gutter-md"
            }, {
              default: _withCtx(() => [
                _createElementVNode("span", { class: "text-h5" }, "Regions"),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.regionsFormDialog.data.name,
                  "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.data.name) = $event),
                  modelModifiers: { trim: true },
                  label: "Name",
                  hint: " "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  multiple: "",
                  "use-chips": "",
                  modelValue: _ctx.regionsFormDialog.data.regions,
                  "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.data.regions) = $event),
                  label: "Regions",
                  hint: "Select regions ",
                  options:
            _ctx.settingsFormDialog.data.available_regions &&
            _ctx.settingsFormDialog.data.available_regions.length
              ? _ctx.settingsFormDialog.data.available_regions
              : _ctx.defaultRegions

                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.regionsFormDialog.data.price,
                  "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.data.price) = $event),
                  modelModifiers: { trim: true },
                  label: "Price",
                  hint: "Standard price ",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.regionsFormDialog.data.weight_threshold,
                  "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.data.weight_threshold) = $event),
                  modelModifiers: { trim: true },
                  label: "Weight threshold in grams",
                  hint: "Any order below this threshold will use the standard price  (optional)",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.regionsFormDialog.data.price_per_g,
                  "onUpdate:modelValue": $event => ((_ctx.regionsFormDialog.data.price_per_g) = $event),
                  modelModifiers: { trim: true },
                  label: "Price per gram",
                  hint: "Any orders above the standard weight threshold will add calculate additional costs  (optional)",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createElementVNode("div", { class: "row q-mt-lg" }, [
                  _createVNode(_component_q_btn, {
                    onClick: _ctx.saveRegions,
                    unelevated: "",
                    color: "primary"
                  }, {
                    default: _withCtx(() => [
                      (_ctx.regionsFormDialog.data.id)
                        ? (_openBlock(), _createElementBlock("span", { key: 0 }, "Update"))
                        : (_openBlock(), _createElementBlock("span", { key: 1 }, "Create"))
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("Cancel")
                    ]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.methodsFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.methodsFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.methodsFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-md lnbits__dialog-card q-col-gutter-md"
            }, {
              default: _withCtx(() => [
                _createElementVNode("span", { class: "text-h5" }, "Method"),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.methodsFormDialog.data.title,
                  "onUpdate:modelValue": $event => ((_ctx.methodsFormDialog.data.title) = $event),
                  modelModifiers: { trim: true },
                  label: "Title",
                  hint: "Example: standard, next-day"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.methodsFormDialog.data.cost_percentage,
                  "onUpdate:modelValue": $event => ((_ctx.methodsFormDialog.data.cost_percentage) = $event),
                  modelModifiers: { number: true },
                  label: "Cost percentage",
                  hint: "Percentage to add to the final cost",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  multiple: "",
                  "use-chips": "",
                  modelValue: _ctx.methodsFormDialog.data.regions,
                  "onUpdate:modelValue": $event => ((_ctx.methodsFormDialog.data.regions) = $event),
                  label: "Regions",
                  hint: "Select regions",
                  options: _ctx.methodRegionOptions(),
                  "emit-value": "",
                  "map-options": ""
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createElementVNode("div", { class: "row q-mt-lg" }, [
                  _createVNode(_component_q_btn, {
                    onClick: _ctx.saveMethod,
                    unelevated: "",
                    color: "primary"
                  }, {
                    default: _withCtx(() => [
                      (_ctx.methodsFormDialog.data.id)
                        ? (_openBlock(), _createElementBlock("span", { key: 0 }, "Update"))
                        : (_openBlock(), _createElementBlock("span", { key: 1 }, "Create"))
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode("Cancel")
                    ]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
  })()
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

})()
