# amasyalikoordinat.js — locate() (satır 424)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](locate-2.md)

```javascript
function locate(c, p, st) {
    var name = str(st, K_SEL);

    if (name === "") {
        setResult(st, "§cÖnce listeden bir oyuncu seç.");
        return;
    }

    var now = simdi();
    var cd = num(st, K_CD, 0);

    if (CFG.COOLDOWN_MS > 0 && now < cd) {
        setResult(st, "§eBiraz bekle: " + Math.ceil((cd - now) / 1000) + " sn");
        return;
    }

    if (isExempt(name)) {
        setResult(st, "§cBu oyuncu sorgulanamaz.");
        st.setString(K_SEL, "");
        return;
    }

    var server = c.getServer();

    if (!server.isOnline(name)) {
        setResult(st, "§c" + name + " çevrimdışı.");
        st.setString(K_SEL, "");
        return;
    }

    var t = server.getPlayer(name);

    if (t === null || t === undefined) {
        setResult(st, "§c" + name + " bulunamadı.");
        st.setString(K_SEL, "");
        return;
    }

    var tp = t.getPosition();
    var mp = p.getPosition();
    var x = Math.floor(tp.x);
    var y = Math.floor(tp.y);
    var z = Math.floor(tp.z);
    var tDim = Number(t.getDimension());
    var mDim = Number(p.getDimension());
    var dimText = dimName(tDim);
    var distText;

    if (tDim === mDim) {
        var dx = tp.x - mp.x;
        var dy = tp.y - mp.y;
        var dz = tp.z - mp.z;
        var dist = Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz));

        distText = "§a" + dist + " blok §7(" + compass(dx, dz) + ")";
    } else {
        distText = "§eFarklı boyutta";
    }
```
