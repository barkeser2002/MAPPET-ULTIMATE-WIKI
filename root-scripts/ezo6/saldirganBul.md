# ezo6.js — saldirganBul() (satır 145)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function saldirganBul(c) {
    var s = null;
    try { s = c.getObject(); } catch (e1) {}
    if (!s) { try { s = c.getSource(); } catch (e2) {} }
    if (!s) { try { s = c.getEntity(); } catch (e3) {} }
    return s;
}
```
