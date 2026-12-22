# evren.js — show() (satır 1220)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function show(c, p, nav)
{
    var S = new Shell(c, p, nav);

    drawChrome(S, c, p, nav);

    var fn = SCREENS[nav.scr];

    if (!fn)
    {
        nav.scr = "map";
        fn = SCREENS.map;
    }

    fn(S, c, p, nav);

    nav.fields = S.fields;
    saveNav(p, nav);

    p.openUI(S.ui);
}
```
