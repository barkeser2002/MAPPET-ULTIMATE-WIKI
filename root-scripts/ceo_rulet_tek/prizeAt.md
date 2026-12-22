# ceo_rulet_tek.js — prizeAt() (satır 294)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
// Every final pointer/face/lane maps to the recorded prize; never swap a fake card at the finish.
function prizeAt(r,index,count){return ODULLER[(r.prize-r.prize%count+index)%ODULLER.length];}
```
