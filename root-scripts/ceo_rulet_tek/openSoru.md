# ceo_rulet_tek.js — openSoru() (satır 404)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
// Original CEO interaction restored; all stages keep the owner's chip ID and a fresh effect token.
function openSoru(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'CEO ILE TANISMA'),g=u.get('scene');beginEffect(p,r,'question');
    panel(g,186,4,76,92,GOLD);g.image(POSTER_URL,190,8,68,84);
    text(g,"CEO'yu ogrenmek ister misin?",224,122,WHITE);
    u.get('status').label('§6✦ ATHENA CEO ✦');
    u.button('§a§l✔ Evet').id('h10_evet_'+r.id).rx(0.5,-105).ry(0.5,43).wh(100,24).background(0x003300);
    u.button('§c§l✖ Hayir').id('h10_hayir_'+r.id).rx(0.5,5).ry(0.5,43).wh(100,24).background(0x330000);
    p.openUI(u);sound(p,'minecraft:block.note.pling',1.2);
}
```
