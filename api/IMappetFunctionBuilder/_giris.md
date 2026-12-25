# IMappetFunctionBuilder: giriş

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Paneldeki görsel fonksiyonları kuran nesne. [IMappetEventBuilder](../IMappetEventBuilder/index.md) içindeki bütün adımlar burada da vardır.

Nasıl alınır: `mappet.createFunctionBuilder()`

```javascript
function main(c)
{
    c.getServer().getFunctions().set("puan", mappet.createFunctionBuilder()
        .description("Seviyeye göre puan")
        .inputs("seviye")
        .setVariable("taban", "seviye * 10")
        .returnValue("taban + 5"));

    c.send("Puan: " + c.executeFunction("puan", "{seviye: 4}")); // 45
}
```
