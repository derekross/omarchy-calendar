const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")

const source = fs.readFileSync(path.join(__dirname, "..", "ServiceBridge.js"), "utf8")
  .replace(/^\.pragma library\s*$/m, "")

test("widgets follow a late service, its replacement, and its removal", () => {
  const bridge = {}
  vm.createContext(bridge)
  vm.runInContext(source, bridge)
  const observed = []
  const widget = { syncService() { observed.push(bridge.service) } }
  const first = { events: [1] }
  const second = { events: [2] }

  bridge.attach(widget)
  bridge.publish(first)
  bridge.publish(second)
  bridge.clear(first)
  bridge.clear(second)
  bridge.detach(widget)
  bridge.publish(first)

  assert.deepEqual(observed, [null, first, second, null])
})