# ScriptVector

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Üç boyutlu nokta ya da yön: `x`, `y`, `z` alanları doğrudan okunur ve yazılır.

- Nasıl alınır: `mappet.vector(x, y, z)`, `varlik.getPosition()`, `varlik.getLook()`, `ray.getHitPosition()`
- Ayrıca bak: [Yön hesapları](../../rehberler/hedefleme/yon-hesaplama.md)
- Özgün İngilizce Javadoc: [ai/api/ScriptVector.txt](../../ai/api/ScriptVector.txt)

## Hesap

- [`add`](add.md): İki vektörün toplamını **yeni** vektör olarak döndürür; eskiler değişmez
- [`subtract`](subtract.md): Bu vektörden diğerini çıkarır ve yeni vektör döndürür
- [`multiply`](multiply.md): Bütün bileşenleri bir sayıyla çarpar ve yeni vektör döndürür
- [`length`](length.md): Vektörün uzunluğunu döndürür
- [`normalize`](normalize.md): Aynı yönde, uzunluğu 1 olan yeni vektör döndürür

## Metin

- [`toArrayString`](toArrayString.md): `[x, y, z]` biçiminde metin döndürür
