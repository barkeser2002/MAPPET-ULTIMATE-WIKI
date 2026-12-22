# darbeemilimi.js — main() (satır 13)

[← darbeemilimi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Otomatik ayırıcı: hasar değeri varsa biriktir, yoksa serbest bırak
function main(c) {
    var hasar = c.getValue("damage");
    if (hasar && hasar > 0) {
        biriktir(c);
    } else {
        serbest(c);
    }
}
```
