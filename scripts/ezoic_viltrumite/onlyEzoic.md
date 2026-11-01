# ezoic_viltrumite.js — onlyEzoic() (satır 63)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlyEzoic(p) {
    if (!p) return true;
    if (p.getName() !== EZOIC_NAME) {
        p.send("§c§lSadece " + EZOIC_NAME + " kullanabilir!");
        return true;
    }
    return false;
}
```
