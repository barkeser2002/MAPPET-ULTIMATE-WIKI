# zumrutpazariv2amasyali.js — handler() (satır 1108)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](handler-3.md)

```javascript
        if (su > 0) v.price = su;
        else toast(v, p, res(false, "Piyasada benzer ilan yok."));
    }
    else if (last === "q_minus")
    {
        v.price = Math.max(1, Math.min(Math.floor(v.price * 0.9), v.price - 1));
    }
    else if (last === "q_plus")
    {
        v.price = Math.min(CFG.maxPrice, Math.max(Math.ceil(v.price * 1.1), v.price + 1));
    }
    else if (last === "sell_confirm")
    {
        toast(v, p, doSell(c, p, v));
    }
    else if (last === "sell_clear")
    {
        v.slot = -1;
        v.sig = "";
        v.qty = 1;
    }
    else
    {
        redraw = false;
    }

    setView(name, v);

    if (redraw) render(c, p);
}
```
