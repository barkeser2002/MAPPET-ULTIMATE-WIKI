# IMappetTrigger.list

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<INBTCompound> list()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Tetikteki bütün adımları çalışma sırasıyla, NBT olarak döndürür. Panelden eklenenler de listededir.

`Type` adımın türüdür. Scriptin eklediği adımlarda ayrıca `ScriptKey` (adı) ve `ScriptSource` (ekleyen script) vardır.

## Örnek

```javascript
function main(c)
{
    var adimlar = c.getServer().getSettings().getTrigger("player_login").list();

    for (var i = 0; i < adimlar.size(); i++)
    {
        var adim = adimlar.get(i);

        c.send(adim.getString("Type") + " " + (adim.getString("ScriptKey") || "(panelden)"));
    }
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
