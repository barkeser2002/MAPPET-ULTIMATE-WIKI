# IScriptEntity.getHelmet

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getHelmet()
```

Başlık yuvasındaki eşya yığınını döndürür. Özel kask takan oyuncuyu tanımak için kullanılır.

Dönen yığın kopyadır; değişikliği uygulamak için `setHelmet` ile geri koy. Canlı olmayan varlıkta `null` gelir.

## Örnek

```javascript
function main(c)
{
    var kask = c.getSubject().getHelmet();

    if (String(kask.getDisplayName()) === "Gece Maskesi") c.getSubject().sendActionBar("Maske etkin");
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
