# amasyalimentalhistory.js — mhChat() (satır 520)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhChat(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var msg = temiz(c.getValue("message"), 110);

        direncDene(c, p, msg);

        if (!AYAR.sohbetKaydi || Number(SS(c).getNumber("mh_sohbet_kapali")) === 1) return;

        if (msg.length < AYAR.sohbetMin || msg.charAt(0) === "/") return;

        olayEkle(c, String(p.getName()), "sohbet", "\"" + msg + "\"", null);
    }
    catch (err) {}
}
```
