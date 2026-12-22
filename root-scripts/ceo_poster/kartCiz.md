# ceo_poster.js — kartCiz() (satır 206)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function kartCiz(g, o)
{
    g.rect(0, 0, KART_W, KART_H, o.ozel === "ceo" ? 0xffe4ae39 : 0xff2a2a2a);
    if (o.ozel === "ceo")
    {
        g.rect(2, 2, KART_W - 4, KART_H - 4, 0xff1a1406);
        g.image(POSTER_URL, 4, 4, KART_W - 8, KART_H - 22);
        g.text(o.kisa, KART_W / 2, KART_H - 9, 0xffffffff, 0.5, 0.5);
    }
    else
    {
        g.gradient(2, 2, KART_W - 4, KART_H - 4, 0xff1c1c1c, o.renk, false);
        g.rect(0, KART_H - 4, KART_W, 4, o.renk);
        g.text(o.kisa, KART_W / 2, KART_H / 2, 0xffffffff, 0.5, 0.5);
    }
}
```
