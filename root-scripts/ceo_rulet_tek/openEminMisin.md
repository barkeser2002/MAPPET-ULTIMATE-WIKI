# ceo_rulet_tek.js — openEminMisin() (satır 414)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function openEminMisin(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'EMIN MISIN? :('),g=u.get('scene'),swap=Math.random()<0.5;beginEffect(p,r,'confirm');
    panel(g,186,3,76,92,GOLD);g.image(POSTER_URL,190,7,68,84);
    text(g,'Emin misin? :(',224,120,GOLD);text(g,'CEO cok uzuldu...',224,143,WHITE);
    u.get('status').label('§7Son karariniz mi? Yonetim kurulu bekliyor.');
    u.button('§aTamam ogrenecegim').id('h10_evet_'+r.id).rx(0.5,swap?5:-135).ry(0.5,64).wh(130,24).background(0x003300);
    u.button('§cEminim').id('h10_eminim_'+r.id).rx(0.5,swap?-135:5).ry(0.5,64).wh(130,24).background(0x330000);
    p.openUI(u);sound(p,'minecraft:entity.villager.ambient',1.4);
}
```
