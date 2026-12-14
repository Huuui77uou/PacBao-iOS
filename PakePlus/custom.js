console.log(
    '%cbuild from PakePlus： https://github.com/Sjj1024/PakePlus',
    'color:orangered;font-weight:bolder'
)

// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
}

document.addEventListener('click', hookClick, { capture: true })

// ---- iOS 16.2 polyfills (injected atDocumentStart via WKUserScript) ----
// Guarded: only defines APIs missing on old WebKit. Cannot fix new-syntax
// parse failures in page scripts; only missing runtime APIs.
;(function () {
  try {
    if (!Object.hasOwn) Object.hasOwn = function (o, k) { return Object.prototype.hasOwnProperty.call(Object(o), k) }
    if (!Array.prototype.at) Object.defineProperty(Array.prototype, 'at', { value: function (n) { n = Math.trunc(n) || 0; if (n < 0) n += this.length; return this[n] }, writable: true, configurable: true })
    if (!Array.prototype.findLast) Object.defineProperty(Array.prototype, 'findLast', { value: function (fn, thisArg) { for (var i = this.length - 1; i >= 0; i--) { if (fn.call(thisArg, this[i], i, this)) return this[i] } return undefined }, writable: true, configurable: true })
    if (!Array.prototype.findLastIndex) Object.defineProperty(Array.prototype, 'findLastIndex', { value: function (fn, thisArg) { for (var i = this.length - 1; i >= 0; i--) { if (fn.call(thisArg, this[i], i, this)) return i } return -1 }, writable: true, configurable: true })
    ;['toReversed', 'toSorted', 'toSpliced', 'with'].forEach(function (name) {
      if (!Array.prototype[name]) Object.defineProperty(Array.prototype, name, { value: function () {
        var a = Array.prototype.slice.call(this)
        if (name === 'toReversed') return a.reverse()
        if (name === 'toSorted') return a.sort(arguments[0])
        if (name === 'toSpliced') { a.splice.apply(a, arguments); return a }
        var i = arguments[0] < 0 ? a.length + arguments[0] : arguments[0]; a[i] = arguments[1]; return a
      }, writable: true, configurable: true })
    })
    if (!Promise.withResolvers) Promise.withResolvers = function () { var resolve, reject; var promise = new Promise(function (res, rej) { resolve = res; reject = rej }); return { promise: promise, resolve: resolve, reject: reject } }
    if (!Promise.try) Promise.try = function (fn) { return new Promise(function (res) { res(fn.apply(null, Array.prototype.slice.call(arguments, 1))) }) }
    if (!Object.groupBy) Object.groupBy = function (items, fn) { var out = Object.create(null); var i = 0; for (var item of items) { var k = fn(item, i++); (out[k] = out[k] || []).push(item) } return out }
    if (typeof Map !== 'undefined' && !Map.groupBy) Map.groupBy = function (items, fn) { var out = new Map(); var i = 0; for (var item of items) { var k = fn(item, i++); if (!out.has(k)) out.set(k, []); out.get(k).push(item) } return out }
    if (!Array.fromAsync) Array.fromAsync = function (src, mapFn, thisArg) {
      return (async function () { var out = []; var i = 0
        if (src && src[Symbol.asyncIterator]) { for await (var v of src) { out.push(mapFn ? await mapFn.call(thisArg, v, i++) : v) } }
        else { for (var v2 of Array.from(src || [])) { out.push(mapFn ? await mapFn.call(thisArg, v2, i++) : v2) } }
        return out })()
    }
    if (typeof Set !== 'undefined') {
      var defSet = function (name, fn) { if (!Set.prototype[name]) Object.defineProperty(Set.prototype, name, { value: fn, writable: true, configurable: true }) }
      defSet('union', function (o) { var r = new Set(this); o.forEach(function (v) { r.add(v) }); return r })
      defSet('intersection', function (o) { var r = new Set(); this.forEach(function (v) { if (o.has(v)) r.add(v) }); return r })
      defSet('difference', function (o) { var r = new Set(); this.forEach(function (v) { if (!o.has(v)) r.add(v) }); return r })
      defSet('symmetricDifference', function (o) { var r = new Set(this); o.forEach(function (v) { if (r.has(v)) r.delete(v); else r.add(v) }); return r })
      defSet('isSubsetOf', function (o) { var ok = true; this.forEach(function (v) { if (!o.has(v)) ok = false }); return ok })
      defSet('isSupersetOf', function (o) { var self = this, ok = true; o.forEach(function (v) { if (!self.has(v)) ok = false }); return ok })
      defSet('isDisjointFrom', function (o) { var ok = true; this.forEach(function (v) { if (o.has(v)) ok = false }); return ok })
    }
    var fixWellFormed = function (str, fix) {
      var out = '', bad = false
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i)
        if (c >= 0xD800 && c <= 0xDBFF) {
          var n = i + 1 < str.length ? str.charCodeAt(i + 1) : 0
          if (n >= 0xDC00 && n <= 0xDFFF) { out += str[i] + str[i + 1]; i++ }
          else { bad = true; out += '\uFFFD' }
        } else if (c >= 0xDC00 && c <= 0xDFFF) { bad = true; out += '\uFFFD' }
        else out += str[i]
      }
      return fix ? out : !bad
    }
    if (!String.prototype.isWellFormed) Object.defineProperty(String.prototype, 'isWellFormed', { value: function () { return fixWellFormed(String(this), false) }, writable: true, configurable: true })
    if (!String.prototype.toWellFormed) Object.defineProperty(String.prototype, 'toWellFormed', { value: function () { return fixWellFormed(String(this), true) }, writable: true, configurable: true })
    if (typeof crypto !== 'undefined' && crypto.getRandomValues && !crypto.randomUUID) {
      crypto.randomUUID = function () { var b = new Uint8Array(16); crypto.getRandomValues(b); b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80; var h = Array.from(b, function (x) { return x.toString(16).padStart(2, '0') }).join(''); return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20) }
    }
    if (typeof structuredClone === 'undefined') {
      window.structuredClone = function (v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)) }
    }
    if (!window.queueMicrotask) window.queueMicrotask = function (fn) { Promise.resolve().then(fn) }
    if (!String.prototype.replaceAll) Object.defineProperty(String.prototype, 'replaceAll', { value: function (s, r) { return String(this).split(s).join(r) }, writable: true, configurable: true })
  } catch (e) { try { console.log('[polyfill] error', e) } catch (_) {} }
})()
