# IScriptEntity.lockPosition

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void lockPosition(double x, double y, double z)
```

Varlığı verilen noktada tutar; `unlockPosition` çağrılana kadar yerinden ayrılamaz. Kilit varlığa kaydedildiği için scriptin hata vermesi kilidi açmaz: açma yolunu mutlaka ekle.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();

    s.lockPosition(pos.x, pos.y, pos.z);
    c.scheduleScript(60, function (c) { c.getSubject().unlockPosition(); });
}
```

Ayrıca bak: [Dondurma](../../rehberler/hareket/dondurma.md)
