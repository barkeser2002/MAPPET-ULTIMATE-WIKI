# Örnek: Athena ışıkları söndür

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-isiklar-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-isiklar.js](../../raw/ornekler/arayuz-minioyun/athena-isiklar.js) (130 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

5x5 lambalı bulmaca. Bir lambaya basınca kendisi ve dört komşusu ters döner, amaç bütün lambaları en az hamleyle söndürmektir.

![Athena ışıkları söndür taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-isiklar.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da bloğa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `N` | Tahtanın kenarı (3-7) |
| `KARISIM` | Bulmaca kurulurken yapılan rastgele basış |

## Nasıl çalışır

- Tahta sönük hâlden rastgele basarak kurulur, bu yüzden her bulmacanın çözümü vardır.
- Basınca yalnızca değişen beş lambanın rengi gönderilir.

## Kod

```javascript
// ATHENA IŞIKLARI SÖNDÜR - Bastığın lamba ve dört komşusu değişir; hepsini söndür.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var N = 5;                                   // tahta kenarı (3-7)
var KARISIM = 8;                             // bulmaca kurulurken yapılan rastgele basış sayısı

function oku(ad)
{
    var ham = mappet.get("isiklar." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("isiklar." + ad, JSON.stringify(s)); }
```
