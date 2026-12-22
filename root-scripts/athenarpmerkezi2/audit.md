# athenarpmerkezi2.js — audit() (satır 353)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- denetim gunlugu
function audit(st, actor, text)
{
    var log = readJson(st, "athena.log", []);

    log.unshift({ t: nowMs(), a: String(actor), x: String(text) });

    if (log.length > CFG.logKeep) log.length = CFG.logKeep;

    writeJson(st, "athena.log", log);
}
```
