# IScriptServer.getHotkeys

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<Integer> getHotkeys()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sunucu ayarlarında tetikleyici atanmış tuşların kodlarını liste olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var s = c.getServer();
    var tuslar = s.getHotkeys();

    for (var i = 0; i < tuslar.size(); i++)
    {
        print(tuslar.get(i) + ": " + s.getHotkeyScript(tuslar.get(i)));
    }
}
```

Ayrıca bak: [Örnek kullanım: tusOku()](../../root-scripts/doom/tusOku.md)
