# doom.js — panelDurum() (satır 3623)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelDurum(g, p, r)
{
    if (!g) return;

    var W = PANEL.W;
    var acik = modAcik(p) && donguCanli(r);

    g.removeAll();
    g.text(acik ? "\u00a7aMOD ACIK" : "\u00a7cMOD KAPALI", W - 10, 7, 0xffffff, 1, 0);
    panelCubuk(g, 10, 27, 145, "\u00a7bTech", r.tech, CFG.techMax, 0xff35b6ff);
    panelCubuk(g, 165, 27, 145, "\u00a7aMagic", r.magic, CFG.magicMax, 0xff3dff8a);
}
```
