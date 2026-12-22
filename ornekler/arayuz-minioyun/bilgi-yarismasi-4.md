# Örnek: Bilgi yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](bilgi-yarismasi-3.md) · [sonraki](bilgi-yarismasi-5.md)

## Kod (devam)

```javascript
function sayac(c, ad, jeton)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.jeton !== jeton || s.bekle) return;

    var kalan = Math.max(0, SURE - (Date.now() - s.bas) / 1000), g = ctx.get("sure");

    g.removeAll();
    g.rect(0, 0, W - 24, 4, 0xff20242d);
    g.rect(0, 0, Math.round((W - 24) * kalan / SURE), 4, kalan < 4 ? 0xffe5564f : 0xff4f8cff);
    ctx.get("ust").label("Soru " + (s.no + 1) + " / " + s.sorular.length + "   Puan: " + s.puan);
    ctx.sendToPlayer();

    if (kalan <= 0) { cevapla(c, ad, -1); return; }

    c.scheduleScript(5, function (x) { sayac(x, ad, jeton); });
}

// secim: 0-3 basılan düğme, -1 süre doldu
function cevapla(c, ad, secim)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.bekle) return;

    var dogruYer = s.sira.indexOf(1), dogru = secim === dogruYer;
    var kalan = Math.max(0, SURE - (Date.now() - s.bas) / 1000);

    if (dogru) { s.dogru++; s.puan += 50 + Math.round(50 * kalan / SURE); }

    s.bekle = true;                          // sonuç gösterilirken ikinci basış sayılmaz
    yaz(ad, s);
    ctx.get("c_" + dogruYer).background(0x2f8f5b);

    if (secim >= 0 && !dogru) ctx.get("c_" + secim).background(0xb3473f);

    ctx.sendToPlayer();
    c.getServer().getPlayer(ad).playStaticSound(dogru ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, dogru ? 1.6 : 0.6);
    c.scheduleScript(30, function (x)
    {
        var y = oku(ad);

        if (y && y.jeton === s.jeton) sonraki(x, ad, y);     // bu arada yeni yarışma açıldıysa karışma
    });
}
```
