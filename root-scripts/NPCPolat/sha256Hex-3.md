# NPCPolat.js — sha256Hex() (satır 205)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sha256Hex-2.md)

```javascript
    for (var j = 0; j < 8; j++)
    {
        hex += ("00000000" + (H[j] >>> 0).toString(16)).slice(-8);
    }

    return hex;
}
```
