# thanosay.js — cancelMoon() (satır 491)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function cancelMoon(c, pl)
{
    var uid = String(pl.getUniqueId());
    var M = moonGet(uid);

    if (!M) return res(false, "Da\u011f\u0131t\u0131lacak ay yok.");

    if (M.ph === "fly" || M.ph === "boom") return res(false, "Ay zaten f\u0131rlat\u0131ld\u0131.");

    M.ph = "fade";
    M.t = 0;
    moonSet(M);
    mappet.set(NS + "cd." + uid, nowMs() + 4000);

    return res(true, "Ay da\u011f\u0131l\u0131yor.");
}
```
