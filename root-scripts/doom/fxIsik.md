# doom.js — fxIsik() (satır 1558)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gercek isik (Blockbuster "light" morph'u): cevresini aydinlatir
function fxIsik(w, q, seviye, sure)
{
    if (!CFG.fxIsik) return;

    fxYer(w, '{Name:"light",LightValue:' + sinirla(Math.round(seviye), 1, 15) + "}", sure, q);
}
```
