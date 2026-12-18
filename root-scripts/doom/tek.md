# doom.js — tek() (satır 3175)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------------
//  TETIKLEYICILERE BAGLANAN FONKSIYONLAR  (script = doom, fonksiyon = asagidaki adlar)
// ---------------------------------------------------------------------------
function tek(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    kullan(c, p, yetBul(id), basildi(c));
}
```
