# ceo_rulet_tek.js — beginEffect() (satır 192)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function beginEffect(p,r,stage){
    var states=p.getStates(),serial=states.getNumber('h10_effect_serial')+1;
    states.setNumber('h10_effect_serial',serial);
    var token=r.id+':'+serial+':'+stage;
    states.setString('h10_effect',token);return token;
}
```
