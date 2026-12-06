# IScriptEntity.getStates

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

getStates()

IMappetStates Get entity's states (if it has some, only players and NPCs have states).

Returns: entity's states, or null if this entity doesn't have states.

Örnek (Javadoc):

```javascript
function main(c)
{
    var states = c.getSubject().getStates()
    states.add("run", 1)

    c.send("state run: §6"+states.getNumber("run"))
}
```

Scriptte kullanım: dovus.js → [main()](../../root-scripts/dovus/main.md), [iptal()](../../root-scripts/dovus/iptal.md), [dovusBaslat()](../../root-scripts/dovus/dovusBaslat.md)
