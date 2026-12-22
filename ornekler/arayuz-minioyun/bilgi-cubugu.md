# Örnek: Bilgi çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bilgi-cubugu-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`, `giris`

**Tam dosya:** [bilgi-cubugu.js](../../raw/ornekler/arayuz-minioyun/bilgi-cubugu.js) (88 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Aç/kapa çalışan basit HUD. Yazı ekranın altında, eşya çubuğunun üstünde durur.

![Bilgi çubuğu taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/bilgi-cubugu.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla: ilk basış açar, ikincisi kapatır.
- `giris` fonksiyonunu `player_login` tetikleyicisine ekle; açık bırakan oyuncuda yeniden başlar.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ARALIK` | Kaç tick'te bir yenilensin |

## Nasıl çalışır

- Oyun saati `getTime` değerinden bulunur: 0 tick sabah 06.00'dır.
- Her açılışta yeni jeton üretilir. Eski döngü kendi jetonunu bulamayınca durur.
- Aksiyon çubuğu birkaç saniyede silinir, bu yüzden yazı düzenli yenilenir.

## Kod

```javascript
// BİLGİ ÇUBUĞU - Aksiyon çubuğunda can, açlık, yön, konum ve oyun saati.
// Kurulum: main -> tuş (aç/kapa), giris -> player_login tetikleyicisi (açık kaldıysa sürdürür).

var PARCALAR = ["can", "aclik", "yon", "konum", "saat"];    // istemediğini sil, sırasını değiştir
var ARALIK = 10;                             // tick; aksiyon çubuğu 60 tick ekranda kalır
var YONLER = ["Güney", "Güneybatı", "Batı", "Kuzeybatı", "Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu"];
```
