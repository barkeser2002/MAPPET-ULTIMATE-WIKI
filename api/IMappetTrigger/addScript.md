# IMappetTrigger.addScript

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addScript(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bir scriptin fonksiyonunu çalıştıran adım ekler.

- `script` (zorunlu): scriptin adı; script kayıtlı olmalı
- `function`: fonksiyon; yazılmazsa `main`. Anahtarı tırnak içinde yaz: `"function"`
- `data`: fonksiyona giden değerler; `c.getValue("...")` ile okunur. Sayı, metin ve boolean olur

## Örnek

```javascript
// "selam" adıyla kaydet
function main(c)
{
    c.getServer().getSettings().getTrigger("player_login").addScript({
        key: "selam",
        script: "selam",
        "function": "giris",
        data: {altin: 10}
    });
}

function giris(c)
{
    c.getSubject().send("Hoş geldin, " + c.getValue("altin") + " altının var");
}
```
