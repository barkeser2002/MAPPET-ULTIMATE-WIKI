# Örnek: Athena piyano

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-piyano.md) · [sonraki](athena-piyano-3.md)

## Kod (devam)

```javascript
// Sıra: perde numarası (0-12), 6 numara doğal perdedir
var BEYAZ = [[0, "Do"], [2, "Re"], [4, "Mi"], [5, "Fa"], [7, "Sol"], [9, "La"], [11, "Si"], [12, "Do"]];
var SIYAH = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]];       // [perde, solundaki beyaz tuşun sırası]

function oku(ad)
{
    var ham = mappet.get("piyano." + ad);

    return ham ? JSON.parse(String(ham)) : { kayit: false, bas: 0, notalar: [], calan: 0 };
}

function yaz(ad, s) { mappet.set("piyano." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cPiyano Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("piyano").title("Piyano").size(300, 150), i;

    for (i = 0; i < SIYAH.length; i++) ui.button("n_" + SIYAH[i][0], "#", 30 + SIYAH[i][1] * 35, 10, 26, 34);

    for (i = 0; i < BEYAZ.length; i++) ui.button("n_" + BEYAZ[i][0], BEYAZ[i][1], 11 + i * 35, 48, 32, 52).primary();

    ui.button("kayit", "Kaydet", 11, 110, 70, 18);
    ui.button("cal", "Çal", 86, 110, 70, 18);
    ui.button("kapat", "Kapat", 219, 110, 70, 18);
    ui.label("bilgi", "Bir tuşa bas", 11, 135).color("dim");

    if (!p.openAthenaUI(ui)) return;

    var ad = String(p.getName()), s = oku(ad);

    s.kayit = false;                         // kayıt sürerken kapatıldıysa yarım kalmasın
    yaz(ad, s);
}

function nota(p, perde)
{
    var ton = Math.pow(2, (perde - 6) / 12);                 // bir oktav = iki kat frekans
    var k = p.getPosition();

    if (DUYULMA) p.getWorld().playSound(CALGI, k.x, k.y, k.z, 1, ton);
    else p.playStaticSound(CALGI, 1, ton);
}
```
