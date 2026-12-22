# Örnek: Hız birikimi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](hiz-birikimi.md) · [sonraki](hiz-birikimi-3.md)

```javascript
// player_login: güç açıkken çıkıldıysa yürüme hızı yüksek kalmış olabilir
function giris(c)
{
    var p = oyuncu(c);

    if (p && p.getStates().getNumber("hizbirikimi_acik") === 1) normale(p);
}

function normale(p)
{
    p.resetWalkSpeed();
    p.getStates().reset("hizbirikimi_acik");
}

function dongu(c, ad, no, d)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var pos = p.getPosition();
    var dx = pos.x - d.once.x, dz = pos.z - d.once.z;
    var yol = Math.sqrt(dx * dx + dz * dz);             // son turdan beri gidilen yatay yol

    if (p.isSprinting() && yol > 0.4) d.k = Math.min(1, d.k + AYAR.dolma);
    else d.k = Math.max(0, d.k - AYAR.bosalma);

    p.setWalkSpeed(0.1 * (1 + (AYAR.enCok - 1) * d.k));

    if (d.k > 0.15) izBirak(p.getWorld(), d.once, pos, d.k);
    if (d.k >= AYAR.carpma && yol > 0.4) carp(p, d, dx / yol, dz / yol);
    if (d.k > 0) p.sendActionBar("§7Hız " + cubuk(d.k, 20, d.k >= AYAR.carpma ? "§c" : "§b"));

    d.once = pos;

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, d); });
}

function izBirak(w, a, b, k)
{
    var renk = [k, 0.4 * (1 - k) + 0.1, 1 - k];         // maviden kırmızıya

    cizgi(w, renk, { x: a.x, y: a.y + 0.3, z: a.z }, { x: b.x, y: b.y + 0.3, z: b.z }, 0.35);
    cizgi(w, renk, { x: a.x, y: a.y + 1.1, z: a.z }, { x: b.x, y: b.y + 1.1, z: b.z }, 0.35);
}
```
