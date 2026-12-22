# soldierboy.js — patlamaBaslat() (satır 563)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](patlamaBaslat-2.md)

```javascript
function patlamaBaslat(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (kuyrukOku(p).length > 0) { mesaj(p, "Zaten bir patlama s\u00fcr\u00fcyor."); return false; }

    var bek = num(st, "sb_cd", 0) - simdi();

    if (bek > 0) { mesaj(p, "Reakt\u00f6r so\u011fuyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var r = radOku(st);

    if (r < AYAR.minPatlama) { mesaj(p, "Yetersiz radyasyon: %" + Math.floor(r) + " (en az %" + AYAR.minPatlama + ")"); return false; }

    var ayar = ayarOku(st);
    var w = p.getWorld();
    var pos = p.getPosition();
    var q = r / 100;
    var R = Math.max(8, Math.round(AYAR.yaricap[ayar.guc] * (0.45 + 0.55 * q)));

    st.setNumber("sb_sarj", 0);
    radYaz(st, 0);
    st.setNumber("sb_cd", simdi() + AYAR.bekleMs);
    istat(st, "sb_st_pat", 1);

    efektVer(p, "resistance", 160, 4);
    efektVer(p, "slowness", 60, 5);

    var gy = zemin(w, pos.x, pos.y + 0.5, pos.z);
    var dim = 0;

    try { dim = Number(w.getDimensionId()); } catch (e1) { }

    var rec = {
        t: "pl", x: pos.x, y: pos.y, z: pos.z, gy: gy, dim: dim, tt0: Number(w.getTotalTime()), q: q, lvl: ayar.guc, R: R,
        T: 20 + Math.round(R * 0.5), hit: {}, prev: 0, asama: 0, f: 0, sess: 0, seed: Math.floor(Math.random() * 9999),
        cv: ayar.cv, yikim: ayar.yikim, radz: ayar.radz, lethal: ayar.lethal, notify: ayar.notify, fx: ayar.fx, yq: [], sb: 0, cvn: 0
    };

    kuyrugaEkle(p, rec);

    var ps = oyuncular(c);
```
