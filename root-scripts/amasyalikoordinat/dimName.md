# amasyalikoordinat.js — dimName() (satır 107)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function dimName(d) {
    d = Number(d);

    if (d === 0) {
        return "Ana Dünya";
    }
    if (d === -1) {
        return "Nether";
    }
    if (d === 1) {
        return "End";
    }
    return "Boyut " + d;
}
```
