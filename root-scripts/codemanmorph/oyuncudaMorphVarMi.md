# codemanmorph.js — oyuncudaMorphVarMi() (satır 111)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncudaMorphVarMi(p) {
    try {
        var m = p.getMorph();
        if (!m) return false;
        var n = "";
        try { n = String(m.name || ""); } catch (e1) {}
        if (!n) { try { n = String(m.getName() || ""); } catch (e2) {} }
        if (!n) { try { n = String(m.toString() || ""); } catch (e3) {} }
        n = n.toLowerCase();
        return !(n === "" || n === "null" || n === "none" || n === "empty" || n === "blockbuster.empty");
    } catch (e) { return false; }
}
```
