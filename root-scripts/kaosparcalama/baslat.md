# kaosparcalama.js — baslat() (satır 429)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](baslat-2.md)

```javascript
// true = ba\u015flad\u0131 ya da h\u0131zland\u0131r\u0131ld\u0131
function baslat(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var l = kayitOku(p);
    var now = simdi();
    var i;

    // kopma s\u0131ras\u0131nda tekrar kullan\u0131m: h\u0131zland\u0131r
    for (i = 0; i < l.length; i++)
    {
        if (l[i].rf0 === 0 && now - l[i].t0 < (AYAR.kavramaSn + l[i].dur) * 1000)
        {
            l[i].t0 = now - (AYAR.kavramaSn + l[i].dur) * 1000;
            kayitYaz(p, l);
            mesaj(p, "Kaos h\u0131zland\u0131! Par\u00e7alar yere f\u0131rlat\u0131l\u0131yor...");

            return true;
        }
    }

    if (now < num(st, "zk_cd", 0)) { mesaj(p, "Kaos enerjisi toparlan\u0131yor: " + Math.ceil((num(st, "zk_cd", 0) - now) / 1000) + " sn"); return false; }
    if (l.length >= AYAR.maxEs) { mesaj(p, "En fazla " + AYAR.maxEs + " ki\u015fi ayn\u0131 anda par\u00e7alanabilir."); return false; }

    var ayar = ayarOku(st);
    var hd = hedefAl(p, AYAR.menzil);

    if (hd.err !== "") { mesaj(p, hd.err); return false; }

    var h = hd.h;
    var w = h.getWorld();
    var pos = h.getPosition();
    var yaw = 0;

    try { yaw = Number(h.getRotations().y); } catch (err) { }
```
