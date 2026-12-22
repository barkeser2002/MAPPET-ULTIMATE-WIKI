# IScriptEntity.getMinecraftEntity

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Entity getMinecraftEntity()
```

Ham Minecraft varlığını döndürür. Alan ve yöntem adları karışıktır (SRG); Mappet API'si yetmediğinde kullanılır.

## Örnek

```javascript
function main(c)
{
    var ham = c.getSubject().getMinecraftEntity();

    // field_70172_ad: hasar sonrası dokunulmazlık süresi
    ham.field_70172_ad = 0;
}
```

Ayrıca bak: [Java sınıfları ve oyun nesneleri](../../rehberler/java/index.md)
