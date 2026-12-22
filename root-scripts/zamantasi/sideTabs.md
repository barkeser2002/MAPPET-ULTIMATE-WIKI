# zamantasi.js — sideTabs() (satır 1626)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sideTabs(ui, st)
{
    for (var i = 0; i < TABS.length; i++)
    {
        var active = st.page === TABS[i].id;

        mkBtn(ui, (active ? "> " : "") + TABS[i].name, "tab_" + TABS[i].id, 10, 38 + i * 26, 80, 22, active ? 0x1f9a4a : 0x124a28,
            TABS[i].name + " sekmesi (" + (i + 1) + ")");
    }
}
```
