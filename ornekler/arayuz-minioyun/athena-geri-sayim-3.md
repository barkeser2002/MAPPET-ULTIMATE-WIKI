# Örnek: Athena geri sayım

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-geri-sayim-2.md) · [sonraki](athena-geri-sayim-4.md)

## Kod (devam)

```javascript
function ac(p)
{
    // Handler yok: tıklanacak öğe yok. Tuval açıkken yürünmez; Esc'ye basan sayımı başlıktan izler.
    var ui = mappet.createAthenaUI().id(EKRAN).background(false).size(240, 120);

    ui.rect(0, 0, 240, 96).color("#B0101318");
    ui.text(BASLIK, 120, 12).align("center").color("dim");
    ui.label("sayi", String(SANIYE), 120, 34).align("center").scale(4);

    for (var i = 0; i < SANIYE; i++) ui.rect(20 + Math.floor(i * 200 / SANIYE), 82, Math.floor(200 / SANIYE) - 2, 5).id("k_" + i).color("accent");

    p.openAthenaUI(ui);
}

// Bizim ekranımız açıksa bağlamını verir, değilse null
function ekran(p)
{
    var ui = p.hasAthenaUI() ? p.getAthenaUI() : null;

    return ui && !ui.isClosed() && String(ui.getId()) === EKRAN ? ui : null;
}

function kapat(p)
{
    var ui = ekran(p);

    if (ui) ui.close();
}

function say(c, kalan, jeton)
{
    if (String(mappet.get("gerisayim.jeton")) !== jeton) return;

    if (kalan <= 0)
    {
        mappet.set("gerisayim.jeton", "");
        herkes(c, kapat);
        bitince(c);
        return;
    }

    herkes(c, function (p) { goster(p, kalan); });
    c.scheduleScript(19, function (x) { say(x, kalan - 1, jeton); });       // zamanlanmış fonksiyonun içinde 19, 20 tick eder
}
```
