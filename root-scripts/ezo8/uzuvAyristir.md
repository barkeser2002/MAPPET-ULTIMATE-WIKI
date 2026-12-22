# ezo8.js — uzuvAyristir() (satır 329)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzuvAyristir(ad, govde) {
    var parcalar = ustSeviyeBol(govde);

    var u = {
        ad: ad,
        p: null,
        r: null,
        s: null,
        ek: []
    };

    for (var i = 0; i < parcalar.length; i++) {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, "");
        var kolon = pc.indexOf(":");

        if (kolon < 0 || pc === "") continue;

        var anahtar = pc.substring(0, kolon);
        var deger = pc.substring(kolon + 1);

        if (anahtar === "P" && deger.charAt(0) === "[") {
            u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        } else if (anahtar === "R" && deger.charAt(0) === "[") {
            u.r = sayiDizisi(deger.substring(1, deger.length - 1));
        } else if (anahtar === "S" && deger.charAt(0) === "[") {
            u.s = sayiDizisi(deger.substring(1, deger.length - 1));
        } else {
            u.ek.push(pc);
        }
    }

    return u;
}
```
