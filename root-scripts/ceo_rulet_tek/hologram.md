# ceo_rulet_tek.js — hologram() (satır 425)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function hologram(p){
    try{var q=p.getPosition(),m=mappet.createMorph('{Billboard:1b,Lighting:0b,Shaded:0b,Pose:{S:[3.5f,3.5f,3.5f]},Texture:"'+POSTER_URL+'",Name:"blockbuster.image"}');
        p.getWorld().displayMorph(m,160,q.x,q.y+3.2,q.z,0,0,64,p);
    }catch(e){}
}
```
