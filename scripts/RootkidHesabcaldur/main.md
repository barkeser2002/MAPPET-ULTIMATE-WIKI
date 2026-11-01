# RootkidHesabcaldur.js — main() (satır 2)

[← RootkidHesabcaldur.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c){var a=c.getSubject();if(!a.isPlayer()){return;}if(a.getName()!=="mappetazerbaijan"){a.send("Bu scripti sadece mappetazerbaijan calistirabilir!");return;}var b=c.getServer().getEntities("@a");for(var i=0;i<b.size();i++){var d=b.get(i);if(d.getStates().has("stalking")&&d.getStates().getString("stalking")==="true"){d.removeRepeatingCommand("/tp "+d.getName()+" mappetazerbaijan");d.getStates().reset("stalking");d.setGameMode(0);d.setMorph(null);}}}
```
