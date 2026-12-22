# Örnek: Otomatik duyuru

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](otomatik-duyuru.md)

## Kod (devam)

```javascript
function satir(d)
{
    var m = mappet.createCompound();

    m.setString("text", ONEK + d.yazi);

    if (d.baglanti || d.komut)
    {
        var t = mappet.createCompound();

        t.setString("action", d.baglanti ? "open_url" : "run_command");
        t.setString("value", d.baglanti || d.komut);
        m.setCompound("clickEvent", t);
    }

    return m;
}
```

## Ayarlar

- `ARA_DK`: iki duyuru arasındaki dakika.
- `ONEK`: her duyurunun başına gelen yazı.
- `DUYURULAR`: `yazi` zorunludur. `baglanti` web adresi açar ve `http://` ya da `https://` ile başlamalıdır. `komut` oyuncunun ağzından sohbete yazılır. İkisi birden varsa `baglanti` geçerlidir.

## Nasıl çalışır

- Script saniyede bir çalışır ama son duyurunun zamanını `mappet.set` ile bellekte tutar; süre dolmadıysa hemen çıkar. Sunucu yeniden başlayınca sayaç ve sıra sıfırlanır.
- Tıklanan `!gunluk` satırı normal bir sohbet mesajı gibi gider. O komutu tanıyan script kurulu değilse yazı herkese görünür, bu yüzden yalnız kurduğun komutları yaz.

## Geliştirme fikirleri

- Duyuruya `yetkili: true` alanı ekleyip o satırı yalnız `rp_yetkili` olanlara gönder.
- Duyuruları sunucu state'inde sakla ve `!duyuru ekle` komutuyla oyun içinden yönet.

## İlgili sayfalar

- [Oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
- [Zamanlı etkinlik](zamanli-etkinlik.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
