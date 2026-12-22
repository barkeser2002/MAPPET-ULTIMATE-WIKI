# TelekineziByPolat.js — telekineziAcikMi() (satır 270)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Acik/kapali bayragi: sunucu genel state'inde, UUID anahtarli ---
// (oyuncu oyundan cikmis olsa bile guvenle yazilabilsin diye)
function telekineziAcikMi(c, uuid)
{
    var s = c.getServer().getStates();
    return s.has("telekinezi_acik_" + uuid) && s.getNumber("telekinezi_acik_" + uuid) === 1;
}
```
