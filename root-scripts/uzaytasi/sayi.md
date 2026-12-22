# uzaytasi.js — sayi() (satır 91)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayi(v, n)
{
    var k = Math.pow(10, n || 0);

    return Math.round(Number(v) * k) / k;
}
```
