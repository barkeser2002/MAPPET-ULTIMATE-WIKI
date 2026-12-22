# ceo_rulet_tek.js — effectUI() (satır 198)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function effectUI(p,r,token){
    var current=load(p);
    if(!current || current.id!==r.id || String(p.getStates().getString('h10_effect'))!==token)return null;
    return owned(p,r);
}
```
