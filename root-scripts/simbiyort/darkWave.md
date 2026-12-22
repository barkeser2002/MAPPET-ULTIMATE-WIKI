# simbiyort.js — darkWave() (satır 367)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function darkWave(c, s)
{
    var b = bonds[s.getName()];
    var err = ready(b);

    if (err !== "") return err;
    if (b.cdWave > 0) return "[cDalga hazır değil: " + secs(b.cdWave) + " sn";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    b.cdWave = CD_WAVE;

    snd(host, "entity.generic.explode", 0.5, 0.5, 28);
    burst(host, 2.4, 40);

    // yer halkası
    for (var i = 0; i < 24; i++)
    {
        var a = i / 24 * 6.2832;
        fx(host, "largesmoke", Math.cos(a), 0.1, Math.sin(a), Math.cos(a), 0.0, Math.sin(a), 0.5, 0);
    }

    var hp = host.getPosition();
    var list = toArr(c.getServer().getEntities("@a"));
    var hit = 0;

    for (var j = 0; j < list.length; j++)
    {
        var t = list[j];
        var n = t.getName();

        if (n === b.host || n === s.getName()) continue;
        if (t.getDimension() !== host.getDimension()) continue;

        var tp = t.getPosition();
        var dx = tp.x - hp.x, dz = tp.z - hp.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > WAVE_RANGE) continue;
        if (d < 0.1) { dx = 1; dz = 0; d = 1; }

        t.addMotion(dx / d * 1.1, 0.45, dz / d * 1.1);
        c.executeCommand("effect " + n + " slowness 2 1 true");
        c.executeCommand("effect " + n + " nausea 4 0 true");
        t.executeCommand('title @s actionbar {"text":"Karanlık bir güç seni itti!","color":"dark_purple","bold":true}');
        hit++;
    }

    return "[5Karanlık Dalga! (" + hit + " kişi etkilendi)";
}
```
