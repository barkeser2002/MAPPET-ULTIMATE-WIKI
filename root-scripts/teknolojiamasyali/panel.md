# teknolojiamasyali.js — panel() (satır 1659)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](panel-2.md)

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
    var rebuild = false;
    var tabHit = "";

    for (var t = 0; t < TABS.length; t++) if (id === "tab_" + TABS[t].id || id === "hk_" + TABS[t].id) tabHit = TABS[t].id;

    if (tabHit !== "" || id === "refresh")
    {
        if (tabHit !== "") st.page = tabHit;

        openPage(c, s, st);
        return;
    }

    if (id === "side_main" || id === "hk_main") { msg = mainAction(c, s, st); rebuild = st.page === "robot" || st.page === "sistem"; }
    else if (id === "side_sec")
    {
        if (st.page === "tara") msg = doHackCancel(st);
        else if (st.page === "sistem") msg = doAllOff(c, s, st);
        else if (st.page === "robot") { msg = setRobotModeAll(c, s, st, "follow", "Tüm robotlar takipte"); rebuild = true; }
    }
    else if (id === "hk_scan" || id === "t_scan") { msg = doScan(c, s, st); rebuild = true; st.page = "tara"; }
    else if (id === "scr") { st.scr = clamp(data.getInt("scr"), 4, SCAN_MAX); msg = "Tarama yarıçapı: " + st.scr; }
    else if (id === "flist")
    {
        st.selFound = st.flabels.indexOf(String(data.getString("flist")));

        if (st.selFound >= 0) msg = "Seçildi: " + st.flabels[st.selFound];
    }
    else if (id === "nlist")
    {
        st.selNode = st.nlabels.indexOf(String(data.getString("nlist")));
```
