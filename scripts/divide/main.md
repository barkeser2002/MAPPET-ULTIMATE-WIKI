# divide.js — main() (satır 99)

[← divide.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();

    if (!p) p = c.getPlayer();
    if (!p || !p.isPlayer()) return;

    // Sohbet tetikleyicisinden mi geldi? (doğrudan /mp script exec ile boş gelir)
    var msg = "";
    try { msg = String(c.getValue("message") || ""); } catch (e) {}

    var isim = "";

    if (msg.length > 0) {
        if (msg.toLowerCase().indexOf(CONFIG.CHAT_KOMUT.toLowerCase()) !== 0) return;

        try { c.cancel(); } catch (e1) {}

        isim = msg.substring(CONFIG.CHAT_KOMUT.length).replace(/^\s+|\s+$/g, "");
    }

    if (!yetkiliMi(p)) {
        p.send(CONFIG.MSG_YETKI_YOK);
        return;
    }

    var target = null;

    if (isim.length > 0) {
        target = isimleBul(c, isim);
    } else {
        target = nisanIleBul(p);

        if (!target) target = koniIleBul(c, p);
    }

    if (!target) {
        p.send(CONFIG.MSG_HEDEF_YOK);
        return;
    }

    // Mesaj sadece hedefin ekranına düşer
    target.send(CONFIG.MSG_HEDEF);

    // Gönderene bilgi
    p.send(CONFIG.MSG_GONDEREN.replace("%s", String(target.getName())));
}
```
