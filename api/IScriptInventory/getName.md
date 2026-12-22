# IScriptInventory.getName

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getName()
```

Envanterin adını döndürür. Yalnızca adlandırılabilen envanterlerde (sandık gibi) anlamlıdır.

Özel ad yoksa `container.chest` gibi bir çeviri anahtarı döner; önce `hasCustomName()` ile denetle.

## Örnek

```javascript
function main(c)
{
    var sandik = c.getWorld().getInventory(100, 64, 200);

    if (sandik && sandik.hasCustomName()) c.getSubject().send("Sandık: " + sandik.getName());
}
```
