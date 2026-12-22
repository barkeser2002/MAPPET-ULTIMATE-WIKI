# IScriptPlayer.getQuests

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetQuests getQuests()
```

Oyuncunun görev listesini ([IMappetQuests](../IMappetQuests/index.md)) döndürür.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getQuests().has("kayip_yuzuk")) c.getSubject().send("Yüzüğü bulmalısın.");
}
```
