# Örnek: AFK durumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](afk-durumu-2.md)

## Kod (devam)

```javascript
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.getStates().setNumber("rp_afk", 0);
    mappet.set("afk.iz." + p.getUniqueId(), null);
}
```

## Ayarlar

- `SURE_DK`: kaç dakika hareketsiz kalanın AFK sayılacağı.
- `AT_DK`: kaç dakika sonra sunucudan atılacağı. 0 iken kimse atılmaz, yetkililer hiçbir zaman atılmaz.

## Nasıl çalışır

- Konuma bakılmaz, yalnız bakış yönü ölçülür. Su akıntısına giren ya da vagonda dönen oyuncu bu yüzden aktif sayılmaz. Karşılığında, fareye hiç dokunmadan beş dakika düz yürüyen biri de AFK görünür.
- Oyuncu çıktığı bakış yönüyle geri girer. `giris` eski ölçümü silmeseydi, saatler sonra giren oyuncu ilk ölçümde "saatlerdir hareketsiz" görünür ve hemen AFK olurdu.
- `sohbet` bloğu diğer komutların altında kalırsa, komutu iptal eden script zinciri durdurduğu için oyuncunun yazdığını görmez.

## Geliştirme fikirleri

- `AT_DK` dolmadan bir dakika önce oyuncuya `sendTitle` ile uyarı göster.
- `duyur` yerine oyuncunun başlığına küçük bir "AFK" yazısı gönder, sohbet kalabalıklaşmasın.

## İlgili sayfalar

- [Tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md)
- [Geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
- [Mesai ve maaş](mesai-maas.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
