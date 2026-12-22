# evren.js — handler() (satır 2502)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// Arayüz olayları (tıklama, tuş, yazı kutusu) buraya gelir.
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var id = String(ctx.getLast());
    var hk = String(ctx.getHotkey());

    if (hk !== "" && hk !== "null" && hk !== "undefined") id = hk;

    if (id === "" || id === "null" || id === "undefined") return;

    var nav = getNav(p);
    var data = ctx.getData();

    // yazı kutularındaki güncel değerleri taslağa al
    for (var i = 0; i < nav.fields.length; i++)
    {
        try { nav.d[nav.fields[i]] = String(data.getString(nav.fields[i])); }
        catch (e) { }
    }

    // harita üstü etkileşimler: ekran yenilenmeden katmanlar güncellenir
    if (nav.scr === "map" && /^(tile|k|f|a):/.test(id))
    {
        try { mapInteract(c, p, ctx, nav, id); }
        catch (err0)
        {
            logError("map " + id, err0);
            toast(nav, "Bir hata olu\u015ftu: " + trunc(String(err0), 40), TH.red);
        }

        saveNav(p, nav);

        return;
    }

    var parts = id.split(":");
    var route = ROUTES[parts[0]];

    // yazı kutusu değişimi: sadece taslağı kaydet
    if (!route)
    {
        saveNav(p, nav);

        return;
    }

    var again = true;

    try { again = route(c, p, parts, ctx, nav); }
    catch (err)
    {
        logError("route " + id, err);
        toast(nav, "Bir hata olu\u015ftu: " + trunc(String(err), 40), TH.red);
    }

    if (again === false) saveNav(p, nav);
    else
    {
        try { show(c, p, nav); }
        catch (err2) { logError("show " + nav.scr, err2); }
    }
}
```
