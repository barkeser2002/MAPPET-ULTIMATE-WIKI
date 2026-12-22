# sonsuzlukeldiveni.js — tozAcil() (satır 1162)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function tozAcil(c)
{
    try
    {
        var seq = dget(c, "ts.seq", null);
        var ps = oyuncular(c);

        if (seq !== null) bitir(c, ps, dunyalar(ps), seq);

        for (var i = 0; i < ps.length; i++) { efektAl(ps[i], "blindness"); efektAl(ps[i], "slowness"); }

        c.getSubject().send(SS + "a[Eldiven] \u015eaklatma durduruldu, g\u00f6ky\u00fcz\u00fc d\u00fczeltildi. (Tozlar geri getirilmedi: geriGetir kullan.)");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
