# test.js — ikon() (satır 1193)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ikon-2.md)

```javascript
function ikon(G, tur, x, y, s, c, c2) {
    if (CDM_IKONLAR[tur]) { ikonCdm(G, tur, x, y, s); return; }
    if (!c2) c2 = renkKarart(c, 0.5);
    var u = s / 16;

    function R(px, py, pw, ph, col) {
        G.rect(x + px * u, y + py * u, pw * u, ph * u, col === undefined ? c : col);
    }

    if (tur === "mail") {
        R(1, 3, 14, 10, c);
        R(2, 4, 12, 8, c2);
        R(2, 4, 2, 1, c); R(3, 5, 2, 1, c); R(4, 6, 2, 1, c); R(5, 7, 2, 1, c);
        R(12, 4, 2, 1, c); R(11, 5, 2, 1, c); R(10, 6, 2, 1, c); R(9, 7, 2, 1, c);
        R(7, 8, 2, 1, c);
    } else if (tur === "folder") {
        R(1, 4, 6, 2, c);
        R(1, 6, 14, 8, c);
        R(2, 7, 12, 6, c2);
        R(2, 7, 12, 1, renkAc(c, 1.2));
    } else if (tur === "paint") {
        R(2, 5, 12, 8, c);
        R(3, 6, 10, 6, c2);
        R(4, 7, 2, 2, 0xffef4444);
        R(7, 7, 2, 2, 0xfffbbf24);
        R(10, 7, 2, 2, 0xff22c55e);
        R(4, 10, 2, 2, 0xff3b82f6);
        R(7, 10, 2, 2, 0xffa855f7);
        R(11, 1, 2, 7, c);
        R(10, 1, 3, 2, c2);
    } else if (tur === "gallery") {
        R(1, 3, 14, 10, c);
        R(2, 4, 12, 8, c2);
        R(4, 9, 3, 2, c);
        R(6, 7, 3, 4, c);
        R(9, 8, 3, 3, c);
        R(11, 5, 2, 2, c);
    } else if (tur === "news") {
        R(2, 2, 12, 12, c);
        R(3, 3, 10, 10, c2);
        R(4, 4, 8, 1, c);
        R(4, 6, 8, 1, c);
        R(4, 8, 5, 1, c);
        R(4, 10, 8, 1, c);
        R(4, 12, 6, 1, c);
    } else if (tur === "settings") {
        R(6, 6, 4, 4, c);
        R(7, 1, 2, 3, c); R(7, 12, 2, 3, c);
        R(1, 7, 3, 2, c); R(12, 7, 3, 2, c);
        R(3, 3, 2, 2, c); R(11, 3, 2, 2, c);
        R(3, 11, 2, 2, c); R(11, 11, 2, 2, c);
        R(7, 7, 2, 2, c2);
    } else if (tur === "pc") {
        R(1, 3, 14, 9, c);
        R(2, 4, 12, 7, c2);
```
