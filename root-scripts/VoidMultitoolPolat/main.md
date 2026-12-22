# VoidMultitoolPolat.js — main() (satır 298)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    // Zaten açıksa scripti tekrar çalıştırmak KAPATMAZ (sadece blok yere konunca kapanır)
    if (states.getNumber(K_AKTIF) === 1)
    {
        return;
    }

    var world = player.getWorld();
    var pos = player.getPosition();

    // Bakış yönünü kaydet (GM3'e geçmeden önce)
    var pitch = player.getPitch();
    var yaw = player.getYaw();
    var yawHead = player.getYawHead();

    var bx = Math.floor(pos.x);
    var bz = Math.floor(pos.z);
    var by = Math.floor(pos.y + 0.01);

    // Kum havada düşmesin diye altı boşsa yere kadar in (en fazla 40 blok)
    var indi = 0;

    while (by > 1 && indi < 40 && world.getBlock(bx, by - 1, bz).isAir())
    {
        by--;
        indi++;
    }

    // Eski oyun modu ve morph'u kaydet
    states.setNumber(K_ESKI_GM, player.getGameMode());
    states.setString("kum_eski_morph", morphMetni(player));
    states.setNumber(K_YANMA, 0);
    states.add(K_YLOOP, 1);

    // Önce koruma + GM3 + morph, sonra blok
    koru(c, player, 10);

    try { c.executeCommand("/effect " + player.getName() + " ebwizardry:paralysis 9999 255 true"); }
    catch (errP) { hataYaz("paralysis", errP); }

    if (BASLANGIC_GM3) gm3(c, player);

    try { player.setMorph(mappet.createMorph(OYUNCU_MORPH_NBT)); }
    catch (errM) { hataYaz("main (morph)", errM); }
```
