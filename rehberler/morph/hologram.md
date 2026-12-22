# Rehber: Hologram: dünyada geçici morph gösterme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hologram-2.md)

`world.displayMorph` bir noktada varlık oluşturmadan morph çizer. Morph belirtilen tick kadar görünür, sonra kendiliğinden kaybolur.

```javascript
world.displayMorph(morph, 100, x, y, z);                      // 5 saniye
world.displayMorph(morph, 100, x, y, z, yaw, pitch);          // yönüyle
world.displayMorph(morph, 100, x, y, z, yaw, pitch, 64);      // 64 blok içindekilere
world.displayMorph(morph, 100, x, y, z, yaw, pitch, 64, p);   // yalnızca p oyuncusuna
```

Son biçimde oyuncu yerine `null` verilirse menzildeki herkes görür.

Hareketli hologram: morph'u kısa süreli çizip her karede yeniden çiz. `hologram2.js` oyuncuyu izleyici moduna alır (izleyici başkalarına görünmez) ve yerinde kendi morph'unu gösterir:

```javascript
var KARE = 1, MENZIL = 64;

function hologramDongusu(c, ad, morph)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getStates().getNumber("hologram_acik") !== 1) return;

    var pos = p.getPosition();
    var rot = p.getRotations();        // x: pitch, z: kafa yaw

    c.getWorld().displayMorph(morph, KARE + 2, pos.x, pos.y, pos.z, rot.z, rot.x, MENZIL, null);

    c.scheduleScript(KARE - 1, function (ctx)     // içeriden n yazınca n + 1 tick bekler
    {
        hologramDongusu(ctx, ad, morph);
    });
}
```

Süreyi kare aralığından 2 tick uzun tut (`KARE + 2`): bir kare gecikirse görüntü titremez. Her tick çizmek ağırdır; sorun olursa `KARE` değerini 2 yap.

Morph hazırlama: oyuncunun morph'u varsa onun kopyası, yoksa skin'iyle oyuncu modeli.

```javascript
function hazirlaMorph(p)
{
    var m = p.getMorph();

    if (m) return mappet.createMorph(mappet.toNBT(m).stringify());

    return mappet.createMorph('{Skin:"' + p.getName() + '",Name:"blockbuster.player"}');
}
```
