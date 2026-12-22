# skull.js — power_toggle() (satır 949)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function power_toggle(c) { var p = c.getSubject(); if (!p) return; if (isOn(p)) deactivate(c, p); else activate(c, p); }
```
