# KaranlikPortalPolat.js — komutuCalistir() (satır 413)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Komutu çalıştırır. Sunucu yetkisiyle çalıştırılırsa "@s" oyuncunun adıyla
// değiştirilir; böylece /execute ve /warp gibi yetki isteyen komutlar da çalışır.
function komutuCalistir(c, p, komut)
{
    // Oyuncuya ışınlanma portalı: komut yerine { tp: "oyuncuAdi" } nesnesi gelir
    if (typeof komut === "object")
    {
        if (komut.tp !== undefined) return oyuncuyaIsinla(c, p, komut.tp);

        // Kişisel buton: komut oyuncunun KENDİ yetkisiyle çalışır (sunucu yetkisi verilmez)
        p.executeCommand(String(komut.cmd).replace(/^\/+/, ""));

        return true;
    }

    var ad = String(p.getName());

    if (SUNUCU_OLARAK_CALISTIR)
    {
        var hazir = String(komut).replace(/@s(?![A-Za-z0-9_])/g, ad);
        var sonuc = c.executeCommand(hazir);

        if (DEBUG) p.send("§e[portal] komut: " + hazir + " -> sonuç " + sonuc);
    }
    else
    {
        p.executeCommand(komut);
    }

    return true;
}
```
