# IMappetTrigger: giriş

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Sunucu ayarlarındaki ya da Forge ayarlarındaki tek bir tetik (tetikleyici). `add...` yöntemleri bir JS nesnesi ya da NBT alır.

Nasıl alınır: `c.getServer().getSettings().getTrigger("player_login")`, `getForgeTrigger("...")`

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    giris.addCommand({key: "selam", command: "/tell @s Hoş geldin"});
    giris.addState({key: "sayac", state: "giris_sayisi", mode: "add", value: 1, target: "subject"});

    giris.update("selam", {command: "/tell @s Yeniden hoş geldin", frequency: 3});

    if (giris.has("eski_adim")) giris.remove("eski_adim");
}
```
