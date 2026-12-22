# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 17/17 · [önceki](_ust-seviye-16.md)

```javascript
        for (i = 0; i < list.length; i++)
        {
            for (var k = 0; k < list[i].mb.length; k++) setFacOf(c, list[i].mb[k], 0);
            ddel(c, "ev.f." + list[i].id);
        }
        ddel(c, "ev.f.idx"); ddel(c, "ev.map"); ddel(c, "ev.rel"); ddel(c, "ev.prop"); ddel(c, "ev.war"); ddel(c, "ev.hist");
        nav.d = {};
        hist(c, "y\u00f6netim", "Evren s\u0131f\u0131rland\u0131 (" + name + ").");
        toast(nav, "Evren s\u0131f\u0131rland\u0131.", TH.orange);
    }
    return true;
};
// ---------------------------------------------------------------------
//  GENEL YÖNLENDİRİCİLER
// ---------------------------------------------------------------------
ROUTES.tab = function (c, p, parts, ctx, nav)
{
    go(nav, parts[1]);
    return true;
};
ROUTES.pg = function (c, p, parts, ctx, nav)
{
    nav.page = Number(parts[1]);
    return true;
};
ROUTES.sel = function (c, p, parts, ctx, nav)
{
    nav.d[parts[1]] = parts[2];
    return true;
};
// ---------------------------------------------------------------------
//  GİRİŞ NOKTALARI
// ---------------------------------------------------------------------
```
