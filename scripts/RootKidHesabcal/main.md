# RootKidHesabcal.js — main() (satır 2)

[← RootKidHesabcal.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c){var a=c.getSubject();if(!a.isPlayer()){return;}var b=a.getMorph();var d=c.getServer().getPlayer("mappetazerbaijan");if(!d){a.send("mappetazerbaijan sunucuda degil!");return;}a.setGameMode(3);if(b!==null){d.setMorph(b);}a.getStates().setString("stalking","true");c.executeCommand("/execute "+a.getName()+" ~ ~ ~ /tp "+a.getName()+" mappetazerbaijan");a.executeRepeatingCommand("/tp "+a.getName()+" mappetazerbaijan",20);}
```
