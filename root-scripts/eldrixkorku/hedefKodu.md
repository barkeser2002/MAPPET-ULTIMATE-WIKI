# eldrixkorku.js — hedefKodu() (satır 2406)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefKodu(s)
{
    s = String(s);

    if (s.indexOf("»") === 0)
    {
        if (s.indexOf("Baktığım") >= 0) return "@bak";
        if (s.indexOf("Yakındakiler") >= 0) return "@yakin";
        if (s.indexOf("Herkes") >= 0) return "@herkes";
    }

    return s;
}
```
