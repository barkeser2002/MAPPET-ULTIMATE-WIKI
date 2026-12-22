# NPCPolat.js — komutHandler() (satır 2965)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function komutHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last === "beyaz")
    {
        beyazEkraniAc(c);

        return;
    }

    if (last === "takip" || last === "dur" || last === "asker" || last === "rahat")
    {
        komutCalistir(c, last, "");
    }
    else if (last === "saldir")
    {
        komutCalistir(c, "saldir", String(data.getString("hedef")));
    }
    else if (last === "koruma")
    {
        komutCalistir(c, data.getBoolean("koruma") ? "koruma" : "koruma_kapat", "");
    }
}
```
