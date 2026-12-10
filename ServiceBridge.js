.pragma library

var service = null
var widgets = []

function attach(widget) {
  widgets.push(widget)
  widget.syncService()
}

function detach(widget) {
  var index = widgets.indexOf(widget)
  if (index !== -1) widgets.splice(index, 1)
}

function publish(value) {
  service = value
  for (var i = 0; i < widgets.length; i++) widgets[i].syncService()
}

function clear(value) {
  if (service === value) publish(null)
}
