# ezoic_radyasyon.js — kacis_klonu() (satır 328)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kacis_klonu-2.md)

```javascript
function kacis_klonu(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var pos = player.getPosition();
    var world = c.getWorld();
    
    var npc = world.spawnNpc("default", pos.x, pos.y, pos.z);
    if (!npc) {
        player.send("§cKaçış klonu oluşturulamadı!");
        return;
    }
    
    var morph = player.getMorph();
    if (morph) {
        npc.setMorph(morph);
    } else {
        npc.setMorph(mappet.createMorph('{Name:"blockbuster.alex",Skin:"' + player.getSkin() + '"}'));
    }
    
    var keys = player.getStates().keys();
    for each (var key in keys) {
        if (player.getStates().isNumber(key)) {
            npc.getStates().setNumber(key, player.getStates().getNumber(key));
        } else if (player.getStates().isString(key)) {
            npc.getStates().setString(key, player.getStates().getString(key));
        }
    }
    
    player.getStates().clear();
    player.clearAllRepeatingCommands();
    try { player.closeUI(); } catch(e) {}
    try { player.closeAllHUD(); } catch(e) {}
    
    world.spawnParticles("explosion", false, pos.x, pos.y+1, pos.z, 20, 0.5, 1, 0.5, 0.1);
    
    var angle = Math.random() * Math.PI * 2;
    var distance = 10 + Math.random() * 10;
    var rx = Math.cos(angle) * distance;
    var rz = Math.sin(angle) * distance;
    
    var newX = pos.x + rx;
    var newZ = pos.z + rz;
    var newY = pos.y + 20;
    
    var foundY = pos.y + 5;
    for (var i = 0; i < 40; i++) {
        var checkY = newY - i;
        var state = world.getBlockState(Math.floor(newX), Math.floor(checkY), Math.floor(newZ));
```
