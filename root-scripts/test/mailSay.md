# test.js — mailSay() (satır 717)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailSay(p, kutu) {
    var arr = maillerAl(p);
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kutu === kutu) n++;
    return n;
}
```
