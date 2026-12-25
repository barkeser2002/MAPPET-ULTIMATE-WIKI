# IMappetServerSettings.getForgeTrigger

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger getForgeTrigger(String event)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bir Forge olayının tetiğini döndürür. Olay, ilk adım eklenince Forge ayarlarındaki listeye girer.

- Tam sınıf adını yaz; iç sınıf nokta ya da `$` ile yazılır
- Varlık olaylarında özne olayın varlığıdır: `c.getSubject()`. Olayın kendisi `c.getValue("event")` ile alınır
- Böyle bir olay yoksa hata verir. `CommandEvent` kabul edilmez, yerine `player_command` tetiğini kullan
- Adımlar yalnız `enable_forge_triggers` ayarı açıkken çalışır; bkz. `areForgeTriggersEnabled`

## Örnek

```javascript
// "zipla" adıyla kaydet
function main(c)
{
    c.getServer().getSettings()
        .getForgeTrigger("net.minecraftforge.event.entity.living.LivingEvent.LivingJumpEvent")
        .addScript({key: "zipla", script: "zipla", "function": "zipladi"});
}

function zipladi(c)
{
    if (c.getSubject().isPlayer()) c.getSubject().send("Zıpladın!");
}
```

Ayrıca bak: [IMappetTrigger](../IMappetTrigger/index.md)
