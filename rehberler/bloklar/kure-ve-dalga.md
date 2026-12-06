# Rehber: Küre, krater ve yayılan dalga

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kure-ve-dalga-2.md)

Küre içindeki blokları gezmenin kalıbı: kutuyu gez, merkeze uzaklığı yarıçaptan büyük olanı atla.

```javascript
function kure(cx, cy, cz, r, islev)
{
    var r2 = r * r;

    for (var dx = -r; dx <= r; dx++)
    for (var dy = -r; dy <= r; dy++)
    for (var dz = -r; dz <= r; dz++)
    {
        if (dx * dx + dy * dy + dz * dz > r2) continue;

        islev(cx + dx, cy + dy, cz + dz);
    }
}
```

Yarıçap 10'da bu yaklaşık 4 bin, 50'de yarım milyon blok demektir. Büyük yarıçap tek tick'te işlenemez.

Çözüm işi katmanlara bölmektir. `AbyssalGlitchDalga.js` 50 blok yarıçaplı küreyi yukarıdan aşağı, her tick bir yatay katman olarak dönüştürür. Bir katman, o yükseklikteki dairedir:

```javascript
var YARICAP = 50;

function katmanIsle(c)
{
    var st = c.getServer().getStates();

    if (st.getNumber("dalga_acik") !== 1) return;

    var katman = st.getNumber("dalga_katman");          // YARICAP'tan -YARICAP'a iner

    if (katman < -YARICAP) { st.setNumber("dalga_acik", 0); return; }

    var cx = st.getNumber("dalga_x"), cy = st.getNumber("dalga_y"), cz = st.getNumber("dalga_z");
    var r = Math.floor(Math.sqrt(YARICAP * YARICAP - katman * katman));
    var y = cy + katman;
    var world = c.getWorld();

    if (y >= 0 && y <= 255)
    {
        for (var dx = -r; dx <= r; dx++)
        for (var dz = -r; dz <= r; dz++)
        {
            if (dx * dx + dz * dz > r * r) continue;

            if (!world.getBlock(cx + dx, y, cz + dz).isAir()) world.setBlock(BLOK, cx + dx, y, cz + dz);
        }
    }

    st.setNumber("dalga_katman", katman - 1);
    c.scheduleScript("katmanIsle", 1);
}
```

`BLOK` en üstte bir kez üretilir (`mappet.createBlockState(...)`); döngü içinde her blok için yeniden üretme.
