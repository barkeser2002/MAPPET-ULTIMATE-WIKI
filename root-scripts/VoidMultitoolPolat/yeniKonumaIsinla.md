# VoidMultitoolPolat.js — yeniKonumaIsinla() (satır 249)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Takibi yeni kumun koordinatına taşır ve oyuncuyu oraya, kayıtlı bakış yönüyle ışınlar.
function yeniKonumaIsinla(c, player, x, y, z)
{
    var st = player.getStates();

    st.setNumber(K_X, x);
    st.setNumber(K_Y, y);
    st.setNumber(K_Z, z);
    st.setNumber(K_KIRIK, 0);

    isinlan(c, player, x + 0.5, y + 1, z + 0.5, st.getNumber(K_PITCH), st.getNumber(K_YAW), st.getNumber(K_YAWHEAD));

    // Blok yere konup isinlanma olunca takip OTOMATIK kapanir
    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    // Konulan model blogu (NBT) SIL
    try { player.getWorld().setBlock(mappet.createBlockState("minecraft:air", 0), x, y, z); }
    catch (err) { hataYaz("blok silme", err); }

    // GM0'a gec (spectator'da yanilamayacagi icin) - hasar almamak icin once koruma
    koru(c, player, 10);

    try { player.setGameMode(YERE_KOYUNCA_GM); }
    catch (err2) { hataYaz("eski gm", err2); }

    // Morph'tayken UCMA: GM3'ten cikinca void'e dusmeyelim (cift ziplama ile ucarsin)
    try { player.setFlyingEnabled(true); }
    catch (errF) { hataYaz("ucma ac", errF); }

    // Yere konunca direnc efektini sil
    try { c.executeCommand("/effect " + player.getName() + " minecraft:resistance 0"); }
    catch (err3) { hataYaz("direnc silme", err3); }

    // Yanarsa eski morph'a donmek icin bekle
    st.setNumber(K_YANMA, 1);
    st.add(K_YLOOP, 1);

    var yk = st.getNumber(K_YLOOP);
    var yad = String(player.getName());

    c.scheduleScript(YANMA_TICK, function (c2)
    {
        yanmaBekle(c2, yad, yk);
    });
}
```
