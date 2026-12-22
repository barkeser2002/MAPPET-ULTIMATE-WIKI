# PhantomDesync.js — izin() (satır 12)

[← PhantomDesync.js](index.md) · [← Master](../../wiki.md)

```javascript
function izin(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== SELF)
    {
        if (p) { p.send("Bu komutu kullanma iznin yok."); }
        return null;
    }

    return p;
}
```
