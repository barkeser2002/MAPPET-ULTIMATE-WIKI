# IMappetQuests.decline

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean decline(String id)
```

Görevi ödül vermeden listeden siler. Görev listede yoksa `false` döner.

## Örnek (özgün Javadoc)

```javascript
if (c.getSubject().getQuests().decline("important_quest"))
{
    c.getSubject().send("You failed the objective... you'll need to retake quest  !");
}
```
