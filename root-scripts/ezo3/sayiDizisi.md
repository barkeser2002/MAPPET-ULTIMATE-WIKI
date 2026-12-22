# ezo3.js — sayiDizisi() (satır 344)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayiDizisi(s) {
    var a = String(s).split(",");
    var o = [];

    for (var i = 0; i < a.length; i++) {
        o.push(
            parseFloat(
                String(a[i]).replace(/[fFdD\s]/g, "")
            )
        );
    }

    return o;
}
```
