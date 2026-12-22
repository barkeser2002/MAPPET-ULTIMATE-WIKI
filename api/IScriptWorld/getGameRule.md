# IScriptWorld.getGameRule

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object getGameRule(String gameRule)
```

Oyun kuralının değerini döndürür: `true`/`false`, sayı ya da metin. Kural yoksa hata oluşur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().send("Envanter korunur: " + c.getWorld().getGameRule("keepInventory"));
}
```
