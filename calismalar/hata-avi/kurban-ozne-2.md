# Hata avı H13: Düşmanı iyileştiren kılıç

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kurban-ozne.md)

## Ders

- Bir tetikleyiciye script yazmadan önce öznenin ve object'in kim olduğuna bak: [tetikleyici değerleri](../../rehberler/esya-tetikleyici/tetikleyici-degerleri.md) tablosu.
- Değişkenlere rolüne göre ad ver (`vuran`, `vurulan`, `sahip`, `hedef`). Her yerde `p` kullanmak bu tür karışıklığı gizler.
- Emin olmadığında scriptin ilk satırında ikisini de yazdır: `c.send("ozne: " + c.getSubject().getName())`.
- Komut bloklarında da aynı kural geçerlidir: bu tetikleyicideki `@s` vurulanı gösterir; vurana ulaşmak için `${object_name}` yazılır.
