# zamantasi.js — panel() (satır 1869)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](panel-2.md)

```javascript
function panel(c)
{
    var s = c.getSubject();
    var st = getS(s.getName());
    var ctx = s.getUIContext();

    if (ctx.isClosed()) { st.uiOpen = false; return; }

    refreshPlayers(c);
    ensureLoop(c);

    st.owner = s.getName();

    var hot = String(ctx.getHotkey());
    var id = hot !== "" ? hot : String(ctx.getLast());
    var data = ctx.getData();
    var msg = "";
    var tabHit = "";

    for (var t = 0; t < TABS.length; t++) if (id === "tab_" + TABS[t].id || id === "hk_" + TABS[t].id) tabHit = TABS[t].id;

    if (tabHit !== "" || id === "refresh")
    {
        if (tabHit !== "") st.page = tabHit;

        openPage(c, s, st);
        return;
    }
```
