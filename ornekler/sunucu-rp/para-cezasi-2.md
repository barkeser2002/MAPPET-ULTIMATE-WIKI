# Örnek: Para cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](para-cezasi.md) · [sonraki](para-cezasi-3.md)

## Kod (devam)

```javascript
function yaz(p, l)
{
    p.getStates().setString("rp_cezalar", JSON.stringify(l));
}

function borc(k)
{
    return Date.now() - k.an > GECIKME_GUN * 86400000 ? Math.floor(k.tutar * (1 + GECIKME_ORANI)) : k.tutar;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!cezayaz" && komut !== "!cezalar") return;

    c.cancel();

    if (komut === "!cezalar") { odemeMenusu(c, p); return; }
    if (!polis(p)) { p.send("§cYalnız mesaideki polis ceza yazabilir."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h || h.isSame(p)) { p.send("§7Kullanım: §f!cezayaz <oyuncu>"); return; }

    yazmaMenusu(c, p, h);
}

function yazmaMenusu(c, p, h)
{
    var ui = mappet.createUI(c, "yazHandler").background();

    mappet.set("ceza.hedef." + p.getUniqueId(), String(h.getUniqueId()));
    ui.label("§6§lCEZA YAZ: §f" + h.getName() + " §7(" + oku(h).length + " ödenmemiş)").rx(0.5, -110).ry(0.5, -80).wh(220, 14);

    TARIFE.forEach(function (t, i)
    {
        ui.button(t.ad + " §7" + t.tutar + " TL").id("yaz_" + i).rx(0.5, -110).ry(0.5, -58 + i * 24).wh(220, 20);
    });

    p.openUI(ui);
}
```
