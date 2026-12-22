# Titanpoweramasyali.js — isOn() (satır 134)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOn(st)
{
    var v = st.getNumber(NS + "on");

    if (v === 0 && !st.has(NS + "on")) return !CFG.girisKapali;

    return v === 1;
}
```
