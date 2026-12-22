# ceo_rulet_tek.js — play() (satır 159)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function play(c,m) {
    var p=player(c);if(!p)return;
    var old=load(p);
    if(old && old.status!=='done') {p.send('§eOnce bekleyen sonucu recover ile teslim al.');return;}
    // Never replace another screen. Check inventory before any mutation.
    if(p.getUIContext())return;
    if(p.getStates().getNumber('h10_cooldown')>now())return;
    var item=p.getMainItem();
    if(!item || item.isEmpty() || item.getCount()!==1 || !item.hasData())return;
    var d=item.getData(),id=String(d.getString('FisID')),bound=String(d.getString('Machine'));
    var registry=c.getServer().getStates();
    if(!id || bound!==m || String(registry.getString('h10_chip_'+id))!==m)return;
    var o=rastgeleOdul();
    var r={id:id,machine:m,prize:ODULLER.indexOf(o),status:'pending',started:now()};
    // Registry is burned before consumption/UI: duplicate event and separate clones fail closed.
    registry.setString('h10_chip_'+id,'used:'+m);
    save(p,r);
    p.getStates().setNumber('h10_cooldown',now()+1500);
    item.setCount(0);p.setMainItem(item);
    try {openGame(c,p,r);}catch(e){p.send('§eAnimasyon acilamadi; kayitli sonuc teslim ediliyor.');deliver(c,p,r);}
}
```
