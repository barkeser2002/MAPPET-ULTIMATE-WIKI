# zihingucu.js — emotionOf() (satır 736)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function emotionOf(a, hpFrac)
{
    if (hpFrac < 0.3) return "paniklemi\u015f";

    return EMOTIONS[a.id] || "belirsiz";
}
```
