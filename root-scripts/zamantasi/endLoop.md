# zamantasi.js — endLoop() (satır 1213)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function endLoop(job)
{
    var e = job.player ? PL[job.name] : job.e;

    if (e !== undefined && e !== null && job.player) title(e, "DÖNGÜ SONA ERDİ", "Zaman yeniden akıyor.", "green");
}
```
