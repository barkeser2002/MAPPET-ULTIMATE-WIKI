# KaranlikKollar.js — kare() (satır 840)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kare-2.md)

```javascript
function kare(c, p, tick, durum)
{
    var world = p.getWorld();
    var pos = p.getPosition();

    // 1) Vurdum mu? Canı düşen ve baktığım varlık -> sıradaki kol vurur (tek vuruş = tek fırlatma)
    var hedef = vurusAlgila(p, world, pos, durum, tick);

    if (hedef !== null)
    {
        var look = p.getLook();
        var ll = Math.sqrt(look.x * look.x + look.z * look.z);
        var id = String(hedef.getUniqueId());
        var hp = hedef.getHp();

        durum.son[id] = tick;
        durum.vurus.push({
            s: durum.sag ? 1 : -1,               // 1. vuruş sağ, 2. sol, 3. sağ ...
            uuid: id,
            yas: 0,
            dx: ll > 0.01 ? look.x / ll : 0,     // savurma yönü: bakış yönü (yatay)
            dz: ll > 0.01 ? look.z / ll : 1,
            hx: hedef.getPosition().x,
            hy: hedef.getPosition().y + 1.0,
            hz: hedef.getPosition().z,
            canli: hp > 0,
            basladi: false
        });

        durum.sag = !durum.sag;

        if (DEBUG) p.send("§8[kol] vurdun -> " + (durum.sag ? "sol" : "sağ") + " kol vuruyor");
    }

    // 2) Aktif vuruşların kol animasyonunu ilerlet; çarpma anında savurmayı başlat
    var vurusYuzu = { "1": null, "-1": null };
    var kalanVurus = [];

    for (var v = 0; v < durum.vurus.length; v++)
    {
        var w = durum.vurus[v];

        // Hedef hâlâ varsa kolun ucu onu takip eder
        try
        {
            if (c.getServer().entityExists(w.uuid))
            {
                var he = c.getServer().getEntity(w.uuid);

                if (he)
                {
                    var hp2 = he.getPosition();
```
