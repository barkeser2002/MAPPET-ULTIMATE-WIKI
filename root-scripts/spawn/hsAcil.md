# spawn.js — hsAcil() (satır 1041)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function hsAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++) temizOyuncu(c, ps[i]);

        c.getSubject().send(SS + "a[Necroplasm] T\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
