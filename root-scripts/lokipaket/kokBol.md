# lokipaket.js — kokBol() (satır 338)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Morph metnini kok seviyedeki ogelere boler: { parcalar: [...], son: "}..." } (kok { } degilse null)
function kokBol(snbt)
{
    snbt = String(snbt);

    if (snbt.charAt(0) !== "{") return null;

    var kapa = eslestir(snbt, 0);

    if (kapa < 0) return null;

    return { parcalar: ustSeviyeBol(snbt.substring(1, kapa)), son: snbt.substring(kapa) };
}
```
