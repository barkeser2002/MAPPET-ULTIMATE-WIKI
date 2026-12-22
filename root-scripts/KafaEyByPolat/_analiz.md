# KafaEyByPolat.js — analiz

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kafa 14 tick (0,7 saniye) içinde hedef açıya indirilir. Eğik kaldığı sürece hedef yürüyemez ve zıplayamaz; aynı oyuncuya bakıp ikinci kez çalıştırınca kafa animasyonla kalkar.

## Giriş noktaları
- [main()](main.md): bakılan oyuncuyu eğer ya da serbest bırakır.
- [animTick()](animTick.md): eğilme animasyonunu ve kilidi sürdüren döngü.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `YETKILILER` (`["oyuncuadi"]`): Scripti kullanabilen isimler (küçük harf). Boş bırakırsan herkes kullanır
- `MENZIL` (`30`): Bakarak seçebileceğin en uzak mesafe (blok)
- `EGIK_PITCH` (`80`): Kafa ne kadar eğilsin (0 = düz, 90 = tam yere bakar)
- `EGILME_TICK` (`14`): Kafanın aşağı inme süresi (tick, 20 tick = 1 sn)
- `KALKMA_TICK` (`16`): Kafanın geri kalkma süresi (tick)
- `TUTMA_ARALIK` (`2`): Eğik beklerken kaç tickte bir yeniden sabitlensin
- `BEKLEME_MS` (`1000`): Art arda basmayı engelleyen bekleme (ms)
- `HATA_AYIKLA` (`false`): true: hangi yöntemin çalıştığını sana yazar
- `K_AKTIF` (`"itaat_aktif"`): Oyuncu state: kafa eğik mi (1/0)
- `K_LOOP` (`"itaat_loop"`): Oyuncu state: animasyon kimliği
- `K_PITCH` (`"itaat_pitch"`): Oyuncu state: şu anki pitch
- `K_PITCH0` (`"itaat_pitch0"`): Oyuncu state: eğilmeden önceki pitch
- `K_YAW` (`"itaat_yaw"`): Oyuncu state: sabitlenen yaw
- `K_PX` (`"itaat_px"`): Oyuncu state: sabitlenen konum

## Dikkat
- Kullanabilecek kişiler `YETKILILER` listesindedir; liste boşsa herkes kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Script ayar dosyası (.js.json)](../../rehberler/temeller/ayar-dosyasi.md)
- [Dondurma: konum ve bakış kilidi](../../rehberler/hareket/dondurma.md)
