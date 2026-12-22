# knullarmy.js — soldierNBT() (satır 415)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ASKER ÜRETİMİ
// ---------------------------------------------------------------------
function soldierNBT(type, owner)
{
    var t = TYPES[type];

    return '{CustomName:"' + t.name + '",CustomNameVisible:' + (t.show ? 1 : 0) + 'b,'
        + 'Tags:["knull_army","kown_' + owner + '"],'
        + 'PersistenceRequired:1b,CanPickUpLoot:0b,DeathLootTable:"minecraft:empty",Health:' + t.hp + 'f,'
        + 'Attributes:[{Name:"generic.maxHealth",Base:' + t.hp + 'd},{Name:"generic.movementSpeed",Base:' + t.speed + 'd},'
        + '{Name:"generic.attackDamage",Base:' + t.dmg + 'd},{Name:"generic.followRange",Base:48d},'
        + '{Name:"generic.knockbackResistance",Base:' + t.kb + 'd}],'
        + 'HandItems:[{id:"minecraft:' + t.weapon + '",Count:1b,tag:{display:{Name:"\u00a74All-Black Par\u00e7as\u0131"}}},{}],'
        + 'HandDropChances:[0.0f,0.0f],'
        + 'ArmorItems:[' + t.boots + ',' + t.legs + ',' + t.chest + ',' + t.head + '],'
        + 'ArmorDropChances:[0.0f,0.0f,0.0f,0.0f],'
        + 'ActiveEffects:[{Id:11b,Amplifier:3b,Duration:80,ShowParticles:0b},{Id:12b,Amplifier:0b,Duration:999999,ShowParticles:0b}]}';
}
```
