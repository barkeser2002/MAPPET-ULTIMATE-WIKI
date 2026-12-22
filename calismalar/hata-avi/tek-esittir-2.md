# Hata avı H14: Herkese açılan kapı

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tek-esittir.md)

## Ders

- Karşılaştırma `===`, farklı mı sorusu `!==`. `==` ve `!=` tür çevirerek karşılaştırır; alışkanlığın üç işaretli olsun.
- Yetki denetimini "yetkili değilse çık" biçiminde yaz. Unutulan ya da bozulan bir koşul o zaman kapıyı açmaz.
- Denetimi **iki** hesapla dene: geçmesi gerekenle ve geçmemesi gerekenle. Yalnızca kendi hesabınla denersen bu hata hiç görünmez.
- Değişkeni sağa almak da korur: `if ("yetkili" = rutbe)` yazarsan script derlenmez ve hatayı hemen görürsün.
