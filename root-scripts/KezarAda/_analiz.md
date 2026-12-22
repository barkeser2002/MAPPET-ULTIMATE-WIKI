# KezarAda.js — analiz

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Ritüelin durumu `mappet.set` ile geçici bellekte tutulur; sunucu kapanınca silinir. Sohbet tetikleyicisi `/ada`, `/ada <oyuncu>`, `/adaiptal` ve `/adabitir` komutlarını (ünlemli biçimleriyle birlikte) tanır; dilek aşamasında sahibin yazdığı, `/` ya da `!` ile başlamayan ilk mesaj dilek sayılır.

## Giriş noktaları
- [main()](main.md): sohbet ya da komut tetikleyicisi; gelen metni çözer.
- [chat()](chat.md): aynı işi yapan ek giriş.
- [command()](command.md): aynı işi yapan ek giriş.
- [ada()](ada.md): `main` ile aynı işi yapan ek giriş; ritüel yalnızca gelen mesaj `/ada` komutuysa başlar.
- [adaiptal()](adaiptal.md): `main` ile aynı işi yapan ek giriş; iptal için gelen mesaj `/adaiptal` olmalıdır.
- [adabitir()](adabitir.md): `main` ile aynı işi yapan ek giriş; `/adabitir` mesajı gelince hedefe 60 dakikalık `/tempban` uygulanır ve dilek aşamasına geçilir.

## Ayarlar
- `STILL_TICKS` (`200`): 10 saniye
- `RITUAL_TICKS` (`300`): 15 saniye
- `DEATH_DELAY_TICKS` (`80`): 4 saniye
- `CLOSE_TICKS` (`120`): 6 saniye

## Dikkat
- Ritüeli yalnızca `OWNER` başlatabilir. `RP_NAME` yalnızca sohbet önekini değiştirir; ekran başlığında ve dilek mesajında görünen ad kodda ayrıca yazılıdır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [JSON ile yapılı veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Gecikmeli çalıştırma: scheduleScript](../../rehberler/zamanlama/gecikmeli-calistirma.md)
