# IScriptStorage.getNumber

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getNumber(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Değeri sayı olarak döndürür; yoksa ya da sayı değilse 0.

## Örnek

```javascript
function main(c)
{
    var depo = c.getStorage();

    depo.set("calisma", depo.getNumber("calisma") + 1);
    c.getSubject().send("Bu script " + depo.getNumber("calisma") + " kez çalıştı.");
}
```
