# guctasi.js — dcard() (satır 975)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// koyu cam kart
function dcard(g, x, y, w, h, accent, glowOn)
{
    if (glowOn) g.shadow(x - 2, y - 2, w + 4, h + 4, C(0x70, accent), C(0x00, accent), 7);

    g.gradient(x, y, w, h, C(0xe8, 0x1c1228), C(0xe8, 0x0d0716));
    g.rect(x, y, w, 2, C(0xff, accent));
    g.rect(x, y + 2, w, 1, C(0x40, 0xffffff));
    edge(g, x, y, w, h, glowOn ? lite(accent) : 0x4a3466, glowOn ? 0xaa : 0x90);
}
```
