# Rehber: Çekme ve kanca

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cekme-ve-kanca-2.md)

Çekmenin özü: hedef noktaya giden yönü bul, sabit hızla o yöne hız ver ve bunu her tick'te yinele.

```javascript
var CEKIM_HIZI = 0.6;

function cek(varlik, cx, cy, cz)
{
    var pos = varlik.getPosition();
    var dx = cx - pos.x, dy = cy - pos.y, dz = cz - pos.z;
    var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uz < 0.0001) return 0;

    var k = CEKIM_HIZI / uz;

    varlik.setMotion(dx * k, dy * k, dz * k);

    return uz;      // çağıran taraf mesafeye göre durdurur
}
```

`cekim_kuyusu.js` bunu bir merkezin 20 blok çevresindeki canlılara 4 tick'te bir uygular; merkeze 1.6 bloktan yakın olanlara her turda ezilme hasarı verir. Döngü iskeleti için bkz. [döngü kurma](../zamanlama/dongu-kurma.md), çevre taraması için [yarıçap taraması](../hedefleme/yaricap-taramasi.md).

Kanca ([`zincirkanca.js`](../../root-scripts/zincirkanca/index.md)) bakılan oyuncuyu kullanana doğru çeker. Hedef [rayTrace](../hedefleme/bakilan-varlik.md) ile seçilir, sonra her tick şu adım çalışır:
