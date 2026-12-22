# ResettingEllemeyinBozulur.js — analiz

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Sahibi bir kez çalıştırınca kayıt başlar. Döngü her oyuncunun morph'unu düzenli aralıkla okur, değiştiyse geçmişe ekler ve eski kayıtları siler.

## Giriş noktaları
- [main()](main.md): kaydı başlatır (yalnızca sahibi).
- [sunucuAcildi()](sunucuAcildi.md): sunucu açılış tetikleyicisi; kaydı yeniden başlatır.
- [oyuncuGirdi()](oyuncuGirdi.md): oyuncu girişi tetikleyicisi.
- [oyuncuCikti()](oyuncuCikti.md): oyuncu çıkışı tetikleyicisi.
- [oyuncuOlduDogdu()](oyuncuOlduDogdu.md): ölüm ve yeniden doğma tetikleyicisi.
- [sohbet()](sohbet.md): sohbet tetikleyicisi; duran döngüyü fark edip başlatır.

## Ayarlar
- `SAHIP` (`"OyuncuAdi"`): SADECE bu kişi açıp kapatabilir (büyük/küçük harf fark etmez). Boş bırakırsan KİMSE açamaz.
- `SAHIP_UUID` (`""`): ÖNERİLİR: OyuncuAdi'ın UUID'si (örn. "069a79f4-44e9-4726-a5be-fca90e38aaf5").
- `KONTROL_TICK` (`4`): Kaç tick'te bir kontrol edilsin (4 = saniyede 5 kez)
- `MAKS_GECMIS` (`20`): Bir oyuncu için tutulacak en fazla morph kaydı
- `SILME_DAKIKA` (`60`): Kaç dakikada bir tüm geçmişler otomatik silinsin (0 = kapalı)
- `NABIZ_ASIMI_MS` (`10000`): Döngü bu kadar süredir yazmıyorsa "kapalı" sayılır (sunucu çok kasarsa kapatma açma sanılmasın diye 10 sn)
- `MORPH_YOK` (`"__yok__"`): Script 2 ile AYNI olmalı
- `K_SILME` (`"mh_g_silme"`): son silme zamanı (ms)
- `K_SAHIP` (`"mh_g_sahip"`): kaydi acan oyuncu (otomatik silme bildirimi ona gider)
- `K_KALICI` (`"mh_g_kalici"`): 1 = bir kez acildi, ARTIK ASLA KAPANMAZ (sunucu yeniden baslasa da tekrar baslar)
- `K_HABER` (`"mh_g_haber"`): 1 = otomatik yeniden baslatildi, sahibe haber verilecek
