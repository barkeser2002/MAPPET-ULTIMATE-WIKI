# ceo_rulet_tek.js — rastgeleOdul() (satır 116)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function rastgeleOdul() {
    var sum=0,i; for(i=0;i<ODULLER.length;i++)sum+=ODULLER[i].agirlik;
    var r=Math.random()*sum;
    for(i=0;i<ODULLER.length;i++){r-=ODULLER[i].agirlik;if(r<=0)return ODULLER[i];}
    return ODULLER[ODULLER.length-1];
}
```
