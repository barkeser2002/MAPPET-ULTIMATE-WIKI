# Rehber: Yön hesapları: yaw, pitch ve vektörler

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yon-hesaplama-2.md)

Minecraft'ta yaw yatay açıdır (0 güney, yani +Z; 90 batı), pitch dikey açıdır (eksi yukarı, artı aşağı). Bütün yön hesapları şu dört formüle dayanır.

Açıdan yön vektörüne:

```javascript
function yonVektoru(yawDerece, pitchDerece)
{
    var yaw = yawDerece * Math.PI / 180;
    var pitch = pitchDerece * Math.PI / 180;

    return {
        x: -Math.sin(yaw) * Math.cos(pitch),
        y: -Math.sin(pitch),
        z: Math.cos(yaw) * Math.cos(pitch)
    };
}
```

İki nokta arasından açıya (bir noktadan diğerine bakmak için):

```javascript
function bakisAcisi(from, to)
{
    var dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
    var yatay = Math.sqrt(dx * dx + dz * dz);

    return {
        yaw: Math.atan2(-dx, dz) * 180 / Math.PI,
        pitch: -Math.atan2(dy, yatay) * 180 / Math.PI
    };
}
```

Yatay düzlemde ileri, arka ve yan:

```javascript
var yaw = Number(hedef.getRotations().y) * Math.PI / 180;
var ileriX = -Math.sin(yaw), ileriZ = Math.cos(yaw);

// hedefin 1.5 blok arkası
var arkaX = hp.x - ileriX * 1.5, arkaZ = hp.z - ileriZ * 1.5;

// sağ (yaw'a dik); sol için ikisinin de işaretini çevir
var sagX = -Math.cos(yaw), sagZ = -Math.sin(yaw);
```

`arkayatp.js` arkaya ışınlanmayı, `denemeke.js` yana kaçmayı bu vektörlerle yapar.

Yönü kelimeyle söyleme (`SuperDuyma.js`):

```javascript
var YONLER = ["kuzey", "kuzeydoğu", "doğu", "güneydoğu",
              "güney", "güneybatı", "batı", "kuzeybatı"];

function yonAdi(dx, dz)
{
    var ang = Math.atan2(dx, -dz) * 180 / Math.PI;   // kuzeyden saat yönünde

    if (ang < 0) ang += 360;

    return YONLER[Math.round(ang / 45) % 8];
}
```

Burada `dx` ve `dz` dinleyenden konuşana giden farktır; -Z kuzey, +X doğudur.
