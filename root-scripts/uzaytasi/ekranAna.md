# uzaytasi.js — ekranAna() (satır 1768)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAna-2.md)

```javascript
function ekranAna(B)
{
    var p = B.p;
    var en = enerjiOku(p);
    var sinirsiz = sinirsizMi(p);
    var sahip = String(p.getName());
    var pS = portalListesi(sahip).length;
    var D = depo();

    kart(B, CX, 36, CW, 62, "TESSERACT ENERJİSİ", C_MAVI);
    enerjiCubugu(B, CX + 10, 52, CW - 20, 12, en / AYAR.enerjiMax);
    yazi(B, (sinirsiz ? "§b§lSINIRSIZ ENERJİ" : "§b§l" + Math.floor(en) + " §7/ " + AYAR.enerjiMax + "  §8+" + AYAR.enerjiYenilenme + "/sn") + "   §7Portal: §f" + pS + "  §7Kuyu: §f" + D.get("ku").size() + "  §7Kafes: §f" + D.get("kf").size(), CX + 10, 70, CW - 20, 24);

    var portalAim = portalAyar(p).a === 0 && !(jOku(p, "uz_bekleyen", null) !== null && portalAyar(p).b === "bekle");

    for (var i = 0; i < HIZLI.length; i++)
    {
        var ab = HIZLI[i][0];
        var y = 104 + Math.floor(i / 3) * 34;
        var x = CX + (i % 3) * 122;
        var maliyet = YETENEKLER[ab].maliyet;
        var yeter = sinirsiz || en >= maliyet;

        dugme(B, HIZLI[i][1] + " (" + maliyet + ")" + bekleKalanYazi(p, ab), "a_h_" + ab, x, y, 114, 30, yeter ? 0x1a5fb5 : C_DUGME,
            ab === "portal" && !portalAim ? "Ayarlara göre portal açar" : "Paneli kapatır; 2 sn içinde nişan al ve uygular");
    }

    kart(B, CX, 174, CW, 36, "BOYUT KAPISI (" + YETENEKLER.boyut.maliyet + ")", C_MOR);

    var mevcut = Number(p.getDimension());

    for (var j = 0; j < BOYUTLAR.length; j++)
    {
        dugme(B, BOYUTLAR[j][0], "a_bd_" + BOYUTLAR[j][1], CX + 8 + j * 116, 188, 112, 16, mevcut === BOYUTLAR[j][1] ? C_DUGME : C_MOR, "Aynı koordinatlarla boyut değiştirir");
    }
```
