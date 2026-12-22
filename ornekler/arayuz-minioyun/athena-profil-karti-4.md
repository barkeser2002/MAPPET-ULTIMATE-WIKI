# Örnek: Athena profil kartı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-profil-karti-3.md)

## Kod (devam)

```javascript
// eski: ekranda şu an ne olduğu. Yalnızca değişen öğe gönderilir.
function dongu(c, ad, jeton, eski)
{
    var p = c.getServer().getPlayer(ad), ui = p ? p.getAthenaUI() : null;

    if (!ui || ui.isClosed() || String(ui.getId()) !== "profil" || String(mappet.get("profil." + ad)) !== jeton) return;

    for (var i = 0; i < CUBUK.length; i++)
    {
        var b = CUBUK[i], dolu = Math.round(Math.max(0, Math.min(1, b.oran(p))) * PARCA);

        for (var k = 0; k < PARCA; k++) degistir(ui, eski, b.id + "_" + k, "renk", k < dolu ? b.renk : "panel");

        degistir(ui, eski, b.id + "_yazi", "yazi", b.yazi(p));
    }

    var konum = p.getPosition();

    degistir(ui, eski, "yer", "yazi", Math.floor(konum.x) + ", " + Math.floor(konum.y) + ", " + Math.floor(konum.z));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton, eski); });
}

function degistir(ui, eski, id, tur, deger)
{
    if (eski[id] === deger) return;

    eski[id] = deger;

    if (tur === "renk") ui.color(id, deger);
    else ui.text(id, deger);
}

function handler(c)
{
    if (String(c.getValue("id")) === "kapat") c.getSubject().closeAthenaUI();
}
```

## Geliştirme fikirleri

- Mana ya da para çubuğu eklemek.
- Kartı baktığın oyuncu için açmak.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Rehber: ilk Athena menüsü](../../rehberler/athena-arayuz/ilk-menu.md)
- [Rehber: döngü kurma](../../rehberler/zamanlama/dongu-kurma.md)
