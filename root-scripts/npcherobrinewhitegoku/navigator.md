# npcherobrinewhitegoku.js — navigator() (satır 530)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function navigator(npc) {
    var entity = npc.getMappetNpc();
    return typeof entity.getNavigator === "function"
        ? entity.getNavigator() : entity.func_70661_as();
}
```
