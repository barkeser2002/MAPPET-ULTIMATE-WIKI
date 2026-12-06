# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](muhafiz-ekibi-5.md) · [sonraki](muhafiz-ekibi-7.md)

## Adım 5: emir menüsü

```javascript
var DUGMELER = [["cagir", "Çağır"], ["izle", "Beni izle"], ["bekle", "Burada bekle"],
    ["saldir", "Baktığıma saldır"], ["dagit", "Dağıt"]];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var e = ekipOku(p), sayi = canlilar(c, e.uyeler).length;
    var ui = mappet.createUI(c, "handler").background();

    if (sayi > 0) donguyuBaslat(c, String(p.getName()), e.uyeler);      // döngü ölmüşse dirilt

    ui.label("Ekip: " + sayi + " muhafız, emir: " + e.kip).rx(0.5, -80).ry(0.5, -64).wh(160, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < DUGMELER.length; i++)
    {
        ui.button(DUGMELER[i][1]).id(DUGMELER[i][0]).rx(0.5, -80).ry(0.5, -44 + i * 22).wh(160, 20);
    }

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    if (son === "cagir") cagir(c, p);
    else if (son === "dagit") dagit(c, p);
    else if (son === "izle" || son === "bekle" || son === "saldir") emir(c, p, son);
    else return;

    p.closeUI();
}
```

Menü açıkken oyuncunun bakışı, açmadan önce baktığı yerde kalır; "baktığıma saldır" bu yüzden menüden de çalışır.

## Bağlama

`main` bir eşyanın sağ tık tetikleyicilerine bağlanır. Sık kullanılan emirler için ayrı eşya ya da tuş daha hızlıdır: [tuş atama](../../rehberler/grafik/tus-atama.md).
