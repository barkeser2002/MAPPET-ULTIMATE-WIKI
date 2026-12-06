# test.js — gunAdi() (satır 206)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function gunAdi() {
    try {
        var d = new Date();
        var gunler = ["Pazar", "Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi"];
        return gunler[d.getDay()];
    } catch (e) {
        return "";
    }
}
```
