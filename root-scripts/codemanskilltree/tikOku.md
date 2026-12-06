# codemanskilltree.js — tikOku() (satır 1798)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function tikOku(uc) {
    try {
        var l = uc.getData().getList("tik");
        if (!l || l.size() < 4) return null;
        var t = { x: Number(l.getFloat(0)), y: Number(l.getFloat(1)), rx: Number(l.getFloat(2)), ry: Number(l.getFloat(3)) };
        if (isNaN(t.x) || isNaN(t.y)) return null;
        if (t.rx > 0.02 && t.ry > 0.02) { t.sw = R(t.x / t.rx); t.sh = R(t.y / t.ry); }
        return t;
    } catch (e) { return null; }
}
```
