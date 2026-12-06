# test.js — makeG() (satır 1127)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](makeG.md)

```javascript
            G.text(label, x + w / 2, y + Math.floor((h - 8) / 2), fg === undefined ? 0xffffffff : fg, 0.5, 0);
        }
        if (act) G.hit(x, y, w, h, act);
    };

    G.badge = function (x, y, text, bg, fg) {
        var w = Math.max(10, String(text).length * 5 + 4);
        G.rect(x, y, w, 9, bg);
        G.text(text, x + w / 2, y + 1, fg === undefined ? 0xffffffff : fg, 0.5, 0);
    };

    return G;
}
```
