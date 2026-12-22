# knullarmy.js — getArmy() (satır 85)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function getArmy(name)
{
    if (!armies[name]) armies[name] = newArmy();

    return armies[name];
}
```
