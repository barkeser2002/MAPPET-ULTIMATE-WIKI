# NPCPolat.js — sifreHandler() (satır 418)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreHandler(c)
{
    var player = c.getSubject();

    // Sifre ekranini sadece scripti kullanma yetkisi olanlar kullanabilir
    if (!yetkiTemel(c, player))
    {
        player.send(HATA_YETKI);

        try { player.closeUI(); } catch (err) {}

        return;
    }

    var uiContext = player.getUIContext();

    if (uiContext.getLast() !== "sifre_giris") return;

    var kalan = sifreKilitKalan(c, player);

    if (kalan > 0)
    {
        uiContext.get("sifre_hata").label("\u00a7c\u00c7ok fazla yanl\u0131\u015f deneme! " + kalan + " sn bekle.");

        return;
    }

    var girilen = String(uiContext.getData().getString("sifre_kutu"));

    if (sifreDogruMu(girilen))
    {
        sifreDenemeSifirla(c, player);
        sifreOnayVer(c, player);
        player.send("\u00a7a\u015eifre do\u011fru! Art\u0131k bir daha \u015fifre sorulmayacak.");

        main(c);

        return;
    }

    var hak = sifreYanlis(c, player);

    if (hak > 0)
    {
        uiContext.get("sifre_hata").label("\u00a7cYanl\u0131\u015f \u015fifre! Kalan hak: " + hak);
    }
    else
    {
        uiContext.get("sifre_hata").label("\u00a7cKilitlendin! " + Math.ceil(SIFRE_KILIT_MS / 60000) + " dakika sonra tekrar dene.");
    }
}
```
