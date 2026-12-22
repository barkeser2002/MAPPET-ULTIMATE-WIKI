# soldierboy.js — sbAcil() (satır 1280)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sbAcil(c)
{
    try
    {
        var ps = oyuncular(c);

        for (var i = 0; i < ps.length; i++) temizOyuncu(c, ps[i]);

        c.getSubject().send(SS + "a[Soldier Boy] S\u00fcren sal\u0131n\u0131mlar kesildi. (G\u00fc\u00e7leri al\u0131nanlar geri verilmedi.)");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
