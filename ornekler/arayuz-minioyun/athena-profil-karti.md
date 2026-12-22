# Örnek: Athena profil kartı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-profil-karti-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-profil-karti.js](../../raw/ornekler/arayuz-minioyun/athena-profil-karti.js) (85 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Oyuncunun adını, konumunu ve üç çubuğunu gösteren kart. Kapatmadan güncellenen Athena UI ekranının en küçük örneği.

![Athena profil kartı taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-profil-karti.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `CUBUK` | Çubuklar: ad, renk, doluluk oranı ve yazı |
| `PARCA` | Bir çubuktaki kutu sayısı |
| `ARALIK` | Kaç tick'te bir bakılsın |

## Nasıl çalışır

- Athena'da dikdörtgenin boyu sonradan değişmez, rengi değişir. Çubuk bu yüzden küçük kutulardan yapılır.
- `eski` nesnesi ekrandaki değerleri hatırlar, yalnızca değişen öğe gönderilir.
- Kart kapanınca ya da yeniden açılınca döngü durur.
