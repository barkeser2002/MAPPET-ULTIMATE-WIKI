# Titanpoweramasyali.js — cfgGet() (satır 109)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar / durum
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});

    return {
        auth: o.auth || CFG.yetkililer,
        komut: (o.komut !== undefined && String(o.komut).length > 0) ? o.komut : CFG.komut,
        runAs: o.runAs === undefined ? CFG.oyuncuOlarak : !!o.runAs,
        rol: o.rol || CFG.rol,
        bekleme: o.bekleme === undefined ? CFG.bekleme : o.bekleme
    };
}
```
