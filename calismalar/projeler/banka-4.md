# Proje P7: Banka ve havale

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](banka-3.md) · [sonraki](banka-5.md)

## Adım 4: menü

```javascript
function main(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) ac(c, p, "§7Miktarı yaz, işlemi seç.");
}

function ac(c, p, bilgi)
{
    var h = hesapOku(c, p.getUniqueId());
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lBanka §r§6" + h.para + " altın").rx(0.5, -110).ry(0.5, -100).wh(220, 14);
    ui.label(bilgi).rx(0.5, -110).ry(0.5, -84).wh(220, 14);
    ui.trackpad(1).id("miktar").limit(1, 100000, true).rx(0.5, -110).ry(0.5, -64).wh(106, 20);
    ui.textbox("", 16).id("ad").tooltip("Havale yapılacak oyuncu").rx(0.5, 4).ry(0.5, -64).wh(106, 20);
    ui.button("Yatır").id("yatir").rx(0.5, -110).ry(0.5, -40).wh(70, 20);
    ui.button("Çek").id("cek").rx(0.5, -35).ry(0.5, -40).wh(70, 20);
    ui.button("Havale").id("havale").rx(0.5, 40).ry(0.5, -40).wh(70, 20);

    h.gecmis.forEach(function (g, i)
    {
        ui.label((g.m > 0 ? "§a+" : "§c") + g.m + " §7" + g.n).rx(0.5, -110).ry(0.5, -8 + i * 14).wh(220, 12);
    });

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast()), d = ctx.getData();

    if (son !== "yatir" && son !== "cek" && son !== "havale") return;

    var n = tamSayi(d.getDouble("miktar")), sonuc;

    if (n === 0) sonuc = "§cMiktar 1 ile 100000 arasında olmalı.";
    else if (son === "yatir") sonuc = yatir(c, p, n);
    else if (son === "cek") sonuc = cek(c, p, n);
    else sonuc = havale(c, p, String(d.getString("ad")).trim(), n);

    ac(c, p, sonuc);
}
```

İşlem fonksiyonları menüyü bilmez; yalnızca sonuç cümlesini döndürür. Aynı fonksiyonlar yarın bir sohbet komutundan ya da NPC'den çağrılabilir.
