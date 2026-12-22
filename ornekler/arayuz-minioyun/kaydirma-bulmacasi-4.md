# Örnek: Kaydırma bulmacası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kaydirma-bulmacasi-3.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || !s) return;

    if (ctx.isClosed()) { s.sure += Date.now() - s.bas; yaz(ad, s); return; }        // ara verince süreyi durdur

    var son = String(ctx.getLast() || ""), tus = String(ctx.getHotkey() || "");

    if (son === "yeni") { s = yeniTahta(); yaz(ad, s); ciz(ctx, s); return; }
    if (s.bitti) return;

    var bos = s.t.indexOf(0), i = -1;

    if (son.indexOf("t_") === 0) i = Number(son.substring(2));
    else if (tus === "yukari") i = bos + N;  // ok yönü taşın gideceği yöndür
    else if (tus === "asagi") i = bos - N;
    else if (tus === "sol") i = bos + 1;
    else if (tus === "sag") i = bos - 1;

    if (komsular(bos).indexOf(i) < 0) return;

    s.t[bos] = s.t[i];
    s.t[i] = 0;
    s.hamle++;
    p.playStaticSound("minecraft:block.stone.step", 0.6, 1.4);
    s.bitti = cozuldu(s.t);
    ciz(ctx, s);

    if (s.bitti)
    {
        ctx.get("bilgi").label("§aBitti! " + s.hamle + " hamle, " + Math.round((s.sure + Date.now() - s.bas) / 1000) + " sn");
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(ad, s);
}

function cozuldu(t)
{
    for (var i = 0; i < t.length - 1; i++) if (t[i] !== i + 1) return false;

    return true;
}
```

## Geliştirme fikirleri

- Sayı yerine [resim parçaları](../../rehberler/grafik/resim-ve-ikon.md) koymak.
- Çözülünce sandık açmak.

## İlgili sayfalar

- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Rehber: tuş atama](../../rehberler/grafik/tus-atama.md)
- [Rehber: oyun iskeleti](../../rehberler/oyunlar/oyun-iskeleti.md)
