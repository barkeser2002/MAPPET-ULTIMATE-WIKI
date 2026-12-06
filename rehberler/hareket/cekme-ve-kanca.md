# Rehber: Çekme ve kanca

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cekme-ve-kanca-2.md)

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

Kanca (`zincirkanca.js`) bakılan oyuncuyu kullanana doğru çeker. Hedef [rayTrace](../hedefleme/bakilan-varlik.md) ile seçilir, sonra her tick şu adım çalışır:

```javascript
function kancaAdimi(cekilen, ceken)
{
    var a = ceken.getPosition(), b = cekilen.getPosition();
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    var yatay = Math.sqrt(dx * dx + dz * dz);

    if (yatay <= 1.8 && Math.abs(dy) <= 0.95)
    {
        cekilen.setMotion(0, 0, 0);
        return false;                       // vardı, döngüyü bitir
    }

    // uzaktayken hızlı, yaklaşınca yavaş
    var hiz = Math.min(0.95, Math.max(0.25, (yatay - 1.2) * 0.2));
    var vy = Math.max(-0.35, Math.min(0.72, dy * 0.26 + 0.08));

    if (cekilen.isOnGround()) vy = Math.max(0.15, vy);    // yerden kaldır, sürtünme yutmasın

    cekilen.setMotion(dx / yatay * hiz, vy, dz / yatay * hiz);
    cekilen.setFallDistance(0);

    return true;
}
```
