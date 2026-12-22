# IScriptPlayer.getAthenaUI

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIContext getAthenaUI()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Son açılan Athena tuvalinin bağlamını ([IAthenaUIContext](../IAthenaUIContext/index.md)) döndürür; hiç açılmadıysa `null`.

## Örnek

```javascript
function main(c)
{
    var ui = c.getSubject().getAthenaUI();

    if (ui && !ui.isClosed()) ui.text("skor", "Skor: 10");
}
```

Ayrıca bak: [Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar-2.md)
