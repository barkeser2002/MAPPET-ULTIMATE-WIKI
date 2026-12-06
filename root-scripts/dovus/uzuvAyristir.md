# dovus.js — uzuvAyristir() (satır 156)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzuvAyristir(ad, govde) {
    var parcalar = ustSeviyeBol(govde), u = { ad: ad, p: null, r: null, s: null, ek: [] };
    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, ""), kolon = pc.indexOf(":");
        if (kolon < 0 || pc === "") continue;
        var an = pc.substring(0, kolon), dg = pc.substring(kolon + 1);
        if (an === "P" && dg.charAt(0) === "[") u.p = sayiDizisi(dg.substring(1, dg.length - 1));
        else if (an === "R" && dg.charAt(0) === "[") u.r = sayiDizisi(dg.substring(1, dg.length - 1));
        else if (an === "S" && dg.charAt(0) === "[") u.s = sayiDizisi(dg.substring(1, dg.length - 1));
        else u.ek.push(pc);
    }
    return u;
}
```
