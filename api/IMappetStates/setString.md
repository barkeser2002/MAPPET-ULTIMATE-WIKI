# IMappetStates.setString

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setString(String id, String value)
```

Metin değeri yazar; state yoksa oluşturur. Nesne ya da liste saklamak için `JSON.stringify` ile metne çevir.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();
    var ev = { x: 10, y: 64, z: -5 };

    st.setString("ev", JSON.stringify(ev));

    var okunan = JSON.parse(st.getString("ev"));
    c.getSubject().send("Ev: " + okunan.x + ", " + okunan.y + ", " + okunan.z);
}
```

Ayrıca bak: [JSON ile saklama](../../rehberler/veri-saklama/index.md)
