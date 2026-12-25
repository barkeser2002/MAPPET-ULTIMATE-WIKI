# IMappetServerSettings: giriş

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Sunucu ayarlarındaki tetikler (tetikleyiciler) ve Forge tetikleri. Adım eklemek için önce buradan tetiği ([IMappetTrigger](../IMappetTrigger/index.md)) al.

Nasıl alınır: `c.getServer().getSettings()`

```javascript
// "kurulum" adıyla kaydet ve paneldeki "Sunucu: yüklendi" tetiğine bağla
function main(c)
{
    var ayar = c.getServer().getSettings();

    ayar.getTrigger("player_chat").addScript({
        key: "sohbet",
        script: "kurulum",
        "function": "sohbet",
        data: {komut: "!puan"}
    });
}

function sohbet(c)
{
    if (c.getValue("message") == c.getValue("komut"))
    {
        c.cancel();
        c.getSubject().send("Puanın: " + c.getSubject().getStates().getNumber("puan"));
    }
}
```
