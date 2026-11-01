# bariskeser_skills.js — title() (satır 390)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function title(p, t, sub) {
    p.sendTitleDurations(2, 24, 8);
    p.sendTitle(t);
    if (sub) p.sendSubtitle(sub);
}
```
