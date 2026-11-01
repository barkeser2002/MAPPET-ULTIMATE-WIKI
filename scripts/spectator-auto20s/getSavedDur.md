# spectator-auto20s.js — getSavedDur() (satır 25)

[← spectator-auto20s.js](index.md) · [← Master](../../wiki.md)

```javascript
function getSavedDur(p) {
    var d = p.getStates().getNumber("spec_duration");
    return (d < MIN_DUR) ? DEFAULT_DUR : d;
}
```
