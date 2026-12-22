# knullarmy.js — disband() (satır 761)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function disband(c, s, a)
{
    var list = soldiersOf(c, s.getName());

    if (list.length === 0 && !a.ritual) return "[7Dağıtılacak ordu yok.";

    for (var i = 0; i < list.length; i++) fade(list[i]);

    a.ritual = null;
    a.dragon = null;
    a.focus = null;
    a.size = 0;

    snd(s, "entity.ghast.scream", 0.3, 0.5, 20);

    return "[7Ordu karanlığa geri döndü (" + list.length + " asker).";
}
```
