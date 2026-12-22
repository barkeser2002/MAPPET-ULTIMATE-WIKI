# trol.js — temizle() (satır 546)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizle(c, p, ctx)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var ad = String(q.getName());

    // Çalışan döngüleri durdur (sayaç artınca eski döngüler kendini sonlandırır)
    p.getStates().setNumber(K_DONGU, p.getStates().getNumber(K_DONGU) + 1);
    c.executeCommand("/effect " + ad + " clear");

    durumYaz(ctx, ad + " için efektler temizlendi.", true);
}
```
