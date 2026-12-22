# IScriptEntity.setRotations

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setRotations(float pitch, float yaw, float yawHead)
```

Varlığı verilen açılara çevirir. Sıra **pitch, yaw, baş yaw**'dır; pitch eksi değerde yukarı bakar.

## Örnek

```javascript
function main(c)
{
    // Arkasını döndür
    var s = c.getSubject();
    var r = s.getRotations();

    s.setRotations(r.x, r.y + 180, r.z + 180);
}
```

Ayrıca bak: [Baktırma](../../rehberler/hareket/baktirma.md)
