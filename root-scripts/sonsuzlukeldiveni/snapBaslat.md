# sonsuzlukeldiveni.js — snapBaslat() (satır 384)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](snapBaslat-2.md)

```javascript
function snapBaslat(c, p)
{
    var st = ST(c);
    var ayar = ayarOku(st);

    if (!yetkili(p)) { mesaj(p, "Eldiveni kullanma yetkin yok."); return false; }
    if (suren(c)) { mesaj(p, "Zaten bir \u015faklatma s\u00fcr\u00fcyor."); return false; }

    if (takiliSay(p) < TASLAR.length) { mesaj(p, "Alt\u0131 ta\u015f\u0131n hepsi tak\u0131l\u0131 de\u011fil (" + takiliSay(p) + "/6)."); return false; }

    for (var i = 0; i < TASLAR.length; i++)
    {
        if (!esyaVarMi(p, AYAR.taslarEsya[TASLAR[i].id])) { mesaj(p, TASLAR[i].ad + " e\u015fyas\u0131 envanterinde yok."); return false; }
    }

    var f = CIN[ayar.cin];
    var adayList = adaylar(c, p, ayar);
    var n = yariSay(adayList.length, ayar.sec);

    karistir(adayList);

    var kur = [];
    var dust = 6 * f;

    for (var k = 0; k < n && k < adayList.length; k++)
    {
        var h = adayList[k];
        var pos = h.getPosition();
        var gm = 0;

        try { gm = Number(h.getGameMode()); } catch (e2) { }

        kur.push({ n: String(h.getName()), u: String(h.getUniqueId()), at: rnd(0, dust), st: 0, gm0: gm, x: pos.x, y: pos.y, z: pos.z });
    }

    var w = p.getWorld();
    var dlc = "true";

    try { dlc = String(w.getGameRule("doDaylightCycle")); } catch (e3) { }

    var seq = {
        o: String(p.getName()), t0: simdi(), f: f, mod: ayar.mod, mob: ayar.mob, npc: ayar.npc, sky: ayar.sky, auto: ayar.auto,
        time0: Number(w.getTime()), rain0: w.isRaining() ? 1 : 0, dlc0: dlc,
        kur: kur, mobs: [], kul: [], lit: 0, snapped: 0, mobDone: 0, tf: -1, pro: ayar.pro ? 1 : 0
    };

    dset(c, "ts.seq", seq);

    var ps = ayar.pro ? [p] : oyuncular(c);
```
