# YaziStiliByPolat.js — sohbet() (satır 229)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sohbet-2.md)

```javascript
function sohbet(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var stil = "";

    try { stil = String(p.getStates().getString(K_STIL)); } catch (e0) { if (DEBUG) p.send("\u00a77[Stil-debug] state okunamadi: " + e0); return; }

    if (stil === "null" || stil === "undefined") stil = "";

    if (DEBUG) p.send("\u00a77[Stil-debug] secili stil = '" + stil + "'");

    if (stil !== "303" && stil !== "master") return;   // normal: sohbete dokunma

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (e1) { return; }

    // Komutlar ve bos mesajlar etkilenmez
    if (msg === "" || msg.charAt(0) === "/") return;

    // Orijinal mesaj sohbetten silinsin (iptal + yedek olarak mesaji bosalt)
    try { c.cancel(); if (DEBUG) p.send("\u00a77[Stil-debug] cancel() calisti"); } catch (e2) { if (DEBUG) p.send("\u00a7c[Stil-debug] cancel hatasi: " + e2); }
    try { c.setValue("message", ""); } catch (e2b) { if (DEBUG) p.send("\u00a7c[Stil-debug] setValue hatasi: " + e2b); }

    msg = msg.replace(/§./g, "");   // renk kodlarini temizle

    var server = c.getServer();
    var liste = server.getAllPlayers();
    var pp = p.getPosition();
    var dim = p.getDimension();

    for (var i = 0; i < liste.length; i++)
    {
        var o = liste[i];

        try
        {
            if (o.getDimension() !== dim) continue;

            var op = o.getPosition();
            var dx = op.x - pp.x;
            var dy = op.y - pp.y;
            var dz = op.z - pp.z;

            if (dx * dx + dy * dy + dz * dz > MENZIL * MENZIL) continue;
```
