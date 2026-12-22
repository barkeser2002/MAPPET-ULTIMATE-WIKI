# IScriptFactory.get

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object get(String key)
```

Scriptler arası ortak bellekten değer okur; yoksa `null`.

## Örnek

```javascript
function main(c)
{
    var sayac = mappet.get("acilis_sayaci") || 0;

    c.send("Sayaç: " + sayac);
}
```
