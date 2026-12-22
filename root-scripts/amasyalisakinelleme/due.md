# amasyalisakinelleme.js — due() (satır 1253)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zaman sınırlayıcı: key için son çalışmadan beri ms geçtiyse true
function due(key, ms, now) {
    var last = Number(mappet.get(key));

    if (!isNaN(last) && now - last < ms) {
        return false;
    }

    mappet.set(key, String(now));
    return true;
}
```
