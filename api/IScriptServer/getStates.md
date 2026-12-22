# IScriptServer.getStates

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetStates getStates()
```

Sunucu geneli state'leri ([IMappetStates](../IMappetStates/index.md)) döndürür. Bütün oyuncular ve scriptler aynı değerleri görür.

## Örnek

```javascript
function main(c)
{
    var toplam = c.getServer().getStates().add("toplam_ziyaret", 1);

    c.send("Toplam ziyaret: " + toplam);
}
```
