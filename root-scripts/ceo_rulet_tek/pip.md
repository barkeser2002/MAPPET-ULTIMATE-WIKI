# ceo_rulet_tek.js — pip() (satır 288)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function pip(g,x,y,face){
    panel(g,x,y,68,68,WHITE);box(g,x+4,y+4,60,60,0xfff7edd8);
    var pts=face===1?[[1,1]]:face===2?[[0,0],[2,2]]:face===3?[[0,0],[1,1],[2,2]]:face===4?[[0,0],[2,0],[0,2],[2,2]]:face===5?[[0,0],[2,0],[1,1],[0,2],[2,2]]:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]];
    for(var i=0;i<pts.length;i++)box(g,x+13+pts[i][0]*18,y+13+pts[i][1]*18,8,8,0xff25213a);
}
```
