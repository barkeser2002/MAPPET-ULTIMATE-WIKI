# IScriptEvent.cancelScheduled

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean cancelScheduled(int handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Henüz çalışmamış zamanlanmış işi iptal eder. Parametre, `scheduleScript` çağrısının döndürdüğü sayıdır. İş hâlâ bekliyorsa ve silindiyse `true` döner.

## Örnek

```javascript
function main(c)
{
    var is = c.scheduleScript(200, function (c) { c.send("Süre doldu!"); });

    // Vazgeçildi
    if (c.cancelScheduled(is)) c.send("İptal edildi.");
}
```

Ayrıca bak: [Yeni sürüm: zamanlama](../../yenilikler/script/zamanlama-3.md)
