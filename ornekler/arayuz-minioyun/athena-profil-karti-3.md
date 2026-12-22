# Örnek: Athena profil kartı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-profil-karti-2.md) · [sonraki](athena-profil-karti-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu kart Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("profil").title("Profil").size(260, 140);

    ui.text(String(p.getName()), 12, 10).scale(1.5);
    ui.label("yer", "", 248, 14).align("right").color("dim");

    for (var i = 0; i < CUBUK.length; i++)
    {
        var y = 36 + i * 24;

        ui.text(CUBUK[i].ad, 12, y + 2).color("dim");

        // Dikdörtgenin boyu sonradan değişmez, rengi değişir: çubuk küçük kutulardan yapılır
        for (var k = 0; k < PARCA; k++) ui.rect(62 + k * 11, y, 9, 12).id(CUBUK[i].id + "_" + k).color("panel");

        ui.label(CUBUK[i].id + "_yazi", "", 248, y + 2).align("right");
    }

    ui.button("kapat", "Kapat", 90, 114, 80, 18);

    if (!p.openAthenaUI(ui)) return;

    var ad = String(p.getName()), jeton = String(Math.random());

    mappet.set("profil." + ad, jeton);       // kart yeniden açılınca eski döngü durur
    dongu(c, ad, jeton, {});
}
```
