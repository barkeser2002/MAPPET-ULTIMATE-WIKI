# IScriptEntity.getStates

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetStates getStates()
```

Varlığın state'lerini ([IMappetStates](../IMappetStates/index.md)) döndürür. Yalnızca oyuncu ve NPC'lerde vardır; diğerlerinde `null`.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();

    if (st) st.add("tiklama", 1);
}
```
