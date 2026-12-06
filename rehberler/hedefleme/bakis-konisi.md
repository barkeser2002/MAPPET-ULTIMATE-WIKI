# Rehber: Bakış konisi: açıyla hedef seçme

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bakis-konisi-2.md)

`rayTrace` tam isabet ister. Daha affedici yol: yakındaki varlıkları tara, her biri için bakış yönüyle arasındaki açıyı hesapla, eşiğin altındaki en küçük açılıyı seç.

```javascript
var MENZIL = 30, ACI_ESIGI = 15;   // derece

function hedefBul(c, oyuncu)
{
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();           // x: pitch, z: kafa yaw
    var gozY = pos.y + 1.62;
    var yaw = rot.z * Math.PI / 180;
    var pitch = rot.x * Math.PI / 180;

    var dirX = -Math.sin(yaw) * Math.cos(pitch);
    var dirY = -Math.sin(pitch);
    var dirZ = Math.cos(yaw) * Math.cos(pitch);

    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, MENZIL + 1);
    var enIyi = null, enIyiAci = ACI_ESIGI;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e || e.isSame(oyuncu) || !e.isPlayer()) continue;

        var p = e.getPosition();
        var x = p.x - pos.x, y = (p.y + 1.0) - gozY, z = p.z - pos.z;
        var m = Math.sqrt(x * x + y * y + z * z);

        if (m > MENZIL || m < 0.01) continue;

        var dot = dirX * (x / m) + dirY * (y / m) + dirZ * (z / m);
        var aci = Math.acos(Math.max(-1, Math.min(1, dot))) * 180 / Math.PI;

        if (aci < enIyiAci) { enIyiAci = aci; enIyi = e; }
    }

    return enIyi;
}
```

Nasıl çalışır:

- `dir` bakış yönünün birim vektörüdür. `p.getLook()` aynı vektörü hazır verir; elle hesap, kafa yönünü (`rot.z`) açıkça kullanmak içindir.
- Hedefe giden vektör uzunluğuna bölünüp birim yapılır. İki birim vektörün iç çarpımı aralarındaki açının kosinüsüdür.
- `Math.max(-1, Math.min(1, dot))` yuvarlama hatasıyla 1'i aşan değerde `acos` fonksiyonunun `NaN` vermesini önler.
