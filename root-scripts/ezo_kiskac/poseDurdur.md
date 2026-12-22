# ezo_kiskac.js — poseDurdur() (satır 413)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function poseDurdur(p) {
    try {
        var s = p.getStates();
        s.setNumber(K_POSE + "_iptal", Number(s.getNumber(K_POSE + "_tok")));
    } catch (e) {}
}
```
