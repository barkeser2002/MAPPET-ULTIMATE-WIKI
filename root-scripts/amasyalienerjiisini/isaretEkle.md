# amasyalienerjiisini.js — isaretEkle() (satır 302)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function isaretEkle(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }

    var ayar = ayarOku(st);
    var mk = isaretOku(st);

    if (mk.length >= AYAR.maxIsaret) { mesaj(p, "En fazla " + AYAR.maxIsaret + " hedef i\u015faretlenebilir. Ate\u015f et ya da temizle."); return false; }

    var h = hedefBak(p, ayar.rng);

    if (!h.ok) { mesaj(p, h.err); return false; }

    mk.push({ x: h.x, y: h.y, z: h.z, e: h.e, n: h.n, k: h.k });
    isaretYaz(st, mk);

    var w = p.getWorld();

    ses(w, "minecraft:block.note.pling", h.x, h.y, h.z, 0.7, 1.6);
    par(w, "endRod", h.x, h.y, h.z, 12, 0.3, 0.3, 0.3, 0.05);
    mesaj(p, "Hedef " + mk.length + "/" + AYAR.maxIsaret + " i\u015faretlendi: " + trunc(h.n, 18));

    loopBaslat(c, p);

    return true;
}
```
