# simbiyotkubbe.js — kubbeGiris() (satır 1247)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu giri\u015fi: kubbe a\u00e7\u0131ksa d\u00f6ng\u00fcy\u00fc canland\u0131r ve oyuncuya durumu bildir
function kubbeGiris(c)
{
    try
    {
        var p = c.getSubject();
        var st = ST(c);

        if (!aktifMi(st)) return;

        loopBaslat(c);

        if (p !== null && p !== undefined && p.isPlayer())
        {
            p.sendTitleDurations(10, 70, 25);
            p.sendTitle(SS + "5" + SS + "l\u2620 S\u0130MB\u0130YOT KUBBE");
            p.sendSubtitle(SS + "7Evren karanl\u0131\u011fa ve so\u011fu\u011fa g\u00f6m\u00fcld\u00fc");
        }
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
