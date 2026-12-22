# TelsizByPolat.js — durumKaydet() (satır 334)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumKaydet(p, tur, karsi)
{
    var d = p.getStates();

    d.setString("wp_tur", tur);
    d.setString("wp_karsi", String(karsi));
    d.setNumber("wp_acik", 1);
}
```
