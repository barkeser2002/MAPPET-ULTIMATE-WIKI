# doom.js — donguCanli() (satır 763)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dongu yasiyor mu? (sunucu yeniden baslayinca state 1 kalir ama dongu olmustur)
function donguCanli(r)
{
    return !!r && r.jeton !== 0 && (Date.now() - r.nabiz) < 3000;
}
```
