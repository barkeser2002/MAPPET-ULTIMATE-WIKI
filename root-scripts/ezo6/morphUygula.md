# ezo6.js — morphUygula() (satır 443)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(ent, snbt) {
    try {
        ent.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        return false;
    }
}
```
