# trol.js — dongu() (satır 797)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tekrarlayan troller: tekrar sayısı kadar, her aralik tick'te bir adim calistirir.
// "Efektleri Temizle" (sayaç artışı) ya da hedef çıkışı döngüyü durdurur.
function dongu(c, p, q, tekrar, aralik, adim)
{
    var st = p.getStates();
    var id = st.getNumber(K_DONGU);
    var qAd = String(q.getName());

    function tur(ctx, i)
    {
        if (i >= tekrar) return;
        if (st.getNumber(K_DONGU) !== id) return;

        var qq = ctx.getServer().getPlayer(qAd);

        if (!qq) return;

        try { adim(qq, i); } catch (err) { return; }

        ctx.scheduleScript(aralik, function (ctx2) { tur(ctx2, i + 1); });
    }

    tur(c, 0);
}
```
