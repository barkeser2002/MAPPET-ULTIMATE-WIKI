# havalinis.js — guaRestore() (satır 77)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
function guaRestore(c) {
    var job = c.getValue("gua_job");
    if (job === null) return;
    restoreCrack(c.getWorld(), job);
    c.setValue("gua_job", null);
}
```
