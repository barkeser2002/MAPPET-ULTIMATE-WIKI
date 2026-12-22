# Örnek: Kelepçe

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kelepce.md) · [sonraki](kelepce-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kelepce" && m !== "!coz") return;

    c.cancel();

    if (String(p.getStates().getString("rp_meslek")) !== "polis") { p.send("§cBunu yalnız polis yapabilir."); return; }

    var isin = p.rayTrace(MENZIL), h = isin.isEntity() ? isin.getEntity() : null;

    if (!h || !h.isPlayer()) { p.send("§7Yakındaki bir oyuncuya bak."); return; }

    if (m === "!coz") coz(p, h);
    else tak(p, h);
}

function tak(p, h)
{
    var st = h.getStates();

    if (String(st.getString("rp_kelepce"))) { p.send("§7Zaten kelepçeli: §f!coz"); return; }
    if (st.getNumber("rp_hapis") > 0) { p.send("§7Bu oyuncu hapiste."); return; }      // iki script aynı oyuncuyu çekiştirmesin
    if (String(st.getString("rp_meslek")) === "polis") { p.send("§cMeslektaşını kelepçeleyemezsin."); return; }

    st.setString("rp_kelepce", String(p.getUniqueId()));
    h.sendTitle("§cKelepçelendin");
    p.send("§a" + h.getName() + " kelepçelendi.");
    p.playStaticSound("minecraft:block.iron_door.close", 0.7, 1.6);
}

function coz(p, h)
{
    if (!String(h.getStates().getString("rp_kelepce"))) { p.send("§7Kelepçeli değil."); return; }

    serbest(h);
    p.send("§a" + h.getName() + " çözüldü.");
}

function serbest(h)
{
    h.getStates().reset("rp_kelepce");
    h.removePotion(mappet.getPotion("slowness"));
    h.send("§aKelepçen çözüldü.");
}
```
