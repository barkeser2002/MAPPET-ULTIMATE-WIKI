# eldrixkorku.js — skinKur() (satır 3195)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](skinKur-2.md)

```javascript
// Skin sekmesi: kütüphane, ön izleme, hedeften/kendinden alma, gösteri skini
function skinKur(ui, c, p, cfg, d)
{
    var sp = SPEC.skin;
    var al = alanBul(sp);
    var ax = al.ax, aw = al.aw;
    var adlari = skinAdlari(c);
    var liste = adlari.length > 0 ? adlari : ["(kütüphane boş)"];
    var sec = liste.indexOf(d.skinsec);

    if (sec < 0) sec = 0;

    // sol: kayıtlı skinler
    etiket(ui, null, "SKİN KÜTÜPHANESİ (" + adlari.length + ")", CX, 54, sp.lw, 10, 0xB9A7E8);

    var sl = ui.stringList(liste, sec).id("l_skin");

    sl.background(0x88000000);
    yer(sl, CX, 66, sp.lw, 76);

    dugme(ui, "s_sil", "Seçili Skini Sil", CX, 146, sp.lw, 15, 0xFF8A3A2A);
    dugme(ui, "s_hedef", "Hedefin Skinini Al", CX, 163, sp.lw, 15, 0xFF2A5DB0);
    dugme(ui, "s_ben", "Kendi Skinimi Al", CX, 180, sp.lw, 15, 0xFF2A5DB0);

    var ipucu = ui.text("Skin kutusuna: kütüphane adı, @hedef, @ben, oyuncu adı, PNG adresi veya kaynak yolu yazılır.").id("ipucu");

    yer(ipucu, CX, 198, sp.lw, 22);
    ipucu.color(0x8F86B0, false);

    // sağ: ön izleme
    var zemin = ui.graphics();

    yer(zemin, ax, 56, aw, 72);
    zemin.rect(argb(0x88, 0x000000));

    var onizleme = morfYap(klonNbt(skinCoz(c, null, d.skin_deger)));

    if (onizleme !== null)
    {
        var pv = ui.morph(onizleme);

        pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.4).fov(40);
        yer(pv, ax, 56, aw, 72);
    }

    etiket(ui, null, "Ad", ax, 132, 34, CH, 0xCFC6EA);

    var tba = ui.textbox(String(d.skin_ad || ""), 24).id("y_skin_ad");

    tba.updateDelay(100);
    yer(tba, ax + 34, 132, aw - 34, CH);

    etiket(ui, null, "Değer", ax, 150, 34, CH, 0xCFC6EA);
```
