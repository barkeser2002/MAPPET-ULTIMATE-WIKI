# bariskeser_skills.js — glowOf() (satır 2115)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function glowOf(sk) {
    if (sk && sk.cfg && sk.cfg.glow != null) {
        var h = sk.cfg.glow;
        return [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
    }
    var col = (sk && sk.col) ? sk.col : "§f";
    return BK_GLOW[col.charAt(col.length - 1)] || [1, 1, 1];
}
```
