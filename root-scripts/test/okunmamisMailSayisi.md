# test.js — okunmamisMailSayisi() (satır 724)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunmamisMailSayisi(p) {
    var arr = maillerAl(p);
    var n = 0;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].kutu === "gelen" && !arr[i].okundu) n++;
    }
    return n;
}
```
