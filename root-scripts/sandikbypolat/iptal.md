# sandikbypolat.js — iptal() (satır 250)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function iptal(c)
{
    var liste = c.getServer().getEntities(SECIM);

    for each (var e in liste)
    {
        e.remove();
    }

    c.send("§7[AirDrop] Havadaki sandıklar temizlendi.");
}
```
