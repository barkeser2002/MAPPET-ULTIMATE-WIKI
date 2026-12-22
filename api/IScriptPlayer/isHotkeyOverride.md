# IScriptPlayer.isHotkeyOverride

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isHotkeyOverride()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuş bypass'ının sunucu tarafında açık olup olmadığını söyler. Oyuncu bu özelliği kendi ayarından kapatmış olabilir; bu durum buradan görünmez.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().isHotkeyOverride()) c.getSubject().sendActionBar("Yetenek modu açık");
}
```

Ayrıca bak: [Yeni sürüm: tuş bypass](../../yenilikler/script/tus-bypass-2.md)
