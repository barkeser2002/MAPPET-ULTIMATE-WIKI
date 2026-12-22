# ScriptVector.toArrayString

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String toArrayString()
```

`[x, y, z]` biçiminde metin döndürür. Günlük ve hata ayıklama için kullanışlıdır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().send(c.getSubject().getPosition().toArrayString());
}
```
