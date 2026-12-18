# doom.js — fxCember() (satır 1640)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yerde donen buyu cemberi (aci her cagride ilerler, boylece doner)
function fxCember(w, q, yr, renk, aci, sure, dosya)
{
    fxYer(w, fxResim(dosya || "fx_rune.png", renk, { bb: false, s: yr * 2, r: [90, 0, 0], don: aci }), sure, q);
}
```
