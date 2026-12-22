# athenarpmerkezi2.js — statCard() (satır 1125)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function statCard(row, big, caption, rgb)
{
    var cc = row.column(1);

    cc.getCurrent().h(40);
    cc.label(String(big)).h(24).color(rgb).background(C(0xff, TH.panel2)).labelAnchor(0.5, 0.5);
    cc.label(caption).h(14).color(TH.mute).background(C(0xff, TH.panel)).labelAnchor(0.5, 0.5);
}
```
