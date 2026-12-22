# eldrixkorku.js — hedefSecimMetni() (satır 2439)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefSecimMetni(kod)
{
    if (kod === "@bak") return "» Baktığım Kişi";
    if (kod === "@yakin") return "» Yakındakiler (" + YAKIN_MESAFE + "m)";
    if (kod === "@herkes") return "» Herkes";

    return kod;
}
```
