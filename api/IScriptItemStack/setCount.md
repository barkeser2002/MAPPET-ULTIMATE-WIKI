# IScriptItemStack.setCount

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setCount(int count)
```

Adedi ayarlar; 0 yığını boşaltır. Eldeki eşyayı harcamak için kullanılır. En çok 127 olur.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    esya.setCount(esya.getCount() - 1);
}
```
