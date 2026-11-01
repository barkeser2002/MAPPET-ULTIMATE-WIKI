# EBlackJack.js — _kartCiz() (satır 68)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

```javascript
function _kartCiz(g, kart, x, y, gizli)
{
    if (gizli)
    {
        g.rect(x, y, 44, 64, 0xff1a3a1a);
        g.rect(x+2, y+2, 40, 60, 0xff224422);
        g.text("?", x+22, y+24, _GREEN, 0.5, 0.0);
        return;
    }
    var renk = _kartRenk(kart);
    g.rect(x, y, 44, 64, _KART_BG);
    g.rect(x+1, y+1, 42, 62, 0xfff8f8f8);
    g.text(_kartIsim(kart), x+4, y+4, renk, 0.0, 0.0);
    g.text(_kartSembol(kart), x+22, y+26, renk, 0.5, 0.0);
    g.text(_kartIsim(kart), x+40, y+50, renk, 1.0, 0.0);
}
```
