# eldrixkorku.js — adlar() (satır 498)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  DENETİM TANIMLARI (GUI bu tablolardan otomatik kurulur)
//  t: sayi (trackpad) | sec (döngülü buton) | ack (anahtar) | yazi (metin kutusu)
//  y: satır, s/n: n sütunlu satırda s. sütun
// ---------------------------------------------------
function adlar(dizi, alan)
{
    var a = [];

    for (var i = 0; i < dizi.length; i++) a.push(alan === undefined ? dizi[i][0] : dizi[i][alan]);

    return a;
}
```
