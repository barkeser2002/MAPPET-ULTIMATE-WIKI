# TelsizByPolat.js — mesajGonder() (satır 774)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesajGonder(c, p, ctx)
{
    var durum = p.getStates();
    var tur = String(durum.getString("wp_tur"));
    var karsi = String(durum.getString("wp_karsi"));

    if (karsi === "")
    {
        return;
    }

    durum.setNumber("wp_acik", 1);

    var metin = temizle(ctx.getData().getString("mesaj"));

    if (metin === "")
    {
        return;
    }

    if (tur === "grup")
    {
        grupMesajGonder(c, p, ctx, karsi, metin);
    }
    else
    {
        ozelMesajGonder(c, p, ctx, karsi, metin);
    }
}
```
