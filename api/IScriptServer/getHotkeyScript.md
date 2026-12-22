# IScriptServer.getHotkeyScript

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getHotkeyScript(int keycode)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuşa bağlı scriptin adını döndürür. Tuşta script yoksa sonuç boş ya da `null` olabilir; `String(... || "")` ile sar.

## Örnek

```javascript
function main(c)
{
    var script = String(c.getServer().getHotkeyScript(34) || ""); // 34 = G

    c.getSubject().send(script ? "G tuşu: " + script : "G tuşu boş.");
}
```

Ayrıca bak: [Örnek kullanım: tusOku()](../../root-scripts/doom/tusOku.md)
