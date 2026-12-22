# eldrixkorku.js — skinTemizle() (satır 767)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SKİN SİSTEMİ
//  Girdi şunlardan biri olabilir (öncelik sırasıyla):
//   1) Skin kütüphanesindeki ad       2) @hedef   3) @ben
//   4) Çevrimiçi oyuncu adı           5) URL / kaynak yolu (olduğu gibi)
// ---------------------------------------------------
function skinTemizle(s)
{
    s = kirp(s).replace(/["\\\r\n{}]/g, "");

    return s.length > 300 ? s.substring(0, 300) : s;
}
```
