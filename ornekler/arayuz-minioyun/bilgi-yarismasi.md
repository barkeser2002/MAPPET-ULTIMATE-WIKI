# Örnek: Bilgi yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](bilgi-yarismasi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [bilgi-yarismasi.js](../../raw/ornekler/arayuz-minioyun/bilgi-yarismasi.js) (175 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Listeden rastgele beş soru sorar. Cevaptan sonra doğru seçenek yeşil, yanlış seçim kırmızı olur.

![Bilgi yarışması taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/bilgi-yarismasi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.
- `SORU` listesini doldur; ilk seçenek doğru cevaptır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SORU` | Soru ve dört seçenek; ekranda karıştırılır |
| `SORU_SAYISI` | Bir yarışmadaki soru |
| `SURE` | Soru başına saniye |

## Nasıl çalışır

- Doğru cevap ekrana gönderilmez, karar sunucuda verilir.
- Süre çubuğu saniyede dört kez çizilir, süre dolunca soru yanlış sayılır.
- Sonuç gösterilirken ikinci basış sayılmaz.
