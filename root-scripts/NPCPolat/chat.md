# NPCPolat.js — chat() (satır 1457)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](chat-2.md)

```javascript
// ---------------------------------------------------
//  CHAT KOMUTLARI
//  Mappet ayarlarında "Chat" tetikleyicisine bu scripti ve "chat" fonksiyonunu bağla.
// ---------------------------------------------------
function chat(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (err) { return; }

    msg = msg.trim();

    if (msg.length < 2) return;

    // "bot spawn!" ve "bot rahat!" (boşluklu) yazımları da kabul edilsin
    msg = msg.replace(/^bot\s+spawn/i, "botspawn");
    msg = msg.replace(/^bot\s+rahat/i, "rahat");

    var parcalar = msg.split(/\s+/);
    var ilk = parcalar[0].toLowerCase();

    var komut = ilk;

    // Komutlar "!" ile biter (botspawn!, takip! ...)
    if (ilk.charAt(ilk.length - 1) === "!")
    {
        komut = ilk.substring(0, ilk.length - 1);
    }
    else if (!((ilk === "saldir" || ilk === "saldır") && parcalar.length > 1))
    {
        // Sadece "saldir Ali" (! olmadan) da kabul edilir, diğerleri için ! şart
        // Komut değil -> bot sohbeti olabilir ("selam bot", "seni kim kurdu")
        sohbetDene(c, player, msg);

        return;
    }

    if (KOMUTLAR.indexOf(komut) < 0)
    {
        // Komut değil -> bot sohbeti olabilir
        sohbetDene(c, player, msg);

        return;
    }

    var arg = parcalar.slice(1).join(" ");

    // Yetkisiz kişi komut yazarsa hata alır
    if (!yetkiTemel(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }
```
