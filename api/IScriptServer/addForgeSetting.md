# IScriptServer.addForgeSetting

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addForgeSetting(String event, Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Forge olayına tek adım ekler. `getSettings().getForgeTrigger(sınıf).add(alanlar)` için kısa yoldur.

Adım yalnız `enable_forge_triggers` ayarı açıkken çalışır; varsayılanı kapalıdır ve script açamaz. Tam sınıf adı kuralları [getForgeTrigger](../IMappetServerSettings/getForgeTrigger.md) sayfasındadır.

## Örnek

```javascript
// "zipla" adıyla kaydet
function main(c)
{
    c.getServer().addForgeSetting("net.minecraftforge.event.entity.living.LivingEvent.LivingJumpEvent", {
        type: "script",
        key: "zipla",
        script: "zipla",
        "function": "zipladi"
    });
}

function zipladi(c)
{
    if (c.getSubject().isPlayer()) c.getSubject().send("Zıpladın!");
}
```
