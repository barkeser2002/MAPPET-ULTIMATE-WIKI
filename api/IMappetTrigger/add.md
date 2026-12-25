# IMappetTrigger.add

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger add(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Türünü `type` alanıyla söylediğin adımı ekler. Türe özel yöntemle aynı işi yapar.

Türler: `script`, `event`, `dialogue`, `command`, `sound`, `voice_audio`, `state`, `item`, `morph`. Alanları kendi `add...` yönteminin sayfasındadır.

Kısa yolları: [`addServerSetting`](../IScriptServer/addServerSetting.md) ve [`addForgeSetting`](../IScriptServer/addForgeSetting.md).

## Örnek

```javascript
function main(c)
{
    var adimlar = [
        {type: "command", key: "selam", command: "/tell @s Hoş geldin"},
        {type: "state", key: "sayac", state: "giris", mode: "add", value: 1}
    ];
    var giris = c.getServer().getSettings().getTrigger("player_login");

    for (var i = 0; i < adimlar.length; i++)
    {
        giris.add(adimlar[i]);
    }
}
```
