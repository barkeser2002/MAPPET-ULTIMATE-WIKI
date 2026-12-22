# IScriptItemStack.setDisplayName

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDisplayName(String name)
```

Görünen adı değiştirir. Renk için `§` kodu kullan.

## Örnek

```javascript
function main(c)
{
    var asa = mappet.createItem("minecraft:blaze_rod");

    asa.setDisplayName("§6Ateş Asası");
    asa.addLore("§7Sağ tık: alev topu");
    c.getSubject().giveItem(asa);
}
```
