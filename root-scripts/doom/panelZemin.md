# doom.js — panelZemin() (satır 5552)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelZemin(g)
{
    var W = PANEL.W, H = PANEL.H;

    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 8);
    g.rect(0, 0, W, H, 0xee06120c);
    g.gradient(0, 0, W, 22, 0xff0f5a30, 0xff083a20);
    g.rect(0, 22, W, 1, 0xff2bff88);
    g.image(doku("amblem.png"), 4, 2, 18, 18, 18, 18);
    g.text("\u00a7l" + CFG.baslik, 26, 7, 0xffffff);
    g.text("\u00a78Karta tikla: sec", 236, PANEL.dugmeY + 6, 0xffffff);
}
```
