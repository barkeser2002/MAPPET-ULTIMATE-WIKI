# HologramMenu.js — handler() (satır 232)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var player = c.getSubject();
    if (!player || !yetkiliMi(player)) return;

    var ctx = player.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();

    if (last === "kapat") { player.closeUI(); return; }

    if (last === "click")
    {
        var data = ctx.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        // Buton tıklama alanları — her butonun x aralığı
        var btnW = 108;
        var btnH = 265;
        var btnY = 65;
        var gap = 8;
        var startX = 8;

        for (var i = 0; i < 6; i++)
        {
            var bx = startX + i * (btnW + gap);
            if (mx >= bx && mx <= bx + btnW && my >= btnY && my <= btnY + btnH)
            {
                tiklandi(c, player, i);
                return;
            }
        }
    }
}
```
