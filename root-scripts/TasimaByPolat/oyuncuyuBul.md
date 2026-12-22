# TasimaByPolat.js — oyuncuyuBul() (satır 192)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuyuBul(c) {
    var birinci = BEN_KIM == "object" ? c.getObject() : c.getSubject();
    var ikinci = BEN_KIM == "object" ? c.getSubject() : c.getObject();

    if (birinci != null && birinci.isPlayer()) {
        return birinci;
    }

    // Seçilen taraf oyuncu değilse (ör. object yok), diğer taraf oyuncuysa onu kullan
    if (ikinci != null && ikinci.isPlayer()) {
        return ikinci;
    }

    return null;
}
```
