# ceo_rulet_tek.js — nextID() (satır 90)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function nextID(c) {
    var s=c.getServer().getStates(), n=s.getNumber('h10_serial')+1;
    s.setNumber('h10_serial',n);
    return now().toString(36)+'_'+n.toString(36);
}
```
