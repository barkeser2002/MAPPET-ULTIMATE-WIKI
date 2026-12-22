# cekim_kuyusu.js — damage() (satır 250)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function damage(entity, amount)
{
    try
    {
        var hp = entity.getHp();
        entity.setHp(hp - amount);
    }
    catch (e) {}
}
```
