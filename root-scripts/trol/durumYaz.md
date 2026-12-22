# trol.js — durumYaz() (satır 193)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Durum yazısı (id: "durum") - başarılıysa yeşil, değilse kırmızı
function durumYaz(ctx, mesaj, basarili)
{
    try
    {
        var d = ctx.get("durum");

        d.label(mesaj);
        d.color(basarili ? 0x55FF55 : 0xFF5555);
    }
    catch (err) {}
}
```
