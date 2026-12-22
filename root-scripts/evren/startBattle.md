# evren.js — startBattle() (satır 751)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function startBattle(c, f, target, pct)
{
    var map = mapState(c), D = map[target];

    if (!D || D.o === f.id) return res(false, "Ge\u00e7erli bir hedef de\u011fil.");
    if (getRel(c, f.id, D.o) !== "war") return res(false, "Bu birlikle sava\u015fta de\u011filsin.");

    var src = bestSource(map, f, target);

    if (src < 0) return res(false, "Hedefe biti\u015fik b\u00f6lgen yok.");

    var avail = map[src].tr - 1;
    var send = Math.floor(avail * pct / 100);

    if (send < CFG.ATTACK_MIN) return res(false, "En az " + CFG.ATTACK_MIN + " asker g\u00f6nderilmeli (kaynak: " + MD().tiles[src].n + ", " + map[src].tr + " asker).");

    var wars = dget(c, "ev.war", []);

    for (var i = 0; i < wars.length; i++)
    {
        if (wars[i].st === "bekliyor" && wars[i].to === target) return res(false, "Bu b\u00f6lge zaten sald\u0131r\u0131 alt\u0131nda.");
    }

    map[src].tr -= send;
    mapPut(c, map);

    var df = facGet(c, D.o);
    var b = { id: nextId(c, "war"), from: src, to: target, af: f.id, df: D.o, tr: send, ts: now(), st: "bekliyor", win: "", res: "" };

    wars.push(b);

    if (wars.length > 60) wars = wars.slice(wars.length - 60);

    dset(c, "ev.war", wars);
    hist(c, "sald\u0131r\u0131", f.n + ", " + MD().tiles[target].n + " b\u00f6lgesine " + send + " askerle sald\u0131rd\u0131.");
    tellFaction(c, df, SS + "c" + f.n + " " + MD().tiles[target].n + " b\u00f6lgene " + send + " askerle sald\u0131r\u0131yor! RP sava\u015f\u0131n\u0131 ba\u015flat\u0131n.");

    return res(true, "Sald\u0131r\u0131 ba\u015flad\u0131: " + send + " asker yola \u00e7\u0131kt\u0131.");
}
```
