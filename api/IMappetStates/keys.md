# IMappetStates.keys

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Set<String> keys()
```

Bütün state kimliklerini Java `Set` olarak döndürür.

Küme canlıdır: gezerken state ekler ya da silersen hata oluşur; toplu silme için `resetMasked` kullan.

## Örnek

```javascript
function main(c)
{
    var it = c.getSubject().getStates().keys().iterator();

    while (it.hasNext()) print(it.next());
}
```
