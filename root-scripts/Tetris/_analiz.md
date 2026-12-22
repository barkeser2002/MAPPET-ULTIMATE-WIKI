# Tetris.js — analiz

[← Tetris.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Ekran altı katmana bölünmüştür; yalnızca değişen katman yeniden gönderilir. A/D ile hareket, W ile döndürme, SPACE ile hızlı düşürme, C ile saklama yapılır.

## Giriş noktaları
- [main()](main.md): oyunu açar.
- [handler()](handler.md): tuş ve tıklamaları işler.
- [tick()](tick.md): düşme döngüsü.

## Ayarlar
- `HUB` (`"arcade"`): Arcade menu scriptinin adi
- `PW` (`300, PH = 272`): panel boyutu
- `CS` (`11`): hucre boyutu (piksel)
- `NC` (`10, NR = 22, HID = 2`): sutun, toplam satir, gizli satir
- `BX` (`94, BY = 36`): tahtanin panel icindeki konumu
- `LOOP` (`2`): oyun dongusu: 2 tick (saniyede 10)
- `LOCK_LOOPS` (`5`): yere degdikten sonra kilitlenme gecikmesi

## Dikkat
- Dosya başlığı script adı olarak `tetris` önerir; kod bu adı kullanmaz, başka adla da çalışır.
- M tuşu oyunu duraklatıp [arcade](../arcade/index.md) adlı oyun salonu scriptini açar; o script kayıtlı değilse yalnızca oyun duraklar, SPACE ile devam edilir.

## İlgili rehberler
- [Hata yakalama ve log](../../rehberler/temeller/hata-yakalama.md)
- [Açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Kapanışı yakalama ve menü ayarları](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
- [Çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Tuş atama: keybind ve getHotkey](../../rehberler/grafik/tus-atama.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
- [Geçici bellek: mappet.set ve mappet.get](../../rehberler/veri-saklama/gecici-bellek.md)
- [Rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
