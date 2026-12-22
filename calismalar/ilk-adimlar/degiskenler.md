# İlk adım A4: Değişkenler: sayı, yazı ve birleştirme

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](degiskenler-2.md)

**Süre:** 15 dk · **Önceki:** [A3](hatayi-oku.md) · **Sonraki:** [A5](nokta-ve-api.md)

## Kutu fikri

Değişken, üstünde ad yazan bir kutudur. `var` ile açılır, `=` ile doldurulur, adı yazılınca içindeki okunur.

```javascript
function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();        // yazı
    var altin = 25;              // sayı
    var vergi = 5;

    altin = altin - vergi;       // kutunun içini değiştir (var yeniden yazılmaz)

    p.send("Oyuncu: " + ad);
    p.send("Kalan altın: " + altin);
}
```

`=` matematikteki eşittir değildir; "sağdakini hesapla, soldaki kutuya koy" demektir. Bu yüzden `altin = altin - vergi` anlamlıdır.

Ad kuralları: harfle başlar, boşluk içermez, Türkçe harf kullanmamak en güvenlisidir. Ne tuttuğunu söyleyen adlar seç: `x` yerine `kalanSure`.

## Sayı ve yazı aynı şey değildir

`5` sayıdır, `"5"` yazıdır. `+` işareti ikisinde farklı çalışır:

| Yazılan | Sonuç | Neden |
| --- | --- | --- |
| `2 + 3` | `5` | İki sayı toplanır. |
| `"2" + "3"` | `"23"` | İki yazı uç uca eklenir. |
| `"Toplam: " + 2 + 3` | `"Toplam: 23"` | Soldan başlanır; yazıya eklenen her şey yazı olur. |
| `"Toplam: " + (2 + 3)` | `"Toplam: 5"` | Parantez önce toplatır. |

Yazı olarak gelen sayıyı sayıya çevirmek için `Number("5")` kullanılır.
