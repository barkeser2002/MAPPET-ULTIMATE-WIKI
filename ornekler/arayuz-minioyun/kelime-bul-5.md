# Örnek: Kelime bul

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](kelime-bul-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || ctx.isClosed() || !s || s.bitti) return;

    var son = String(ctx.getLast() || "") || String(ctx.getHotkey() || "");

    ctx.get("durum").label("");

    if (son === "sil") s.yazilan = s.yazilan.slice(0, -1);
    else if (son.indexOf("h_") === 0 && s.yazilan.length < BOY) s.yazilan += son.substring(2);
    else if (son === "dene")
    {
        if (s.yazilan.length < BOY) { ctx.get("durum").label("§eBeş harf yaz"); return; }

        s.satir.push(s.yazilan);
        s.bitti = s.yazilan === s.kelime || s.satir.length >= HAK;
        p.playStaticSound("minecraft:block.note.pling", 0.6, s.yazilan === s.kelime ? 2 : 1);
        s.yazilan = "";
    }

    ciz(ctx, s);
    yaz(p, s);
}
```

## Geliştirme fikirleri

- Kelime listesini büyütmek (tekrar eden kelime koyma).
- Bulunan tahtayı renkli karelerle sohbette paylaşmak.

## İlgili sayfalar

- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Rehber: tuş atama](../../rehberler/grafik/tus-atama.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
