# IMappetStates.getString

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getString(String id)
```

Metin değerini döndürür. State yoksa ya da değeri sayıysa boş metin gelir.

## Örnek

```javascript
function main(c)
{
    var meslek = c.getSubject().getStates().getString("meslek");

    c.getSubject().send(meslek ? "Mesleğin: " + meslek : "Henüz mesleğin yok.");
}
```
