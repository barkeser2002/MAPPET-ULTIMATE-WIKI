# SuperDuyma.js — duymaAktifMi() (satır 69)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// 1 = acik, 2 = kapali, 0 = hic dokunulmamis (varsayilana bak)
function duymaAktifMi(p) {
    var s = Number(depoOku(p, "super_duyma"));
    if (s === 1) return true;
    if (s === 2) return false;
    return DUYMA.SAHIPLER_VARSAYILAN_ACIK && sahipMi(p);
}
```
