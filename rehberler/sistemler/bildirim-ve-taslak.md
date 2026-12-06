# Rehber: Bildirim, taslak ve canlı metin

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bildirim-ve-taslak-2.md)

Panel içi bildirim: işlem sonucunu sohbete yazmak yerine panelin köşesinde kısa süreli bir kutu gösterilir. Bildirim durumda zaman damgasıyla saklanır.

```javascript
function toast(st, m, tip)
{
    st.toast = { m: String(m), ts: Date.now(), tip: tip || "bilgi" };
}

function bildir(ctx, st, m, tip)
{
    toast(st, m, tip);
    ctx.toast = true;
    kat(ctx, "ovl");
}
```

Kaybolması zamanlanır. Zamanlanan işlev, o arada yeni bir bildirim gelip gelmediğini zaman damgasından anlar; geldiyse eskisinin silme işi hiçbir şey yapmaz.

```javascript
function toastPlanla(c, p, st)
{
    var ad = String(p.getName()), ts = st.toast ? st.toast.ts : 0;

    c.scheduleScript(92, function (c2)
    {
        var pl = c2.getServer().getPlayer(ad);

        if (!pl) return;

        var s2 = durumAl(pl);

        if (!s2.toast || s2.toast.ts !== ts) return;        // yeni bildirim gelmiş

        s2.toast = null;
        durumYaz(pl, s2);

        var uc = pl.getUIContext();

        if (!uc || uc.isClosed()) return;

        ciz(pl, s2, { ovl: 1 }, uc, null);
        uc.sendToPlayer();
    });
}
```

Bildirim türü (`iyi`, `hata`, `bilgi`) rengi belirler. Script son 8 bildirimi ayrı bir listede de tutar ve "bildirim merkezi" olarak gösterir.

Daha basit paneller tek satırlık durum metni kullanır ([`codemanmarket.js`](../../root-scripts/codemanmarket/index.md)): her işlem bir metin döndürür, metin oyuncuya özel bir tabloda tutulur ve panelin altında gösterilir. Kaybolması gerekmez; bir sonraki işlem üstüne yazar.

Taslak: oyuncu uzun bir metin yazarken menüyü kapatırsa (yanlışlıkla ESC) emeği kaybolmamalı. Kapanış işlevi yarım metni taslak olarak kaydeder ve oyuncuya söyler.
