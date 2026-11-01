# chroma_trail.js — isOn() (satır 199)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOn(server, p) {
    return isLoopAlive(server, p.getName()) && p.getStates().getNumber(K_ON) === 1;
}
```
