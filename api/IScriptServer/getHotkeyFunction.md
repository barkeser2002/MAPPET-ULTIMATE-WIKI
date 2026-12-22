# IScriptServer.getHotkeyFunction

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getHotkeyFunction(int keycode)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuşa bağlı fonksiyonun adını döndürür. Boş sonuca karşı `getHotkeyScript` gibi sar.

## Örnek

```javascript
function main(c)
{
    print(String(c.getServer().getHotkeyFunction(34) || "")); // 34 = G
}
```

Ayrıca bak: [Örnek kullanım: tusOku()](../../root-scripts/doom/tusOku.md)
