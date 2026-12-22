# Örnek: Susturma ve uyarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](susturma-uyari-2.md) · [sonraki](susturma-uyari-4.md)

## Kod (devam)

```javascript
function yonet(c, p, komut, ek)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§cOyuncu çevrimdışı ya da ad eksik."); return; }

    if (komut === "!sicil") { sicilGoster(p, h); return; }

    if (komut === "!konustur")
    {
        h.getStates().reset("rp_sus");
        kaydet(p, h, "konuştur", "");
        p.send("§a" + h.getName() + " konuşabilir.");
        return;
    }

    if (komut === "!uyar") { uyar(p, h, ek.slice(2).join(" ")); return; }

    var dk = /^\d{1,5}$/.test(String(ek[2] || "")) ? parseInt(ek[2], 10) : 0;

    if (dk < 1) { p.send("§7Kullanım: §f!sustur <oyuncu> <dakika> <sebep>"); return; }

    sustur(p, h, dk, ek.slice(3).join(" ") || "belirtilmedi");
}

function sustur(p, h, dk, sebep)
{
    h.getStates().setNumber("rp_sus", Date.now() + dk * 60000);
    kaydet(p, h, "sustur " + dk + " dk", sebep);
    h.send("§c" + dk + " dakika susturuldun. Sebep: §f" + sebep);
    p.send("§a" + h.getName() + " " + dk + " dakika susturuldu.");
}
```
