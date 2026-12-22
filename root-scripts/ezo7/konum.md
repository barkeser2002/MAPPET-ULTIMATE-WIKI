# ezo7.js — konum() (satır 101)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function konum(e) {
    var q = e.getPosition();

    return {
        x: Number(q.x),
        y: Number(q.y),
        z: Number(q.z)
    };
}
```
