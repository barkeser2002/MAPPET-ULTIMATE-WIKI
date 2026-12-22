# IScriptFactory.style

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String style(String... codes)
```

Renk ve biçim adlarını Minecraft biçim kodlarına (`§...`) çevirir. Bilinmeyen ad atlanır.

Renkler: `black`, `dark_blue`, `dark_green`, `dark_aqua`, `dark_red`, `dark_purple`, `gold`, `gray`, `dark_gray`, `blue`, `green`, `aqua`, `red`, `light_purple`, `yellow`, `white`. Biçimler: `obfuscated`, `bold`, `strikethrough`, `underline`, `italic`, `reset`.

## Örnek

```javascript
function main(c)
{
    c.send(mappet.style("gold", "bold") + "Hazine bulundu!" + mappet.style("reset") + " Tebrikler.");
}
```
