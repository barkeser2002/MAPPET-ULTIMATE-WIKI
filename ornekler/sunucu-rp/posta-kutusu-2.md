# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](posta-kutusu.md) · [sonraki](posta-kutusu-3.md)

## Kod (devam)

```javascript
// Çevrimdışı oyuncu adından bulunamaz: her girişte ad -> uuid eşlemesini sakla
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    c.getServer().getStates().setString("rp_uuid." + String(p.getName()).toLowerCase(), String(p.getUniqueId()));

    var yeni = kutu(c, p.getUniqueId()).filter(function (m) { return !m.okundu; }).length;

    if (yeni) p.send("§6" + yeni + " okunmamış mektubun var: §f!posta");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), is = String(ek[1] || "").toLowerCase();

    if (ek[0].toLowerCase() !== "!posta") return;

    c.cancel();

    if (is === "yaz") gonder(c, p, ek[2], 0, ek.slice(3).join(" "));
    else if (is === "para") gonder(c, p, ek[2], /^\d{1,7}$/.test(String(ek[3] || "")) && parseInt(ek[3], 10) || -1, ek.slice(4).join(" ") || "(not yok)");
    else menuAc(c, p, 0);
}
```
