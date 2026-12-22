# ceo_rulet_tek.js — kaybet() (satır 473)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kaybet-2.md)

```javascript
function kaybet(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'KENDIN KAYBETTIN'),token=beginEffect(p,r,'refusal'),name=String(p.getName());
    u.button('§fKapat').id('h10_kapat_'+r.id).rx(0.5,-50).ry(0.5,134).wh(100,22);
    p.openUI(u);p.send('§cKendin kaybettin. §7Poster sende kaldi; sadece UI tavugu ucuyor.');
    var frame=0,finished=false;
    function tick(cx){
        if(finished)return;var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var uc=effectUI(pl,r,token);if(!uc){finished=true;return;}frame++;
        var g=uc.get('scene');
        if(frame<=24){
            g.removeAll();panel(g,60,32,328,127,0xff98618c);text(g,'KENDIN KAYBETTIN :(',224,71,GOLD);text(g,'wah... wah... wahhh...',224,103,WHITE);
            if(frame===1||frame===5||frame===9||frame===13||frame===15||frame===17||frame===19)sound(pl,'minecraft:block.note.bass',0.92-frame*0.013);
            uc.get('status').label('§7CEO nun huzunlu trompeti...');
        }else{
            var progress=Math.min(1,(frame-24)/65);
            draw(g,{machine:'roket',prize:r.prize},progress,frame+24);
            // UI-only spinning chicken satellite; the real player is never moved.
            var a=frame*0.35,cx2=224+Math.cos(a)*65*(1-progress),cy2=120-progress*100+Math.sin(a)*16;
            panel(g,cx2-15,cy2-10,30,20,WHITE);box(g,cx2+9,cy2-14,12,12,WHITE);box(g,cx2+19,cy2-8,6,4,GOLD);box(g,cx2+12,cy2-18,6,5,0xfff34b51);
            if(frame===25){sound(pl,'minecraft:entity.firework.launch',0.6);sound(pl,'minecraft:entity.chicken.hurt',0.5);}
            if(frame%6===0){sound(pl,'minecraft:entity.chicken.ambient',0.8+progress);particles(pl,'cloud',4);}
```
