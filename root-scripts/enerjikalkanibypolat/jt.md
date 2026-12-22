# enerjikalkanibypolat.js — jt() (satır 34)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// tellraw JSON üretici: [[yazi, renk, kalin?], ...]
function jt(parts) {
    var arr = [{ "text": "" }];
    for (var i = 0; i < parts.length; i++) {
        var o = { "text": parts[i][0], "color": parts[i][1] };
        if (parts[i][2]) o["bold"] = true;
        arr.push(o);
    }
    return JSON.stringify(arr);
}
```
