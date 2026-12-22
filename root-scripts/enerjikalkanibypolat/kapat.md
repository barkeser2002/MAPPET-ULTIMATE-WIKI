# enerjikalkanibypolat.js — kapat() (satır 170)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------- KAPAT ----------------------
function kapat(c, player, id, st) {
    st.setNumber("kalkan_aktif_" + id, 0);
    st.setNumber("kalkan_kapat_" + id, simdi());

    cmd(c, "tag " + id + " remove " + etiket(id));
    cmd(c, "effect " + id + " minecraft:resistance 0");

    var pos = player.getPosition();
    var sel = menzilSecici(pos);
    var satirlar = [
        jt([["[", "dark_gray"], ["░▒▓", "gray"], ["] ", "dark_gray"],
            ["ENERJİ KALKANI", "gray", true], [" // ", "dark_gray"], ["DEVRE DIŞI", "dark_gray", true]]),
        jt([["> ", "dark_gray"], [ISIM, "green", true], [", ", "gray"],
            ["Enerji Kalkanını ", "gray"], ["Devre Dışı Bıraktı", "dark_gray"], [".", "gray"]])
    ];
    for (var k = 0; k < satirlar.length; k++) cmd(c, "tellraw " + sel + " " + satirlar[k]);
    sesCal(c, pos, "minecraft:block.beacon.deactivate", 1.4, 1);
}
```
