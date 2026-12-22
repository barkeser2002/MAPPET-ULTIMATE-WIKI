# jumpscares.js — main() (satır 4)

[← jumpscares.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var hedef = hedefBul(c, oyuncu);

    if (!hedef)
    {
        oyuncu.send("§eBakışınızda Kimse Saptanamadı (25 Blok Içerisinde)");
        return;
    }

    // Komutu item'i kullanan oyuncunun yetkisiyle calistir, hedefin ismini goм
    oyuncu.executeCommand("mp event trigger " + hedef.getName() + " ncotirkontrol");
}
```
