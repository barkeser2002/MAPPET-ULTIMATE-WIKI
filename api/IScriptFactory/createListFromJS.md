# IScriptFactory.createListFromJS

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTList createListFromJS(Object jsObject)
```

JavaScript dizisini NBT listesine çevirir. Tür kuralları [`createCompoundFromJS`](createCompoundFromJS.md) ile aynıdır.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createListFromJS(["elma", "armut", "kiraz"]);

    c.getSubject().send(liste.stringify());
}
```

Ayrıca bak: [INBTList](../INBTList/index.md)
