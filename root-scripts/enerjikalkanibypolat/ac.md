# enerjikalkanibypolat.js — ac() (satır 97)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ac-2.md)

```javascript
function ac(c, player, id, st) {
    player.send("§b[kalkan v4] açılıyor...");

    // Komut testi: parçacık komutunu doğrudan çalıştırıp dönüş değerini göster
    try {
        var p0 = player.getPosition();
        var r1 = c.executeCommand("particle happyVillager " + p0.x.toFixed(1) + " " + (p0.y + 1).toFixed(1) + " " +
                                  p0.z.toFixed(1) + " 1 1 1 0 60");
        var r2 = c.executeCommand("particle reddust " + p0.x.toFixed(1) + " " + (p0.y + 2).toFixed(1) + " " +
                                  p0.z.toFixed(1) + " 0.001 1 0.001 1 0");
        player.send("§b[test] particle dönüş: " + r1 + " / " + r2);
    } catch (e) { player.send("§c[test] komut hatası: " + e); }
    var ad = scriptAdiBul(c);
    st.setString("kalkan_script_" + id, ad);
    st.setNumber("kalkan_aktif_" + id, 1);
    st.setNumber("kalkan_son_" + id, simdi());
    st.setNumber("kalkan_say_" + id, 0);

    if (!planla(c, ad)) {
        st.setNumber("kalkan_aktif_" + id, 0);
        player.send("§c[kalkan] Zamanlama hatası: script adı bulunamadı veya scheduleScript yok.");
        player.send("§7Scriptin üstündeki §fSCRIPT_ADI§7 değişkenine Mappet'teki script adını yaz (örn. \"kalkan\").");
        var liste = [];
        try {
            var ms = c.getClass().getMethods();
            for (var i = 0; i < ms.length; i++) {
                var n = "" + ms[i].getName();
                if (/schedule|delay|script|tick/i.test(n) && liste.indexOf(n) < 0) liste.push(n);
            }
        } catch (e) {}
        player.send("§e[debug] c metotlari: " + liste.join(", "));
        return;
    }
```
