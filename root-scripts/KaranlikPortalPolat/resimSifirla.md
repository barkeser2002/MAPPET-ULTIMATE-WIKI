# KaranlikPortalPolat.js — resimSifirla() (satır 1421)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimSifirla(c, p)
{
    p.getStates().setString(K_RESIM, "");
    p.send("§e[Portal] Portal resmin varsayılana döndü.");
    resimEkraniAc(c, p);
}
```
