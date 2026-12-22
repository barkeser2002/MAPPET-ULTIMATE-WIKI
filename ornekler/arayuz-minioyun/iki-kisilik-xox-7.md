# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](iki-kisilik-xox-6.md)

## Kod (devam)

```javascript
function ayril(c, ad, o, ben)
{
    var rakip = o.ad[1 - ben], p = c.getServer().getPlayer(rakip);

    // Önce kayıtları sil: rakibin ekranı kapanınca bu fonksiyon yeniden çalışmasın
    mappet.set("xox2.oyuncu." + ad, null);
    mappet.set("xox2.oyuncu." + rakip, null);
    mappet.set("xox2.oda." + o.no, null);

    if (!p) return;

    p.closeUI();
    p.send("§e" + ad + " oyundan ayrıldı. Skor: " + o.skor[1 - ben] + " - " + o.skor[ben]);
}
```

## Geliştirme fikirleri

- Ortaya para koyup kazanana vermek.
- Tahtayı değiştirip dama ya da amiral battı yapmak.

## İlgili sayfalar

- [Rehber: açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Rehber: oyuncu seçme listesi](../../rehberler/arayuz/oyuncu-secici.md)
- [Rehber: kapanışı yakalama ve menü ayarları](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
- [Rehber: geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
