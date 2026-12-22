# ceo_rulet_tek.js — uiHandler() (satır 392)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function uiHandler(c){
    var p=player(c);if(!p)return;var r=load(p);if(!r)return;var u=owned(p,r);if(!u)return;
    if(r.status!=='done'||ODULLER[r.prize].ozel!=='ceo')return;
    var last=String(u.getLast());if(!u.get(last))return;
    var token=String(p.getStates().getString('h10_effect'));
    if(last==='h10_ceo_'+r.id)openSoru(c,p,r);
    else if(last==='h10_evet_'+r.id && /:(question|confirm)$/.test(token))openEvet(c,p,r);
    else if(last==='h10_hayir_'+r.id && /:question$/.test(token))openEminMisin(c,p,r);
    else if(last==='h10_eminim_'+r.id && /:confirm$/.test(token))kaybet(c,p,r);
    else if(last==='h10_kapat_'+r.id){beginEffect(p,r,'closed');p.closeUI();}
}
```
