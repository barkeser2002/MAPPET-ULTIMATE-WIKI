# soldierboy.js — sbGiris() (satır 1258)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sbGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var ad = lc(p.getName());
        var st = ST(c);

        p.getStates().setNumber("sb_hb", 0);

        if (num(st, "cv.geri." + ad, 0) === 1)
        {
            st.reset("cv.geri." + ad);
            cvUygula(c, p);
        }
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
