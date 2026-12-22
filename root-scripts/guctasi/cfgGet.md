# guctasi.js — cfgGet() (satır 154)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar / yetki
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {
        auth: o.auth || CFG.yetkililer, enerji: d("enerji", CFG.enerji), maxEn: d("maxEn", CFG.maxEnerji), regen: d("regen", CFG.yenilenme),
        cost: CFG.maliyet, menzil: d("menzil", CFG.menzil), dmgX: d("dmgX", CFG.hasarCarpan), arazi: d("arazi", CFG.arazi),
        oyuncular: d("oyuncular", CFG.oyuncular)
    };
}
```
