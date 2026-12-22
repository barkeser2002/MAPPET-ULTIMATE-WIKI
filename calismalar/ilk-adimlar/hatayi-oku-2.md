# İlk adım A3: Bozup düzelt: hata mesajını okuma

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hatayi-oku.md)

## İki tür hata

- **Yazım hatası** (`Expected ...`, `Missing ...`): dosya hiç okunamaz, hiçbir satır çalışmaz.
- **Çalışma hatası** (`is not defined`, `is not a function`): önceki satırlar çalışır, o satırda durur. Üç mesajdan ikisi geldiyse hata üçüncüdedir.

Bir üçüncüsü daha vardır ve en zorudur: hata mesajı yoktur ama sonuç yanlıştır. Onun ilacı ara ara yazdırmaktır:

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("1: başladı");

    var can = p.getHp();

    p.send("2: can = " + can);
}
```

`1` çıkıp `2` çıkmıyorsa sorun ikisinin arasındadır. İş bitince bu satırları sil.

## Kendini sına

1. İki hatayı birden yap (`p.sent` ve eksik `}`). Hangisi önce söyleniyor? Neden?
2. Şu satırda ne eksik: `p.send("Merhaba);`
3. Mesajın satır numarası 6 diyor ama altıncı satır yalnızca `}`. Nereye bakarsın?

Cevaplar: 1) Eksik `}` söylenir, çünkü dosya okunamadan hiçbir satır çalışmaz. 2) Kapanan tırnak. 3) Bir üst satıra: büyük olasılıkla orada bir parantez ya da tırnak açık kalmıştır.
