# Çalışma O14: Işınlanma isteği (tpa)

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](isinlanma-istegi.md) · [sonraki](isinlanma-istegi-3.md)

## Çözüm

```javascript
var GECERLI_MS = 30000, BEKLEME_TICK = 60;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var parca = String(c.getValue("message") || "").trim().split(/\s+/);

    if (parca[0] === "!git") { c.cancel(); iste(c, p, parca[1]); }
    else if (parca[0] === "!kabul") { c.cancel(); kabul(c, p); }
    else if (parca[0] === "!ret") { c.cancel(); istekSil(p); p.send("§7İstek silindi."); }
}

function iste(c, p, ad)
{
    var hedef = ad ? c.getServer().getPlayer(ad) : null;

    if (!hedef) { p.send("§cKullanım: !git <çevrimiçi oyuncu>"); return; }
    if (hedef.isSame(p)) { p.send("§cZaten kendi yanındasın."); return; }

    var st = hedef.getStates();

    st.setString("tpa_kimden", String(p.getName()));
    st.setNumber("tpa_an", Date.now());

    p.send("§7İstek yollandı: §f" + hedef.getName());
    hedef.send("§f" + p.getName() + " §7yanına gelmek istiyor. §a!kabul §7ya da §c!ret §7(30 sn)");
}

function istekSil(p)
{
    p.getStates().reset("tpa_kimden");
    p.getStates().reset("tpa_an");
}

function kabul(c, p)
{
    var st = p.getStates();
    var ad = String(st.getString("tpa_kimden"));
    var taze = Date.now() - st.getNumber("tpa_an") < GECERLI_MS;

    istekSil(p);

    if (!ad || !taze) { p.send("§cBekleyen istek yok."); return; }

    var gelen = c.getServer().getPlayer(ad);

    if (!gelen) { p.send("§c" + ad + " çıkmış."); return; }

    var ilk = gelen.getPosition(), hedefAd = String(p.getName());

    p.send("§aKabul edildi.");
    gelen.send("§a" + hedefAd + " kabul etti. 3 saniye kıpırdama.");

    c.scheduleScript(BEKLEME_TICK, function (e) { isinla(e, ad, hedefAd, ilk.x, ilk.y, ilk.z); });
}
```
