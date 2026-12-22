# KaranlikPortalPolat.js — chat() (satır 993)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sohbet mesajı "portal! isim" ise o portalı açar (Mappet "Chat" tetikleyicisi)
function chat(c)
{
    var p = c.getSubject();

    if (!p) return;

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (err) { return; }

    // "portal! isim", "Portal!isim", "portal ! (isim)" hepsi kabul
    var m = msg.trim().match(/^portal\s*!\s*(.*)$/i);

    if (!m) return; // normal sohbet, karışma

    try { c.cancel(); } catch (err) {} // komut mesajı sohbette görünmesin

    var isim = String(m[1]).replace(/[()\[\]<>"'@]/g, " ").trim();
    var tum = hedefleriAl(c, p);

    if (isim === "" || isimAnahtari(isim) === "liste")
    {
        p.send("§6[Portal] Kullanım: §fportal! isim");
        p.send("§6[Portal] Portallar: §f" + isimListesi(tum));

        return;
    }

    // portal! oyuncu isim  -> oyuncuya ışınlanma portalı
    var om = isim.match(/^oyuncu(?:\s+(.*))?$/i);

    if (om)
    {
        oyuncuKomutu(c, p, om[1] ? String(om[1]).trim() : "");

        return;
    }

    var sonuc = hedefBul(c, p, isim);

    if (sonuc === null)
    {
        p.send("§c[Portal] '" + isim + "' adında portal yok.");
        p.send("§6[Portal] Portallar: §f" + isimListesi(tum));

        return;
    }

    if (sonuc.belirsiz)
    {
        p.send("§e[Portal] '" + isim + "' birden fazla portala uyuyor: §f" + isimListesi(sonuc.belirsiz));

        return;
    }

    portalAc(c, p, sonuc.hedef);
}
```
