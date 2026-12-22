# IMappetQuests.complete

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean complete(String id)
```

Görevi bitirir, ödülünü verir ve listeden çıkarır. Şartların tamamlanıp tamamlanmadığına **bakmaz**; önce `isComplete` ile denetle. Görev listede yoksa `false` döner.

## Örnek

```javascript
function main(c)
{
    var gorevler = c.getSubject().getQuests();

    if (gorevler.isComplete("ilk_gorev")) gorevler.complete("ilk_gorev");
    else c.getSubject().send("Görev henüz bitmedi.");
}
```
