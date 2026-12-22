# SystemPurge.js — main() (satır 97)

[← SystemPurge.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("sp_aktif") === 1)
    {
        p.send("System Purge zaten calisiyor.");
        return;
    }

    d.setNumber("sp_aktif", 1);

    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    var xs = Math.floor(cx), ys = Math.floor(cy), zs = Math.floor(cz);
    var hedef = "@e[x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    p.send("System Purge: veri temizleniyor...");
    ses(w, "block.beacon.activate", cx, cy, cz, 6, 0.5);

    function sarj(ctx)
    {
        n++;

        for (var i = 0; i < 12; i++)
        {
            var a = Math.random() * Math.PI * 2, r = YARICAP * (1 - n / 25);

            parc(w, "endRod", cx + Math.cos(a) * r, cy + Math.random() * 3, cz + Math.sin(a) * r, 1, 0, 0.1, 0, 0.02);
            parc(w, "reddust", cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 2, 0.2, 0.2, 0.2, 0);
        }

        if (n < 25) { ctx.scheduleScript(1, sarj); }
        else { temizle(ctx); }
    }

    function temizle(ctx)
    {
        ses(w, "entity.lightning.thunder", cx, cy, cz, 8, 1.4);
        ses(w, "entity.generic.explode", cx, cy, cz, 8, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

        komut(p, "effect " + hedef + " clear");
        komut(p, "kill @e[type=area_effect_cloud,x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + "]");

        for (var k = 1; k <= 8; k++)
        {
            for (var j = 0; j < 24; j++)
            {
                var a = j * Math.PI / 12;
```
