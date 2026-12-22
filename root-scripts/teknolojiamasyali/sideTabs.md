# teknolojiamasyali.js — sideTabs() (satır 1379)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function sideTabs(ui, st)
{
    for (var i = 0; i < TABS.length; i++)
    {
        var active = st.page === TABS[i].id;

        mkBtn(ui, (active ? "> " : "") + TABS[i].name, "tab_" + TABS[i].id, 10, 38 + i * 24, 80, 20, active ? 0x1488aa : 0x0c3a4c,
            TABS[i].name + " sekmesi (" + (i + 1) + ")");
    }
}
```
