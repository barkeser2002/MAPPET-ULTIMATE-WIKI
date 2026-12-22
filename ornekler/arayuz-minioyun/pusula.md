# Örnek: Pusula şeridi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](pusula-2.md)

**Düzey:** orta · **Fonksiyon:** `main`, `isaretle`, `giris`

**Tam dosya:** [pusula.js](../../raw/ornekler/arayuz-minioyun/pusula.js) (105 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Aksiyon çubuğunda kuzey, doğu, güney ve batıyı gösteren şerit. İşaretlenen nokta şeritte sarı elmas olarak durur, uzaklığı yanında yazar.

![Pusula şeridi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/pusula.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa (aç/kapa), `isaretle` fonksiyonunu ikinci bir tuşa bağla.
- `giris` fonksiyonunu `player_login` tetikleyicisine ekle.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ADIM` | Şeritte iki işaret arası derece |
| `YARIM` | Ortanın iki yanındaki işaret sayısı |
| `ARALIK` | Kaç tick'te bir yenilensin |

## Nasıl çalışır

- Minecraft'ta yaw 0 güney, 90 batı, 180 kuzeydir; tablo buna göre yazılmıştır.
- Hedefin açısı `atan2(-dx, dz)` ile bulunur ve en kısa dönüş yönüne çevrilir.
- Hedef şeridin dışındaysa kenara yapışır, hangi yana döneceğini gösterir.
