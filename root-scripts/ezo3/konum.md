# ezo3.js — konum() (satır 87)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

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
