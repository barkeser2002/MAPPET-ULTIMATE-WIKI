# KaranlikPortalPolat.js — yetkiMetni() (satır 1130)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YETKİLER EKRANI (sadece sahip)
//  Oyuncuya "Düzenle" ve/veya "Oyuncuya Işınlan" yetkisi verir / alır.
// ---------------------------------------------------
function yetkiMetni(c)
{
    var l = yetkiListesi(c);

    if (l.length === 0) return "§7Henüz kimseye yetki verilmedi.";

    var s = [];

    for (var i = Math.max(0, l.length - 3); i < l.length; i++)
    {
        var n = [];

        if (l[i].duzenle) n.push("Düzenle");
        if (l[i].tp) n.push("Işınlan");

        s.push("§a" + l[i].ad + " §7(" + n.join(", ") + ")");
    }

    return "§6Yetkililer (" + l.length + "): " + (l.length > 3 ? "§8son 3 gösteriliyor\n" : "\n") + s.join("\n");
}
```
