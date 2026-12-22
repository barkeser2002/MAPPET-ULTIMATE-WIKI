# soldierboy.js — yikimIsle() (satır 1221)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function yikimIsle(c, rec)
{
    var n = 0;

    while (rec.yq.length > 0 && n < AYAR.yikimKomutSayisi)
    {
        var e = rec.yq.shift();

        try { c.executeCommand("/fill " + e[0] + " " + e[1] + " " + e[2] + " " + e[3] + " " + e[4] + " " + e[2] + " air"); } catch (err) { }

        n++;
    }
}
```
