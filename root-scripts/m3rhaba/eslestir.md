# m3rhaba.js — eslestir() (satır 50)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function eslestir(s, bas) {
    var d = 0;
    var tirnak = false;

    for (var i = bas; i < s.length; i++) {
        var ch = s.charAt(i);

        if (tirnak) {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;
            continue;
        }

        if (ch === "\"") {
            tirnak = true;
            continue;
        }

        if (ch === "{") d++;
        else if (ch === "}") {
            d--;
            if (d === 0) return i;
        }
    }

    return -1;
}
```
