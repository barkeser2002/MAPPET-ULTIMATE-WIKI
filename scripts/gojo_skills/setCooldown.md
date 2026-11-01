# gojo_skills.js — setCooldown() (satır 157)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function setCooldown(p, key) {
    p.getStates().setNumber("gojo_cd_" + key, nowMs() + CD_MS[key]);
}
```
