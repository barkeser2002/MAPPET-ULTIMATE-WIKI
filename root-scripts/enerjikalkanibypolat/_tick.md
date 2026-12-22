# enerjikalkanibypolat.js — _tick() (satır 203)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_tick-2.md)

```javascript
function _tick(c, player, ilk) {
    var id = kimlik(player);
    var st = c.getServer().getStates();
    if (st.getNumber("kalkan_aktif_" + id) != 1) return;   // kapatıldı -> döngü biter

    var sayac = st.getNumber("kalkan_say_" + id) + 1;
    st.setNumber("kalkan_say_" + id, sayac);
    if (!ilk && sayac == 2) player.send("§a[kalkan] zamanlanmış tick ÇALIŞIYOR, döngü aktif.");
    st.setNumber("kalkan_son_" + id, simdi());

    var pos = player.getPosition();
    var cx = Math.floor(pos.x), cy = Math.floor(pos.y), cz = Math.floor(pos.z);
    var tag = etiket(id);

    // --- Etiket (ölüp doğunca kaybolmasın) ve hasar bağışıklığı ---
    if (sayac % 20 == 1) cmd(c, "tag " + id + " add " + tag);
    if (sayac % 5 == 1) {
        // Direnç 100 = %100 hasar engeli (void ve /kill hariç)
        cmd(c, "effect " + id + " minecraft:resistance 2 100 true");
        cmd(c, "effect " + id + " minecraft:fire_resistance 2 0 true");
    }
    if (sayac % 80 == 1) sesCal(c, pos, "minecraft:block.beacon.ambient", 1.6, 0.5);

    // --- Giriş engeli: kalkan alanındaki herkesi dışarı it ---
    var y0 = cy - ALT;
    var dy = ALT + UST;
    var taban = "type=!item,type=!xp_orb,type=!painting,type=!item_frame,type=!armor_stand,tag=!" + tag;
```
