# IMappetQuests.has

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String id)
```

Oyuncunun listesinde bu görev var mı, söyler.

## Örnek (özgün Javadoc)

```javascript
if (c.getSubject().getQuests().has("important_quest"))
{
    // § is section symbol
    c.getSubject().send("You can't do this until you finish §6Important quest§r!");
}
```
