# test.js — ikon() (satır 1193)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ikon.md)

```javascript
        R(7, 12, 2, 2, c);
        R(5, 14, 6, 1, c);
        R(3, 5, 4, 1, renkAc(c, 1.2));
    } else if (tur === "start") {
        R(2, 2, 5, 5, c);
        R(9, 2, 5, 5, c);
        R(2, 9, 5, 5, c);
        R(9, 9, 5, 5, c);
    } else if (tur === "bell") {
        R(4, 3, 8, 8, c);
        R(7, 1, 2, 2, c);
        R(3, 11, 10, 2, c);
        R(7, 13, 2, 2, c);
        R(5, 4, 6, 6, c2);
    } else if (tur === "wifi") {
        R(2, 11, 12, 2, c);
        R(4, 8, 8, 2, c);
        R(6, 5, 4, 2, c);
        R(7, 13, 2, 2, c);
    } else if (tur === "battery") {
        R(1, 5, 12, 6, c);
        R(2, 6, 8, 4, c2);
        R(13, 7, 2, 2, c);
        R(3, 7, 6, 2, renkAc(c, 1.2));
    } else if (tur === "search") {
        R(3, 3, 8, 2, c);
        R(3, 9, 8, 2, c);
        R(3, 5, 2, 4, c);
        R(9, 5, 2, 4, c);
        R(11, 11, 3, 2, c);
    } else if (tur === "trash") {
        R(3, 3, 10, 2, c);
        R(4, 5, 8, 9, c);
        R(6, 7, 1, 5, c2);
        R(9, 7, 1, 5, c2);
        R(2, 2, 12, 1, c);
    } else if (tur === "user") {
        R(5, 2, 6, 6, c);
        R(3, 9, 10, 5, c);
        R(4, 10, 8, 3, c2);
    } else if (tur === "power") {
        R(7, 2, 2, 6, c);
        R(4, 5, 2, 2, c);
        R(10, 5, 2, 2, c);
        R(3, 7, 2, 4, c);
        R(11, 7, 2, 4, c);
        R(5, 11, 6, 2, c);
    } else if (tur === "star") {
        G.text("*", x + s / 2, y + s / 2 - 4, c, 0.5, 0);
    } else if (tur === "check") {
        G.text("OK", x + s / 2, y + s / 2 - 4, c, 0.5, 0);
    } else if (tur === "dot") {
        R(6, 6, 4, 4, c);
    }
}
```
