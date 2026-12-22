# lsloospine.js — main() (satır 10)

[← lsloospine.js](index.md) · [← Master](../../wiki.md)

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
        oyuncu.send("§eBakışınızda Kimse Saptanamadı (" + TELEKINEZI_MENZIL + " Blok Içerisinde)");
        return;
    }

    // Op gerektirmez: komut sunucu yetkisiyle calisir
    c.executeCommand("mp event trigger " + hedef.getName() + " VoidlarSpine");

    // Hologram oluştuktan sonra: hedef otomatik GM3, süre bitince eski moda
    if (hedef.isPlayer())
    {
        gm3Baslat(c, hedef);
    }
}
```
