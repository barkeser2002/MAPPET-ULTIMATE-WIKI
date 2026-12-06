# codemanbilgisayar.js — kategoriler() (satır 784)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- haber kategorileri
function kategoriler() {
    var k = "pc_haber_kat";
    if (ONB.hasOwnProperty(k + "#k")) return ONB[k + "#k"];
    var a = yukle(k, null);
    if (!diziMi(a)) a = [];
    ONB[k + "#k"] = a;
    return a;
}
```
