# codemanbilgisayar.js — tsKisa() (satır 273)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// liste icin kisa zaman: bugun -> saat, dun -> "Dun", yoksa tarih
function tsKisa(ts, s24) {
    var n = nowMs();
    if (ayniGun(ts, n)) return tsSaat(ts, s24);
    if (ayniGun(ts, n - 86400000)) return "Dun";
    var d = new Date(Number(ts));
    return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1);
}
```
