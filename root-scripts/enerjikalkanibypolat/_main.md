# enerjikalkanibypolat.js — _main() (satır 60)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function _main(c) {
    var player = c.getSubject();
    var id = kimlik(player);
    var st = c.getServer().getStates();
    var t = simdi();

    var aktif = st.getNumber("kalkan_aktif_" + id) == 1;
    var canli = aktif && (t - st.getNumber("kalkan_son_" + id)) < 3000;

    if (canli) {
        kapat(c, player, id, st);
        return;
    }

    if (t - st.getNumber("kalkan_kapat_" + id) < 1500) {
        player.send("§7[kalkan] Kapanıyor, 1 saniye sonra tekrar dene.");
        return;
    }
    ac(c, player, id, st);
}
```
