# IScriptPlayer.setSpawnPoint

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setSpawnPoint(double x, double y, double z)
```

Oyuncunun yeniden doğma noktasını ayarlar.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    c.getSubject().setSpawnPoint(pos.x, pos.y, pos.z);
    c.getSubject().send("Kayıt noktası alındı.");
}
```

Ayrıca bak: [Ölüm ve doğma](../../rehberler/hasar/olum-ve-dogma.md)
