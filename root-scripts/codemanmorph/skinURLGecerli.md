# codemanmorph.js — skinURLGecerli() (satır 97)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// Skin URL zorunlu: http/https, bosluk ve NBT'yi bozacak karakter yok
function skinURLGecerli(url) {
    url = temizle(url);
    if (url.length < 10 || url.length > CONFIG.skinMax) return false;
    if (url.indexOf("https://") !== 0 && url.indexOf("http://") !== 0) return false;
    if (/[\s"'{}\\<>\[\],;]/.test(url)) return false;
    return true;
}
```
