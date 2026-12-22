# TasimaByPolat.js — bakilanVarlik() (satır 330)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
/* Oyuncunun baktığı varlığı döndürür, yoksa null. */
function bakilanVarlik(player) {
    var rt = player.rayTrace(MENZIL);

    if (rt != null && rt.isEntity()) {
        return rt.getEntity();
    }

    return null;
}
```
