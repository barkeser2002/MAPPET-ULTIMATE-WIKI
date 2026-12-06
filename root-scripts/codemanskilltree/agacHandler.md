# codemanskilltree.js — agacHandler() (satır 1809)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function agacHandler(c) {
    ISLEYICI = true;
    BILDIRIM_BEKLIYOR = null;
    try { agacIsle(c); }
    finally {
        ISLEYICI = false;
        if (BILDIRIM_BEKLIYOR) { try { BILDIRIM_BEKLIYOR.sendToPlayer(); } catch (e) {} }
        BILDIRIM_BEKLIYOR = null;
    }
}
```
