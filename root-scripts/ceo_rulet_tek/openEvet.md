# ceo_rulet_tek.js — openEvet() (satır 430)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openEvet-2.md)

```javascript
function openEvet(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'CEO REVEAL'),token=beginEffect(p,r,'reveal'),name=String(p.getName());
    var i,w,h,g;
    for(i=0;i<ZOOM.length;i++){
        w=Math.max(8,Math.round(165*ZOOM[i]));h=Math.max(8,Math.round(175*ZOOM[i]));
        g=u.graphics().id('h10_zoom_'+i).rx(0.5,-w/2-3).ry(0.5,-94+(175-h)/2).wh(w+6,h+6);
        box(g,0,0,w+6,h+6,GOLD);g.image(POSTER_URL,3,3,w,h);g.visible(false);
    }
    u.graphics().id('confetti').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    u.button('§f§lKapat').id('h10_kapat_'+r.id).rx(0.5,-50).ry(0.5,134).wh(100,22).visible(false);
    p.openUI(u);
    var frame=0,finished=false,words=['§6§lC','§6§lC .','§6§lC . E','§6§lC . E .','§6§lC . E . O','§6§l★ C . E . O ★'];
    function tick(cx){
        if(finished)return;
        var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var uc=effectUI(pl,r,token);if(!uc){finished=true;return;}
        frame++;
        if(frame<=18){
            uc.get('status').label(words[Math.min(5,Math.floor((frame-1)/3))]);
            sound(pl,frame%2?'minecraft:block.note.basedrum':'minecraft:block.note.snare',1+frame*0.03);
        }else{
            var z=Math.min(8,Math.floor((frame-19)/2));
            for(var j=0;j<ZOOM.length;j++)uc.get('h10_zoom_'+j).visible(j===z);
            if(frame===19)sound(pl,'minecraft:entity.chicken.egg',0.6);
            if(frame===27)sound(pl,'minecraft:entity.slime.jump',0.8);
            if(frame>=35){
                uc.get('status').label('§6§l★ C . E . O ★ §eArtik CEO yu taniyorsun!');
                uc.get('h10_kapat_'+r.id).visible(true);
```
