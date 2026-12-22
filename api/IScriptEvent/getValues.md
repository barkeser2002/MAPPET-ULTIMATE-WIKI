# IScriptEvent.getValues

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Map<String,Object> getValues()
```

Olayın taşıdığı bütün ek değerleri Java `Map` olarak döndürür. Bir tetikleyicinin hangi değerleri gönderdiğini görmek için yazdırmak en kolay yoldur.

## Örnek

```javascript
function main(c)
{
    var it = c.getValues().keySet().iterator();

    while (it.hasNext())
    {
        var ad = it.next();
        print(ad + " = " + c.getValue(ad));
    }
}
```
