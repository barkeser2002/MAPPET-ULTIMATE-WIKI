# athenarpmerkezi2.js — adminRoles() (satır 1708)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](adminRoles-2.md)

```javascript
function adminRoles(col, v, st)
{
    var ridx = clamp(Math.floor(Number(v.roleidx) || 0), 0, ROLE_KEYS.length - 1);

    col.label("Rol ver: oyuncu ad\u0131n\u0131 yaz, rol\u00fc se\u00e7, Ekle'ye bas").h(10).color(TH.mute);

    var ar = col.row(4);

    ar.getCurrent().h(16);
    ar.textbox(v.rolename).id("rname").h(16).tooltip("Oyuncu ad\u0131 (\u00e7evrimd\u0131\u015f\u0131 olabilir)");
    ar.button(ROLE_INFO[ROLE_KEYS[ridx]].name).id("a.rolecycle").w(104).h(16).background(0x1a2447);
    ar.button("Ekle").id("a.role_add").w(40).h(16).background(0x00a152);

    var m = rolesMap(st);
    var rows = [];
    var n, k;

    for (n in m)
    {
        for (k = 0; k < m[n].length; k++) rows.push({ n: n, r: m[n][k] });
    }

    rows.sort(function (a, b) { return a.n < b.n ? -1 : (a.n > b.n ? 1 : 0); });

    var per = 6;
    var pages = Math.max(1, Math.ceil(rows.length / per));

    v.apage = clamp(v.apage, 0, pages - 1);

    col.label("Atanm\u0131\u015f roller (" + rows.length + ")").h(12).color(TH.gold);

    for (k = 0; k < CFG.owners.length; k++)
    {
        var orow = col.row(5);

        orow.getCurrent().h(16);
        orow.label(safe(CFG.owners[k])).h(16).color(TH.text).labelAnchor(0, 0.5);
        chip(orow, "Sunucu sahibi", TH.gold, 96);
        orow.label("sabit").w(50).h(16).color(TH.dim).labelAnchor(0.5, 0.5);
    }

    if (rows.length === 0) emptyNote(col, "Hen\u00fcz rol atanmam\u0131\u015f.");

    for (k = v.apage * per; k < Math.min(rows.length, v.apage * per + per); k++)
    {
        var row = col.row(5);
```
