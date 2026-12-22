# Örnek: Athena kasa kırma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](athena-kasa-kirma-2.md) · [sonraki](athena-kasa-kirma-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cKasa arayüzü Athena UI 1.6.0 ister."); return; }

    if (TEK_SEFER && p.getStates().getNumber("kasa_acildi") === 1) { p.sendActionBar("§7Bu kasa boş"); return; }

    var ad = String(p.getName()), eski = oku(ad);

    if (eski && eski.ceza > Date.now())
    {
        p.sendActionBar("§cKasa kilitli: " + Math.ceil((eski.ceza - Date.now()) / 1000) + " sn");
        return;
    }

    var s = { sifre: [], secim: [], deneme: 0, bitti: false, ceza: 0 }, i;
    var ui = mappet.createAthenaUI(c, "handler").id("kasa").title("Kasa").size(300, 160);

    for (i = 0; i < HANE; i++)
    {
        s.sifre.push(1 + Math.floor(Math.random() * RAKAM));
        s.secim.push(1);
        ui.button("arti_" + i, "+", 12 + i * 32, 12, 26, 16);
        ui.rect(12 + i * 32, 32, 26, 30);
        ui.label("r_" + i, "1", 25 + i * 32, 38).align("center").scale(2);
        ui.button("eksi_" + i, "-", 12 + i * 32, 66, 26, 16);
    }

    ui.button("dene", "Dene", 12, 92, 122, 20).primary();
    ui.label("hak", "Kalan hak: " + HAK, 12, 122);
    ui.text("+ doğru yerde   o yanlış yerde", 12, 140).color("dim").scale(0.75);

    for (i = 0; i < HAK; i++) ui.label("g_" + i, "", 156, 14 + i * 18).color("dim");

    if (p.openAthenaUI(ui)) yaz(ad, s);
}
```
