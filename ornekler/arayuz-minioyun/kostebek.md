# Örnek: Köstebek

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kostebek-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [kostebek.js](../../raw/ornekler/arayuz-minioyun/kostebek.js) (113 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Otuz saniyede en çok köstebeği yakala. Altın köstebek üç puan, boşa vurmak eksi bir puandır.

![Köstebek taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/kostebek.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da bloğa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SURE` | Oyun süresi (saniye) |
| `ILK`, `EN_HIZLI` | Köstebeğin görünme süresi: başta ve en hızlıda (tick) |
| `ALTIN` | Altın köstebek olasılığı |

## Nasıl çalışır

- Her köstebeğin jetonu vardır. Yakalanınca eski zamanlayıcı geçersiz olur ve hemen yenisi çıkar.
- Aynı delikten art arda çıkmaz.

## Kod

```javascript
// KÖSTEBEK - Kutudan çıkan köstebeğe batmadan tıkla. Yakaladıkça hızlanır.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var SURE = 30;                               // saniye
var N = 3, KARE = 48;                        // 3x3 delik
var ILK = 22, EN_HIZLI = 9;                  // köstebeğin görünme süresi (tick)
var ALTIN = 0.12;                            // altın köstebek olasılığı (3 puan)

function oku(ad)
{
    var ham = mappet.get("kostebek." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kostebek." + ad, JSON.stringify(s)); }
```
