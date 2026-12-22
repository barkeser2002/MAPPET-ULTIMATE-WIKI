# zumrutpazariv2amasyali.js — statCard() (satır 992)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ----- GECMIS
function statCard(row, title, value, color, bg)
{
    var cc = row.column(0);

    cc.getCurrent().w(100);
    cc.label(title).h(12).color(0x90a4ae).background(bg).labelAnchor(0.5, 0.5);
    cc.label(value).h(18).color(color).background(bg).labelAnchor(0.5, 0.5);
}
```
