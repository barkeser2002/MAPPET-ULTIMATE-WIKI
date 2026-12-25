# IMappetContent: giriş

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Paneldeki bir içerik türünün tamamı: event, fonksiyon, arayüz, HUD, diyalog ya da video. Altı türde de yöntemler aynıdır.

Nasıl alınır: `c.getServer().getEvents()`, `getFunctions()`, `getUIs()`, `getHUDs()`, `getDialogues()`, `getVideos()`

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    events.createFolder("gorev");
    events.set("gorev/basla", mappet.createEventBuilder().command("/say Görev başladı"));

    if (!events.has("gorev/yedek"))
    {
        events.copy("gorev/basla", "gorev/yedek");
    }

    c.send(events.keys("gorev").size() + " görev eventi var");
}
```
