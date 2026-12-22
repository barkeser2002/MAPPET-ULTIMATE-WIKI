# NPCPolat.js — yetkiVar() (satır 155)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Scripti kullanabilir mi? = (sahip ya da yetkili) VE şifreyi bir kez girmiş
// (script boyunca yetki kontrolleri bunu kullanır, bu yüzden şifresiz hiçbir şey çalışmaz)
function yetkiVar(c, player)
{
    return yetkiTemel(c, player) && sifreOnayli(c, player);
}
```
