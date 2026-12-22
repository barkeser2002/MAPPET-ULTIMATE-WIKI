# ceo_rulet_tek.js — fis() (satır 109)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function fis(c) {
    var p=player(c); if(!p)return;
    var st=p.getMainItem();
    if(!st || st.isEmpty() || !st.hasData())return;
    var m=String(st.getData().getString('Machine'));
    if(MACHINES.indexOf(m)>=0) play(c,m);
}
```
