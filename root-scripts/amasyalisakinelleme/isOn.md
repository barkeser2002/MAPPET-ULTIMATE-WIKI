# amasyalisakinelleme.js — isOn() (satır 1206)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function isOn(p) {
    var st = p.getStates();
    return st.has(K_ON) && Number(st.getNumber(K_ON)) === 1;
}
```
