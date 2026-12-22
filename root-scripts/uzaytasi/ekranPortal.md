# uzaytasi.js — ekranPortal() (satır 1870)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranPortal(B)
{
    var sub = altSekmeler(B, [["olustur", "Oluştur"], ["aktif", "Aktif Portallar"]], 34);

    if (sub === "olustur") portalOlustur(B);
    else portalAktif(B);
}
```
