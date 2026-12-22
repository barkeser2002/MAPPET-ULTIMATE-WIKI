# ceo_rulet_tek.js — shell() (satır 203)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function shell(p,r,title){
    var ui=mappet.createUI(SCRIPT_ID,'uiHandler').background().closable(true);
    ui.label('').id('h10_owner_'+r.id).visible(false);
    var bg=ui.graphics().rx(0.5,-234).ry(0.5,-143).wh(468,286);
    panel(bg,0,0,468,286,GOLD);box(bg,8,8,452,27,0xff29233a);
    text(bg,'✦ ATHENA • '+title+' ✦',234,22,GOLD);
    ui.graphics().id('scene').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    ui.label('').id('status').rx(0.5,-224).ry(0.5,108).wh(448,20).labelAnchor(0.5,0.5);
    return ui;
}
```
