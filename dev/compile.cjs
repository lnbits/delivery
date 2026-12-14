const {readFileSync, writeFileSync} = require('node:fs')
const {compile} = require('@vue/compiler-dom')
const {code} = compile(readFileSync('dev/index.vue', 'utf8'), {
  mode: 'function',
  prefixIdentifiers: true,
  delimiters: ['${', '}']
})
const controller = readFileSync('dev/controller.js', 'utf8')
writeFileSync(
  'static/app.js',
  `// Generated from dev/index.vue and dev/controller.js
;(() => {
  const render = (() => {
${code.replace(/[ \t]+$/gm, '')}
  })()
${controller}
})()
`
)
