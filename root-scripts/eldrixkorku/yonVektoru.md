# eldrixkorku.js — yonVektoru() (satır 675)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GEOMETRİ
// ---------------------------------------------------
// yaw'a göre ileri/sağ vektörü (Minecraft: yaw 0 = +Z, 90 = -X)
function yonVektoru(yaw, ileri, sag)
{
    var r = radyan(yaw);

    return {
        x: (-Math.sin(r) * ileri) + (-Math.cos(r) * sag),
        z: (Math.cos(r) * ileri) + (-Math.sin(r) * sag)
    };
}
```
