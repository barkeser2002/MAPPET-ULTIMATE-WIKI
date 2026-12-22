# GravitonCrush.js — main() (satır 204)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("gc_aktif") === 1)
    {
        p.send("Graviton Crush zaten calisiyor.");
        return;
    }

    var w = c.getWorld();
    var h = hedefBul(w, p);
    var cx = h.x, cz = h.z;
    var gy = zeminBul(w, h.x, h.y, h.z);
    var cy = gy + 1;
    var xs = Math.floor(cx), ys = Math.floor(cy), zs = Math.floor(cz);
    var hedef = "@e[x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    d.setNumber("gc_aktif", 1);
    p.send("Graviton Crush: yercekimi yogunlasiyor...");
    ses(w, "block.beacon.activate", cx, cy, cz, 6, 0.5);
    ses(w, "entity.wither.spawn", cx, cy, cz, 4, 0.5);

    // 1) Sarj: disaridan icine toplanan karanlik halkalar
    function sarj(ctx)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }

        n++;

        var r = YARICAP * (1 - n / SARJ_TICK) + 1;

        halka(w, "largesmoke", cx, cy, cz, r, 20, 0.2);
        halka(w, "portal", cx, cy, cz, r * 0.7, 12, 0.6);
        parc(w, "enchantmenttable", cx, cy + 4, cz, 6, 0.4, 0.2, 0.4, -0.5);

        if (n % 6 === 0) { ses(w, "block.anvil.land", cx, cy, cz, 2, 0.5 + n * 0.02); }

        if (n < SARJ_TICK) { ctx.scheduleScript(1, sarj); }
        else { dalga(ctx, 0); }
    }

    // 2) Yercekimi dalgalari: yere mihlar, yavaslatir, ezer
    function dalga(ctx, i)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }
```
