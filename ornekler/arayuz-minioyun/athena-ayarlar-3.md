# Örnek: Athena ayarlar menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-ayarlar-2.md) · [sonraki](athena-ayarlar-4.md)

## Kod (devam)

```javascript
function giris(c)
{
    var p = c.getSubject();

    for (var i = 0; i < AYAR.length; i++)
    {
        if (p.getStates().has("ayar_" + AYAR[i].id)) uygula(p, AYAR[i].id, deger(p, AYAR[i]));
    }
}

function dugmeYazisi(a, v) { return a.ad + ": " + (v === 1 ? "AÇIK" : "KAPALI"); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (p.hasAthenaUI() && athenaAc(c, p)) return;

    mappetAc(c, p);
}

/* ---- Athena UI ---- */

function athenaAc(c, p)
{
    var ui = mappet.createAthenaUI(c, "athenaIsle").id("ayarlar").title("Ayarlar").size(260, 40 + AYAR.length * 30);

    for (var i = 0; i < AYAR.length; i++)
    {
        var a = AYAR[i], y = 12 + i * 30, v = deger(p, a);

        if (a.tur === "sayi") ui.slider(a.id, 20, y + 6, 190, a.alt, a.ust, v).step(1).text(a.ad);
        else ui.button(a.id, dugmeYazisi(a, v), 20, y, 220, 18);
    }

    ui.button("kapat", "Kapat", 90, 14 + AYAR.length * 30, 80, 18).primary();

    return p.openAthenaUI(ui);
}

function athenaIsle(c)
{
    var p = c.getSubject(), id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (id === "kapat") { p.closeAthenaUI(); return; }

    var a = bul(id);

    if (!a) return;                                                  // kapanış olayında kimlik boştur

    if (tur === "slider") { kaydet(p, a, Number(c.getValue("value"))); return; }

    var yeni = deger(p, a) === 1 ? 0 : 1;

    kaydet(p, a, yeni);
    p.getAthenaUI().text(id, dugmeYazisi(a, yeni));
    tik(p);
}
```
