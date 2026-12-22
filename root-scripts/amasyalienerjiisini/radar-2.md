# amasyalienerjiisini.js — radar() (satır 1195)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](radar.md)

```javascript
        if (d > R - 5) { px = Math.round(px * (R - 5) / d); py = Math.round(py * (R - 5) / d); }

        var rx = cx + px, ry = cy + py;
        var col = mk[i].k === "e" ? TH.red : TH.gold;

        S.circle(rx, ry, 6, col, 0x40);
        S.rect(rx - 3, ry - 3, 7, 7, col, 0xff);
        S.rect(rx - 2, ry - 2, 5, 5, 0x03101a, 0xff);
        S.text(String(i + 1), rx, ry - 3, col, 0.5);
    }

    // oyuncu
    if (kalkan)
    {
        S.ring(cx, cy, Math.round(AYAR.kalkanYaricap * olcek) + 3, TH.cyan, 0xff, 5);
        S.circle(cx, cy, Math.round(AYAR.kalkanYaricap * olcek) + 3, TH.cyan, 0x18);
    }

    S.circle(cx, cy, 4, TH.cyan, 0xff);
    S.circle(cx, cy, 2, 0xffffff, 0xff);
    S.rect(cx - 1, cy - 9, 3, 5, 0xffffff, 0xff);
}
```
