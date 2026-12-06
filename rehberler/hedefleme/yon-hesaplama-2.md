# Rehber: Yön hesapları: yaw, pitch ve vektörler

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yon-hesaplama.md)

Açı farkı: iki yaw arasındaki en kısa dönüşü bulurken 360 sarmasını hesaba kat (`ZorlaBakis.js`):

```javascript
function aciFarki(a, b)
{
    var f = b - a;

    while (f > 180) f -= 360;
    while (f < -180) f += 360;

    return f;
}
```

Hangi açı nereden okunur ([IScriptEntity](../../api/IScriptEntity/index.md)):

- `getRotations()`: `x` pitch, `y` gövde yaw, `z` kafa yaw.
- `getYaw()`, `getPitch()`, `getYawHead()`: aynı değerler tek tek.
- `getLook()`: bakış yönünün hazır birim vektörü.
- `getEyeHeight()`: göz yüksekliği. Sabit 1.62 yerine bunu kullanmak eğilen oyuncuda ve farklı boydaki morph'ta doğru sonuç verir.

Kaynak scriptler: `arkayatp.js`, `deicideye.js`, `denemeke.js`, `SuperDuyma.js`, `atraindash.js`
