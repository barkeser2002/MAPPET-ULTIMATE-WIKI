# codemandeath.js — resetall() (satır 371)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetall(c) {
    ssAl(c);
    var srv = sunucu(c);
    if (!srv) return;
    var liste = srv.getAllPlayers();
    for (var i = 0; i < liste.size(); i++) {
        try { sifirla(liste.get(i)); } catch (e) {}
    }
    AKTIF = {};
}
```
