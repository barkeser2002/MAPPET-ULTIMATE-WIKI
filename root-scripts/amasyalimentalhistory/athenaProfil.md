# amasyalimentalhistory.js — athenaProfil() (satır 577)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ENTEGRASYONLAR: Athena RP + Mappet görevleri
// ---------------------------------------------------------------------
function athenaProfil(c, ad)
{
    if (!AYAR.athena) return null;

    return jparse(SS(c).getString("ar_pro_" + lc(ad)), null);
}
```
