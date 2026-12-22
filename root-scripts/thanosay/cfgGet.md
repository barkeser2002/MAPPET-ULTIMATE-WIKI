# thanosay.js — cfgGet() (satır 118)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {
        auth: o.auth || CFG.yetkililer, boyut: d("boyut", CFG.boyut), tutmaYuk: d("tutmaYuk", CFG.tutmaYuk), tutmaIleri: CFG.tutmaIleri,
        tutmaSn: d("tutmaSn", CFG.tutmaSn), cekme: d("cekme", CFG.cekmeTick), hiz: d("hiz", CFG.hiz), yon: d("yon", CFG.yonlenme),
        patlama: d("patlama", CFG.patlama), brad: d("brad", CFG.hasarYaricap), hasar: d("hasar", CFG.hasar), arazi: d("arazi", CFG.arazi),
        oyuncular: d("oyuncular", CFG.oyuncular), kalite: d("kalite", CFG.kalite), menzil: d("menzil", CFG.menzil), cd: d("cd", CFG.bekleme)
    };
}
```
