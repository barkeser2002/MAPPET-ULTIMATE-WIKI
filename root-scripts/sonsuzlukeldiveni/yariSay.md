# sonsuzlukeldiveni.js — yariSay() (satır 345)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// hedef say\u0131s\u0131 (\u00f6nizleme + ger\u00e7ek)
function yariSay(n, sec)
{
    if (sec === 1)
    {
        var k = 0;

        for (var i = 0; i < n; i++) if (Math.random() < 0.5) k++;

        return k;
    }

    return Math.floor(n / 2) + ((n % 2 === 1 && Math.random() < 0.5) ? 1 : 0);
}
```
