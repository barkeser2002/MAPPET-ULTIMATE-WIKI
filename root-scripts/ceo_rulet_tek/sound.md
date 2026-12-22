# ceo_rulet_tek.js — sound() (satır 133)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function sound(p,id,pitch) {
    try{var q=p.getPosition();p.getWorld().playSound(id,q.x,q.y,q.z,0.5,pitch);}catch(e){}
}
```
