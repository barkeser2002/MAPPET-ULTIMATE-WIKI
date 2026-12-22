# amasyalisakinelleme.js — ownerSettings() (satır 1211)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function ownerSettings(p) {
    var st = p.getStates();

    function num(key, def) {
        return st.has(key) ? Number(st.getNumber(key)) : def;
    }

    var range = num("ye_s_range", CFG.RANGE);

    return {
        range: Math.max(5, Math.min(50, range)),
        assist: CFG.AIM_ASSIST ? num("ye_s_assist", 1) : 0,
        beam: num("ye_s_beam", 1),
        fx: num("ye_s_fx", 1),
        eyes: num("ye_s_eyes", 1)
    };
}
```
