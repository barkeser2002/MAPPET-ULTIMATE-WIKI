# IScriptInventory.setName

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setName(String name)
```

Adlandırılabilen envanterin (sandık gibi) adını değiştirir; diğerlerinde etkisizdir.

## Örnek

```javascript
function main(c)
{
    var sandik = c.getWorld().getInventory(100, 64, 200);

    if (sandik) sandik.setName("Hazine");
}
```
