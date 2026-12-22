# BasEgdir.js — hata() (satır 67)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function hata(p, mesaj)
{
    var d = p.getStates();

    if (d.getNumber("be_hata") !== 1)
    {
        d.setNumber("be_hata", 1);
        p.send("[Bas] " + mesaj);
    }
}
```
