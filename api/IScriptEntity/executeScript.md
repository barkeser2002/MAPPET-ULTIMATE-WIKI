# IScriptEntity.executeScript

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void executeScript(String scriptName)
void executeScript(String scriptName, String function)
void executeScript(String scriptName, String function, Object... args)
```

Bu varlık özne olacak biçimde başka bir script çalıştırır. Fonksiyon verilmezse `main` çalışır.

Ek argüman verirsen fonksiyona **yalnızca** o argümanlar gider; `c` kendiliğinden eklenmez, gerekiyorsa ilk argüman olarak sen ver.

## Örnek

```javascript
// Script "odul":  function ver(c, miktar) { c.getSubject().send("+" + miktar); }
function main(c)
{
    c.getSubject().executeScript("odul", "ver", c, 50);
}
```
