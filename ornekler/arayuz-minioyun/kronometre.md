# Örnek: Kronometre

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kronometre-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`, `tur`, `iptal`

**Tam dosya:** [kronometre.js](../../raw/ornekler/arayuz-minioyun/kronometre.js) (98 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Oyuncunun kendi kronometresi. Süre aksiyon çubuğunda akar, tur süreleri sohbete yazılır.

![Kronometre taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/kronometre.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa (başlat ve bitir), `tur` ve `iptal` fonksiyonlarını iki ayrı tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ARALIK` | Ekran kaç tick'te bir yenilensin |

## Nasıl çalışır

- Süre tick sayarak değil `Date.now()` farkıyla ölçülür; sunucu yavaşlasa da doğru kalır.
- Başlangıç zamanı aynı zamanda jetondur, yeni kronometre eski döngüyü durdurur.

## Kod

```javascript
// KRONOMETRE - Başlat, tur al, bitir. En iyi süreyi oyuncuda saklar.
// Kurulum: main -> tuş (başlat / bitir), tur -> tuş, iptal -> tuş.

var ARALIK = 2;                              // aksiyon çubuğu kaç tick'te bir yenilensin

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000), dk = Math.floor(sn / 60), salise = Math.floor(ms % 1000 / 10);

    sn = sn % 60;

    return dk + ":" + (sn < 10 ? "0" : "") + sn + "." + (salise < 10 ? "0" : "") + salise;
}

function oku(ad)
{
    var ham = mappet.get("krono." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}
```
