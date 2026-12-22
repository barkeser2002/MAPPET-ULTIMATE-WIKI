# Örnek: Kaydırma bulmacası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kaydirma-bulmacasi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [kaydirma-bulmacasi.js](../../raw/ornekler/arayuz-minioyun/kaydirma-bulmacasi.js) (136 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Klasik 15 bulmacası. Fareyle ya da ok tuşlarıyla oynanır, yerine oturan taş yeşile döner.

![Kaydırma bulmacası taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/kaydirma-bulmacasi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da bloğa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `N` | Tahtanın kenarı: 3 kolay, 4 klasik, 5 zor |
| `KARE` | Taşın boyu |

## Nasıl çalışır

- Tahta çözülmüş hâlden geçerli hamlelerle karıştırılır. Rastgele dizilseydi yarısı çözülemezdi.
- Menü kapanınca süre durur, açınca kaldığı yerden sürer (sunucu kapanana kadar).

## Kod

```javascript
// KAYDIRMA BULMACASI - Taşları boşluğa kaydırıp 1'den 15'e sırala. Fareyle ya da ok tuşlarıyla.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var N = 4;                                   // 3: kolay, 4: klasik, 5: zor
var KARE = 34;
var W = N * KARE + 16, H = W + 44;

function oku(ad)
{
    var ham = mappet.get("kaydirma." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kaydirma." + ad, JSON.stringify(s)); }
```
