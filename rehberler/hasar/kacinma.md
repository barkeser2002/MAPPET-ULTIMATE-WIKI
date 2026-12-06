# Rehber: Kaçınma: vurulunca yana sıçrama

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kacinma-2.md)

Kaçınma gücü vurulmayı fark eder, hasarı siler ve oyuncuyu yana atar. Vurulmayı algılamanın iki yolu var.

Tetikleyiciyle (önerilen): `entity_damaged` tetikleyicisinde hasarı iptal et ve oyuncuyu taşı.

```javascript
var MESAFE = 3.0, BEKLEME_MS = 300;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("kacinma_acik") !== 1) return;
    if (!c.getValue("attacker")) return;                          // düşme, ateş: kaçınılmaz
    if (Date.now() - st.getNumber("kacinma_son") < BEKLEME_MS) return;

    st.setNumber("kacinma_son", Date.now());
    c.cancel();
    yanaAt(p);
}

function yanaAt(p)
{
    var pos = p.getPosition();
    var yaw = p.getRotations().z * Math.PI / 180;
    var yon = Math.random() < 0.5 ? -1 : 1;

    // bakış yönüne dik: sağ ya da sol
    var x = pos.x + Math.cos(yaw) * MESAFE * yon;
    var z = pos.z + Math.sin(yaw) * MESAFE * yon;
    var world = p.getWorld();

    if (!world.getBlock(Math.floor(x), Math.floor(pos.y), Math.floor(z)).isAir()) return;
    if (!world.getBlock(Math.floor(x), Math.floor(pos.y) + 1, Math.floor(z)).isAir()) return;

    p.setPosition(x, pos.y, z);
}
```

Döngüyle (`denemeke.js`): tetikleyici kullanmadan, her tick oyuncunun canına ve vurulma sayacına bakar. Can düştüyse ya da sayaç sıfırdan büyükse vurulmuştur; script canı doldurur, sayacı sıfırlar ve oyuncuyu yana ışınlar.

```javascript
function vurulduMu(p, oncekiCan)
{
    var sayac = 0;

    try { sayac = p.getMinecraftEntity().field_70737_aN; } catch (e) {}     // vurulma sayacı

    return p.getHp() < oncekiCan || sayac > 0;
}
```
