# eldrixkorku.js — hedefEtiketi() (satır 2420)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefEtiketi(kod)
{
    if (kod === "@bak") return "Baktığım kişi";
    if (kod === "@yakin") return "Yakındakiler (" + YAKIN_MESAFE + "m)";
    if (kod === "@herkes") return "Herkes";

    return kod;
}
```
