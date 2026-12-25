# IMappetServerSettings.areForgeTriggersEnabled

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean areForgeTriggersEnabled()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Forge tetikleri açık mı, söyler. Mappet ayarındaki `enable_forge_triggers` seçeneğidir; varsayılanı kapalıdır.

Script bu ayarı açamaz. Kapalıyken de adım eklenir; adımlar, ayar açılana kadar bekler.

## Örnek

```javascript
function main(c)
{
    if (!c.getServer().getSettings().areForgeTriggersEnabled())
    {
        c.send("Forge tetikleri kapalı: Mappet ayarından enable_forge_triggers seçeneğini aç.");
    }
}
```
