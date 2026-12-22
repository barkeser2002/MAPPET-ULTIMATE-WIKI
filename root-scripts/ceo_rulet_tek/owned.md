# ceo_rulet_tek.js — owned() (satır 136)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function owned(p,r) {
    var u=p.getUIContext();
    return u && u.get('h10_owner_'+r.id) ? u : null;
}
```
