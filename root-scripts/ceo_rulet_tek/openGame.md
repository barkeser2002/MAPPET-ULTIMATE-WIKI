# ceo_rulet_tek.js — openGame() (satır 233)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openGame-2.md)

```javascript
function openGame(c,p,r){
    var idx=MACHINES.indexOf(r.machine),ui=shell(p,r,TITLES[idx]),token=beginEffect(p,r,'game');
    ui.button('§6CEO kim?').id('h10_ceo_'+r.id).rx(0.5,-60).ry(0.5,135).wh(120,20).visible(false);
    if(r.machine==='slot')slotStrip(ui,r);
    ui.graphics().id('fx').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    p.openUI(ui);sound(p,'minecraft:block.chest.open',0.8);
    var name=String(p.getName()),frame=0,lastTick=-1,finished=false;
    function tick(cx){
        if(finished)return;
        var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var current=load(pl);if(!current||current.id!==r.id){finished=true;return;}
        var uc=effectUI(pl,r,token);
        if(!uc){finished=true;deliver(cx,pl,current);return;}
        frame++;
        try{
            var motion=Math.max(0,Math.min(1,(frame-24)/110));
            draw(uc.get('scene'),r,motion,frame);
            var mark=r.machine==='slot'?slotFrame(uc,r,motion):Math.floor(ease(motion)*24);
            if(frame<=24){
                var n=3-Math.floor((frame-1)/8),countdown=uc.get('fx');
                countdown.removeAll();panel(countdown,194,73,60,55,GOLD);text(countdown,String(n),224,100,GOLD);
                uc.get('status').label('§eGERI SAYIM • '+n+' §7| '+JOKES[idx]);
                if(frame%8===1)sound(pl,'minecraft:block.note.basedrum',0.7+n*0.15);
            }else if(frame<134){
                if(frame===25)uc.get('fx').removeAll();
                uc.get('status').label(motion>0.74?'§6YAVASLIYOR... §7Son anda CEO mu?!':'§b'+JOKES[idx]);
                if(mark!==lastTick){sound(pl,GAME_SOUNDS[idx],0.7+motion*0.7);lastTick=mark;}
            }else if(frame<147){
```
