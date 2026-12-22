# IScriptEntity.remove

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void remove()
```

Varlığı ölüm efekti ve eşya düşmesi olmadan yok eder. Oyuncuda kullanma.

## Örnek

```javascript
function main(c)
{
    var eskiler = c.getServer().getEntities("@e[type=armor_stand,name=hologram]");

    for (var i = 0; i < eskiler.size(); i++) eskiler.get(i).remove();
}
```
