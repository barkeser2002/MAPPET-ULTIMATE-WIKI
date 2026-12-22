# ezo2.js — inisParticleCiz() (satır 163)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
// İniş anında sürekli bırakılan abartılı yeşil reddust izleri
function inisParticleCiz(w, x, y, z, t) {
    yesil(w, x, y + 0.9, z, 28, 1.35);
    yesilHalka(w, x, y + 0.2, z, 1.4, 24, 0.12);
    yesilHalka(w, x, y + 1.0, z, 2.2, 24, 0.18);
    yesilSutunSarmali(w, x, z, y - 0.5, y + 2.4, 1.3, t * 0.45);
}
```
