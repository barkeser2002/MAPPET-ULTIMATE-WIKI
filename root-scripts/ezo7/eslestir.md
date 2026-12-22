# ezo7.js — eslestir() (satır 296)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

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
        } else if (ch === "{") {
            d++;
        } else if (ch === "}") {
            d--;

            if (d === 0) return i;
        }
    }

    return -1;
}
```
