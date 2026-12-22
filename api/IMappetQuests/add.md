# IMappetQuests.add

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean add(String id)
```

Görevi oyuncuya verir. Oyuncuda zaten varsa ya da görev tanımlı değilse `false` döner.

## Örnek

```javascript
function main(c)
{
    var gorevler = c.getSubject().getQuests();

    if (gorevler.add("kayip_yuzuk")) c.getSubject().send("Yeni görev alındı!");
}
```
