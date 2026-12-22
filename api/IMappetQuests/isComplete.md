# IMappetQuests.isComplete

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isComplete(String id)
```

Görevin şartları tamamlandı mı, söyler. Görev listede yoksa `false`.

## Örnek

```javascript
function main(c)
{
    var gorevler = c.getSubject().getQuests();

    if (gorevler.isComplete("kayip_yuzuk")) gorevler.complete("kayip_yuzuk");
}
```
