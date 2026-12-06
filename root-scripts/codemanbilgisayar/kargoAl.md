# codemanbilgisayar.js — kargoAl() (satır 985)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// el esyasini kargoya cevir (gonderim aninda)
function kargoAl(p) {
    try {
        var st = p.getMainItem();
        if (!st || st.isEmpty()) return null;
        var k = {
            nbt: String(st.serialize().stringify()),
            ad: str(st.getDisplayName()),
            adet: Number(st.getCount()),
            alindi: false
        };
        p.setMainItem(mappet.createItem("minecraft:air"));
        return k;
    } catch (e) { return null; }
}
```
