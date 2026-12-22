# athenaarena.js — rollDice() (satır 701)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](rollDice.md)

```javascript
        for (var i = 0; i < ents.size(); i++)
        {
            var e = ents.get(i);

            if (!e.isPlayer() || sent[String(e.getName())]) continue;

            var tp = c.getServer().getPlayer(String(e.getName()));

            if (tp)
            {
                tp.send(line);
                sent[String(e.getName())] = true;
            }
        }
    }

    var log = jget(st, NS + "dl", []);

    log.unshift({t: nowMs(), n: String(p.getName()), cn: f.cn, a: attr, r: roll, m: mod, x: extra, tot: total, dc: dc, k: code, note: clip(note, 60), rd: radius, seen: Object.keys(sent).length});

    if (log.length > CFG.diceLogMax) log = log.slice(0, CFG.diceLogMax);

    jset(st, NS + "dl", log);

    return {roll: roll, mod: mod, extra: extra, total: total, code: code, dc: dc, text: names[code] || ""};
}
```
