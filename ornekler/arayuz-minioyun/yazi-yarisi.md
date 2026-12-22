# Örnek: Yazı yarışı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](yazi-yarisi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`, `enIyiler`

**Tam dosya:** [yazi-yarisi.js](../../raw/ornekler/arayuz-minioyun/yazi-yarisi.js) (121 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Yazdıkça cümle renklenir: yeşil doğru, kırmızı yanlış, gri kalan. Bitince hız ve doğruluk yazılır.

![Yazı yarışı taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/yazi-yarisi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.
- `enIyiler` fonksiyonunu ikinci bir tuşa bağla; ilk beşi sohbete yazar.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `CUMLE` | Sorulan cümleler |

## Nasıl çalışır

- `updateDelay(0)` her harfi hemen gönderir.
- Bir anda üçten çok harf gelirse yapıştırma sayılır ve yeni cümleyle baştan başlar.
- Bir kelime beş harf kabul edilir, yazı hızı ölçmede alışılmış yöntem budur.

## Kod

```javascript
// YAZI YARIŞI - Cümleyi hatasız ve hızlı yaz; dakikada kelime ve doğruluk hesaplanır.
// Kurulum: main fonksiyonunu bir tuşa bağla. En iyi hızlar "enIyiler" fonksiyonuyla sohbete yazılır.

var CUMLE = [
    "Maden ocağında elmas ararken lavın sesini dinle.",
    "Gece olmadan önce evine dön ve kapını kapat.",
    "Eski köprünün altında saklı bir sandık var.",
    "Çiftçi buğdayı biçti, değirmenci unu öğüttü.",
    "Rüzgar kuzeyden esince gemiler limana sığındı."
];
var W = 320;

function oku(ad)
{
    var ham = mappet.get("yazi." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("yazi." + ad, JSON.stringify(s)); }
```
