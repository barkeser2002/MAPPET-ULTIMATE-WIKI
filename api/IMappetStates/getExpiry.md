# IMappetStates.getExpiry

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getExpiry(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

State'in kalan süresini saniye olarak döndürür; süresi yoksa ya da dolmuşsa 0.

## Örnek

```javascript
function main(c)
{
    var kalan = c.getServer().getStates().getExpiry("etkinlik");

    if (kalan > 0) c.send("Etkinliğin bitmesine " + Math.ceil(kalan) + " saniye var.");
}
```

Ayrıca bak: [Yeni sürüm: süreli durumlar](../../yenilikler/script/sureli-durumlar-2.md)
