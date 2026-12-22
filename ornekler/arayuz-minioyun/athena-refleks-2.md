# Örnek: Athena refleks testi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-refleks.md) · [sonraki](athena-refleks-3.md)

## Kod (devam)

```javascript
function yaz(ad, s) { mappet.set("refleks." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu test Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("refleks").title("Refleks testi").size(240, 150);

    ui.rect(20, 14, 200, 8).id("isik").color("panel");
    ui.button("bas", "BAŞLA", 20, 26, 200, 46).primary();

    for (var i = 0; i < TUR; i++) ui.label("t_" + i, "-", 40 + i * 40, 86).align("center").color("dim");

    ui.label("sonuc", "", 120, 108).align("center").scale(1.25);
    ui.label("rekor", rekorYazisi(p), 120, 130).align("center").color("dim");

    if (p.openAthenaUI(ui)) yaz(String(p.getName()), { evre: "hazir", sureler: [], yesil: 0, jeton: Math.floor(Math.random() * 1e9) });
}

function rekorYazisi(p)
{
    var r = p.getStates().getNumber("refleks_rekor");

    return r > 0 ? "En iyi ortalama: " + r + " ms" : "Henüz rekor yok";
}

function bekle(c, p, s)
{
    var ad = String(p.getName()), ui = p.getAthenaUI();
    var jeton = ++s.jeton;                   // aşağıda saklanır; erken basılırsa eski bekleme geçersiz olur

    s.evre = "bekle";
    ui.color("isik", "red");
    ui.text("bas", "BEKLE...");
    c.scheduleScript(EN_AZ + Math.floor(Math.random() * (EN_COK - EN_AZ)), function (x) { yesilYak(x, ad, jeton); });
}
```
