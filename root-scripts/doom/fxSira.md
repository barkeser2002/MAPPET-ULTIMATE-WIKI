# doom.js — fxSira() (satır 1566)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zamanlanmis efekt kuyrugu (genisleyen halkalar vb.): her oyuncunun dongusunde calisir
function fxSira(r, gecikme, f)
{
    if (!CFG.fx3d) return;

    if (!r.fx) r.fx = [];

    if (r.fx.length < 300) r.fx.push({ t: r.t + gecikme, f: f });
}
```
