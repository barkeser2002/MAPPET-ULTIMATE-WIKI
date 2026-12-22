# kilik.js — sayfaGoster() (satır 412)

[← kilik.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sayfaGoster-2.md)

```javascript
function sayfaGoster(c, p, sayfa, ara, mesaj)
{
    var liste = kisileriOku(c);
    var toplam = Math.max(1, Math.ceil(liste.length / SAYFA));

    if (sayfa < 0) sayfa = 0;
    if (sayfa >= toplam) sayfa = toplam - 1;

    p.getStates().setNumber("ms_sayfa", sayfa);

    var ui = mappet.createUI(c, "mSecHandler").background().paused(false);

    panelCiz(ui);

    var baslik = ui.label(mesaj ? mesaj : "Kimin Morfuna Dönüşmek İstiyorsun?");

    yer(baslik, 0, 17, W, 14);
    baslik.color(mesaj ? 0xFF7A7A : 0xFFFFFF);
    baslik.labelAnchor(0.5, 0.5);

    // Isim kutusu: oyunda olmayan kisinin de son morfuna donulebilir
    var il = ui.label("İsim");

    yer(il, 14, 55, 36, 16);
    il.color(0xB9B0DD);
    il.labelAnchor(0, 0.5);

    var kutu = ui.textbox(String(ara || ""), 16).id("isim");

    yer(kutu, 52, 53, 186, 20);

    var idon = ui.button("Dön").id("isim_don");

    yer(idon, 244, 53, 42, 20);
    idon.background(argb(0xFF, 0xFF1E7A4A));


    var baslangic = sayfa * SAYFA;

    for (var k = 0; k < SAYFA; k++)
    {
        var no = baslangic + k;

        if (no >= liste.length) break;

        var kisi = liste[no];
        var sutun = k % 2;
        var satir = Math.floor(k / 2);
        var x = SUTUN_X[sutun];
        var y = SATIR_Y[satir];

        kartCiz(ui, x, y, kisi.cevrimici);
        kartYazi(ui, kisi.ad, kisi.cevrimici, x, y);
        kartMorf(ui, kisi.morf, x, y);

        var bd = ui.button("Dön").id("don_" + k);

        yer(bd, x + 8, y + KART_H - 24, KART_W - 16, 18);
        bd.background(argb(0xFF, kisi.cevrimici ? 0xFF1E7A4A : 0xFF5A2AA0));
    }
```
