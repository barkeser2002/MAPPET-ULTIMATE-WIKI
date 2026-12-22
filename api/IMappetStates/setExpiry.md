# IMappetStates.setExpiry

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setExpiry(String id, double seconds)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

State'e saniye cinsinden ömür verir; süre dolunca state kendiliğinden silinir. `0` ya da daha küçük değer süreyi kaldırır. Değeri sonradan yeniden yazmak süreyi değiştirmez; sunucu kapalıyken de süre işler.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();

    if (st.has("bekleme.odul"))
    {
        c.getSubject().send("Kalan: " + Math.ceil(st.getExpiry("bekleme.odul")) + " sn");
        return;
    }

    st.setNumber("bekleme.odul", 1);
    st.setExpiry("bekleme.odul", 600); // 10 dakika
}
```

Ayrıca bak: [Yeni sürüm: süreli durumlar](../../yenilikler/script/sureli-durumlar.md)
