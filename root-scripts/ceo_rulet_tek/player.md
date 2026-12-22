# ceo_rulet_tek.js — player() (satır 83)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function player(c) {
    var p=null;
    try{p=c.getSubject();if(p&&p.isPlayer())return p;}catch(e){}
    try{p=c.getPlayer();if(p&&p.isPlayer())return p;}catch(e2){}
    return null;
}
```
