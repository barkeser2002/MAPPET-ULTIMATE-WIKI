# Örnek: Athena oyuncu listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-oyuncu-listesi.md) · [sonraki](athena-oyuncu-listesi-3.md)

## Kod (devam)

```javascript
function adlar(c)
{
    var liste = c.getServer().getAllPlayers(), s = [];

    for (var i = 0; i < liste.size(); i++) s.push(String(liste.get(i).getName()));

    return s.sort();
}

function oku(p)
{
    var ham = mappet.get("aoyuncu." + p.getName());

    return ham ? JSON.parse(String(ham)) : { sayfa: 0, secili: "" };
}

function yaz(p, s) { mappet.set("aoyuncu." + p.getName(), JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu liste Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("oyuncular").title("Oyuncular").size(320, 190);

    for (var i = 0; i < SATIR; i++) ui.button("s_" + i, "", 8, 8 + i * 21, 130, 18);

    ui.button("geri", "<", 8, 162, 30, 18);
    ui.label("sayfa", "", 73, 167).align("center").color("dim");
    ui.button("ileri", ">", 108, 162, 30, 18);

    ui.rect(148, 8, 164, 147);
    ui.label("b_ad", "", 158, 16).scale(1.5);

    for (i = 0; i < 4; i++) ui.label("b_" + i, "", 158, 42 + i * 16).color("dim");

    if (yetkiliMi(p)) ui.button("git", "Yanına git", 158, 128, 144, 18).primary();

    ui.button("yenile", "Yenile", 148, 162, 80, 18);
    ui.button("kapat", "Kapat", 232, 162, 80, 18);

    if (!p.openAthenaUI(ui)) return;

    yaz(p, { sayfa: 0, secili: String(p.getName()) });
    doldur(c, p);
}
```
