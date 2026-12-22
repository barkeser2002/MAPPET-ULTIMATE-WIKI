# asdasdasdad.js — krAcil() (satır 965)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function krAcil(c) {
    try {
        var ps = oyuncular(c);
        isTemizle(c, null);
        for (var i = 0; i < ps.length; i++) {
            efektleriKaldir(ps[i]);
            karaEntityTemizle(c, ps[i]);
        }
        c.getSubject().send("§a[Kâbus] " + ps.length + " oyuncudaki tüm efektler, döngüler ve gölgeler temizlendi.");
    } catch (err) { hataGoster(c, "acil", err); }
}
```
