# Rehber: Oyuncu seçme listesi ve arama kutusu

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](oyuncu-secici-2.md)

Hedef oyuncu seçtiren menülerde kalıp aynıdır: çevrimiçi oyuncuları topla, aramaya göre süz, `stringList` ile göster, seçimi sakla.

```javascript
function isimler(c, arama)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];
    var q = String(arama || "").toLowerCase();

    for (var i = 0; i < liste.size(); i++)
    {
        var ad = String(liste.get(i).getName());

        if (q === "" || ad.toLowerCase().indexOf(q) === 0) sonuc.push(ad);
    }

    sonuc.sort();

    return sonuc.length > 0 ? sonuc : ["(kimse yok)"];
}

function menuAc(c, arama)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.textbox(arama || "", 16).id("ara").updateDelay(150)
        .rx(0.5, -80).ry(0.5, -70).wh(160, 18);
    ui.stringList(isimler(c, arama), 0).id("liste")
        .rx(0.5, -80).ry(0.5, -48).wh(160, 96);
    ui.button("Seç").id("sec").rx(0.5, -80).ry(0.5, 54).wh(160, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var data = ctx.getData();

    if (son === "ara") menuAc(c, String(data.getString("ara")));
    else if (son === "sec") hedefSecildi(c, p, String(data.getString("liste")));
}
```

Notlar:

- Baş harfle eşleştirme (`indexOf(q) === 0`) uzun isimleri yazdırmaz; `trol.js` "baş harfler yeter" diye çalışır.
- Arama her değiştiğinde menü yeniden açılıyor. `updateDelay(150)` olmadan her tuşta yeniden açılır ve yazarken odak kaybolur.
