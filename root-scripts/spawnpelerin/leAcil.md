# spawnpelerin.js — leAcil() (satır 1212)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function leAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++)
        {
            temizOyuncu(c, ps[i]);
            efektAl(ps[i], "slowness");

            try { ps[i].unlockPosition(); } catch (err) { }
        }

        c.getSubject().send(SS + "a[Leetha] T\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
