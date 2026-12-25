# IMappetServerSettings.getTriggers

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getTriggers()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Sunucu tetiklerinin adlarını paneldeki sırayla döndürür: `player_login`, `block_break` gibi. 30 tetik vardır.

## Örnek

```javascript
function main(c)
{
    var adlar = c.getServer().getSettings().getTriggers();

    for (var i = 0; i < adlar.size(); i++)
    {
        c.send(adlar.get(i));
    }
}
```

Ayrıca bak: [Kopya kâğıdı: tetikleyiciler](../../kopya-kagidi/tetikleyiciler.md)
