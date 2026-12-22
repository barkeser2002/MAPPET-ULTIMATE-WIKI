# Örnek: Hapis cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](hapis-cezasi.md) · [sonraki](hapis-cezasi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!hapis" && komut !== "!tahliye") return;

    c.cancel();

    if (!yetkili(p) && !polis(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§cOyuncu çevrimdışı ya da ad eksik."); return; }

    if (yetkili(h) && !yetkili(p)) { p.send("§cYetkiliye işlem yapamazsın."); return; }
    if (komut === "!tahliye") tahliye(p, h);
    else hapset(p, h, ek);
}

function tahliye(p, h)
{
    if (h.getStates().getNumber("rp_hapis") <= 0) { p.send("§7" + h.getName() + " hapiste değil."); return; }

    birak(h);
    p.send("§a" + h.getName() + " serbest.");
}

function hapset(p, h, ek)
{
    var dk = /^\d{1,3}$/.test(String(ek[2] || "")) ? parseInt(ek[2], 10) : 0, sebep = ek.slice(3).join(" ");

    if (dk < 1 || dk > EN_COK_DK || !sebep) { p.send("§7Kullanım: §f!hapis <oyuncu> <1-" + EN_COK_DK + " dakika> <sebep>"); return; }

    koy(h, dk, sebep);
    p.send("§a" + h.getName() + " " + dk + " dakika hapse girdi.");
    mappet.getLogger().info("hapis: " + p.getName() + " -> " + h.getName() + " " + dk + " dk: " + sebep);
}

function tasi(p, y)
{
    if (p.getHp() <= 0) return;                                    // ölüm ekranında taşıma, doğunca yakalanır

    p.dismount();                                                  // at, tekne ve araçtan indir

    if (p.getDimension() !== y.boyut) p.setDimension(y.boyut);

    p.setPosition(y.x, y.y, y.z);
    p.setFallDistance(0);
}
```
