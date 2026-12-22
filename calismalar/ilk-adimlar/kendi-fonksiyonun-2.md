# İlk adım A7: Kendi fonksiyonunu yaz

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kendi-fonksiyonun.md)

## Kutular dışarı sızmaz

Bir fonksiyonun içinde `var` ile açılan kutu yalnızca o fonksiyonda yaşar. `durum` içindeki `k`, `main` içinde yoktur. Değeri taşımanın yolu argüman vermek ve `return` ile geri almaktır.

## Bir dosyada birden çok giriş

Mappet varsayılan olarak `main` fonksiyonunu çağırır ama başkasını da çağırabilir. Komutun sonuna adını yaz:

```
/mp script exec @s ilk doyur
```

Böylece birbirine yakın işler tek dosyada durabilir. Dışarıdan çağrılacak fonksiyona Mappet yalnızca `c` verir; başka argüman bekleyen bir fonksiyonu böyle çağıramazsın.

## Kendini sına

1. `bilgi(p, etiket, deger)` fonksiyonu yaz: `§7Can: §f20` biçiminde satır göndersin. Can, açlık ve seviye için üç kez çağır.
2. `buyuk(a, b)` iki sayıdan büyük olanı geri versin.
3. Şu fonksiyon neden hiçbir şey yazmıyor? `function topla(a, b) { a + b; }`

Cevap 3: Toplam hesaplanıyor ama geri verilmiyor. `return a + b;` olmalı.
