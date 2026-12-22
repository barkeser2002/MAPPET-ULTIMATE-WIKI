# ezo9.js — iskeletMorfuOlustur() (satır 512)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function iskeletMorfuOlustur() {
    try {
        return mappet.createMorph(ISKELET_SNBT);
    } catch (e) {
        try {
            return mappet.createMorph('{Name:"minecraft:skeleton"}');
        } catch (e2) {
            return null;
        }
    }
}
```
