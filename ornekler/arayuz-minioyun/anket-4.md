# Örnek: Canlı anket

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](anket-3.md)

## Kod (devam)

```javascript
// Anketi açık olan bütün oyuncuların ekranını günceller
function herkesiYenile(c)
{
    var liste = c.getServer().getAllPlayers(), sayilar = oylar(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i), ctx = o.getUIContext();

        if (!ctx || ctx.isClosed() || !ctx.get("anket_sonuc")) continue;

        sonucCiz(ctx.get("anket_sonuc"), sayilar, oyu(o));
        ctx.sendToPlayer();                  // başka oyuncunun menüsü kendiliğinden gitmez
    }
}
```

## Geliştirme fikirleri

- Bitiş tarihi eklemek.
- Sonucu bitince [sohbet duyurusuna](../../rehberler/temeller/mesaj-gonderme.md) dönüştürmek.

## İlgili sayfalar

- [Rehber: açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Örnek: sohbetten oy verilen anket](../sunucu-rp/anket.md)
