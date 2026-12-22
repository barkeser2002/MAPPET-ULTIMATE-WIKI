# IScriptItemStack.add

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void add(int amount)
```

Adedi artırır; eksi sayı azaltır. 0'a inerse yığın boşalır. En çok 127 olur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().getMainItem().add(-1); // bir tane harca
}
```

Ayrıca bak: [Eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)
