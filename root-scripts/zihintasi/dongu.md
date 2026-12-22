# zihintasi.js — dongu() (satır 779)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongu-2.md)

```javascript
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var l = tutOku(p);
    var kalkan = kalkanVar(st);

    if (l.length === 0 && !kalkan)
    {
        st.setNumber("zt_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "zt_lt", now)) / 1000, 0, 1);
    var gider = 0;
    var tut = [];

    st.setNumber("zt_hb", now);
    st.setNumber("zt_lt", now);

    for (var i = 0; i < l.length; i++)
    {
        var rec = l[i];
        var h = null;

        try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

        var hp = 1;

        try { if (h !== null && h !== undefined) hp = Number(h.getHp()); } catch (e2) { }

        if (h === null || h === undefined || hp <= 0 || now >= rec.bit)
        {
            if (now >= rec.bit && h !== null && h !== undefined) mesaj(p, rec.n + " zihin etkisinden \u00e7\u0131kt\u0131.");

            hedefSerbest(c, p, rec, now >= rec.bit);

            continue;
        }

        gider += rec.m === "tasi" ? 2 : (rec.m === "yanil" ? 1 : 3);

        if (rec.m === "kukla" || rec.m === "takip") kontrolAdim(c, p, h, w, rec, ayar, tt);
        else if (rec.m === "tasi") tasiAdim(p, h, w, rec, ayar, tt);
        else yanilAdim(p, h, w, rec, ayar, tt);

        tut.push(rec);
    }

    tutYaz(p, tut);

    if (kalkan)
    {
        gider += 1.5;
        kalkanGorseli(w, p, tt);
    }
```
