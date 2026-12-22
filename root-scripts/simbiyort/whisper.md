# simbiyort.js — whisper() (satır 420)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function whisper(c, s, text)
{
    var b = bonds[s.getName()];

    if (!b) return "[cÖnce bir konağa bağlan.";
    if (text === null || text === undefined || text === "") return "[cBir şeyler yaz.";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    var msg = clean(text);

    c.executeCommand('tellraw ' + b.host + ' [{"text":"Simbiyot » ","color":"dark_purple","bold":true},'
        + '{"text":"' + msg + '","color":"light_purple","italic":true}]');
    sndSelf(host, "entity.elder_guardian.ambient", 0.4, 0.5);
    cfx(host, 0, 1.8, 0, C_EYE);

    return "[5Fısıldadın.";
}
```
