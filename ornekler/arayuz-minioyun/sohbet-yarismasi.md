# Örnek: Sohbet yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](sohbet-yarismasi-2.md)

**Düzey:** orta · **Fonksiyon:** `sohbet`, `main`, `otomatik`, `iptal`, `puanlar`

**Tam dosya:** [sohbet-yarismasi.js](../../raw/ornekler/arayuz-minioyun/sohbet-yarismasi.js) (188 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Sohbete soru yazar, doğru cevabı ilk yazan ödül ve puan alır. İstenirse belirli aralıkla kendiliğinden sorar.

![Sohbet yarışması taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/sohbet-yarismasi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `sohbet` fonksiyonunu `player_chat` tetikleyicisine ekle.
- `main` (hemen sor), `otomatik` (aç/kapa) ve `iptal` fonksiyonlarını yetkili tuşlarına bağla.
- `puanlar` herkesin tuşu olabilir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SURE`, `ARALIK_DK` | Cevap süresi (saniye) ve otomatik aralık (dakika) |
| `ODUL` | Eşya ve adet; adet 0 ise yalnızca puan |
| `KELIME`, `CUMLE` | Soru metinleri |
| `TUR` | Soru türü fonksiyonları |

## Nasıl çalışır

- Cevap Türkçe harf ve büyük küçük farkı gözetmeden karşılaştırılır.
- Soru, ödülden önce kapatılır; ikinci kazanan çıkmaz.
- Doğru mesaj `c.cancel()` ile gizlenir, yerine duyuru geçer.
