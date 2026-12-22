# Örnek: Envanter yedeği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](envanter-yedegi-2.md) · [sonraki](envanter-yedegi-4.md)

## Kod (devam)

```javascript
function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!yedek") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§7Kullanım: §f!yedek <çevrimiçi oyuncu>"); return; }

    menuAc(c, p, h);
}

function menuAc(c, p, h)
{
    var l = oku(h), ui = mappet.createUI(c, "handler").background();

    mappet.set("yedek.hedef." + p.getUniqueId(), String(h.getName()));
    ui.label("§6§lYEDEKLER §f" + h.getName() + (l.length ? "" : " §7(yok)")).rx(0.5, -120).ry(0.5, -84).wh(240, 14);

    for (var i = l.length - 1, y = -64; i >= 0; i--, y += 24)
    {
        var dk = Math.round((Date.now() - l[i].an) / 60000);

        ui.label("§f" + dk + " dk önce §7" + l[i].sebep + ", " + l[i].yuva + " yuva").rx(0.5, -120).ry(0.5, y + 6).wh(160, 14);
        ui.button("Yükle").id("yukle_" + l[i].an).rx(0.5, 50).ry(0.5, y).wh(70, 20);
    }

    ui.label("§8Yükleme şimdiki envanterin yerine geçer.").rx(0.5, -120).ry(0.5, 86).wh(240, 14);
    p.openUI(ui);
}
```
