# Canlı panel: kapatmadan güncelle
slug: canli-panel
seviye: zor
bolum: Arayüz
sure: 15
simge: clock
ozet: Açık duran pencereyi yerinde güncelle, başka oyuncunun yaptığını herkese aynı anda göster.
hedef: Fiyatı canlı artan, süresi saniye saniye sayan bir açık artırma penceresi yapacaksın.

Futbol maçında skor değişince stadyumu yıkıp baştan yapmazlar. **Tabeladaki sayıyı** değiştirirler, herkes de yeni skoru aynı anda görür.

Panel de öyledir. Pencere açık kalır, sen içindeki yazıyı değiştirirsin.

## Tabeladaki sayıyı değiştir
bravo: Fiyat yerinde değişti. Kutuya yazdığın sayı da olduğu gibi duruyor.

Aşağıda bir açık artırma var. **Teklif ver** çalışıyor: yeni fiyat sunucu defterine yazılıyor. Ama ekrandaki yazı eski kalıyor, çünkü pencere deftere bakmaz. Yazıyı değiştirmek senin işin.

```javascript
ctx.get("fiyat").label("§6150 altın");
```

`get` bileşeni kimliğiyle bulur. Handler bitince Mappet değişeni oyuncuya kendisi yollar.

```gorev
1. **Çalıştır**'a bas, 120 yazıp teklif ver. Fiyatın değişmediğini gör.
2. Handler'da defter yazıldıktan sonra `fiyat` yazısını yeni fiyatla değiştir. `yazi(c)` metni hazırlıyor.
```

```baslangic
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
    }
}
```

```cozum
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        ctx.get("fiyat").label(yazi(c));
    }
}
```

```baska
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar <= s.getNumber("fiyat"))
    {
        return;
    }

    s.setNumber("fiyat", miktar);
    ctx.get("fiyat").label("§6" + miktar + " altın");
}
```

```yanlis
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        main(c);
    }
}
```

```yanlis
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        ctx.get("Fiyat").label(yazi(c));
    }
}
```

```yanlis
function yazi(c)
{
    return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label(yazi(c)).id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
    }

    ctx.get("fiyat").label("§6" + miktar + " altın");
}
```

```ipucu
Tek satır yeter: `ctx.get("fiyat").label(yazi(c));` Yeri, deftere yazan satırın hemen altı.
```

```denetim
function fiyat(d, kim) { return d.pencere(kim).bul("fiyat").goz.replace(/§./g, ""); }
dene("Teklif verince fiyat ekranda değişiyor", function (d) { d.calistir(); d.doldur("miktar", 120); d.tikla("ver"); d.olsun(d.puan("fiyat", true) === 120, "120 teklif edildi ama defterdeki fiyat " + d.puan("fiyat", true) + "."); d.olsun(fiyat(d) === "120 altın", "120 teklif edildi, ekranda \"" + fiyat(d) + "\" yazıyor. Pencere deftere bakmaz; yazıyı sen değiştirmelisin."); });
dene("Düşük teklif fiyatı bozmuyor", function (d) { d.calistir(); d.doldur("miktar", 120); d.tikla("ver"); d.doldur("miktar", 90); d.tikla("ver"); d.olsun(fiyat(d) === "120 altın", "Fiyat 120 iken 90 teklif edildi. Ekranda \"120 altın\" kalmalıydı, \"" + fiyat(d) + "\" var."); });
dene("Pencere yeniden açılmıyor, yazılan yerinde kalıyor", function (d) { d.calistir(); d.doldur("miktar", 135); d.tikla("ver"); var m = d.pencere().bul("miktar").deger; d.olsun(m === 135, "Kutuda 135 yazılıydı, tekliften sonra " + m + " oldu. Pencereyi baştan açmak oyuncunun yazdığını siler; yazıyı yerinde değiştir."); });
```

## Başkası teklif verince
bravo: Teklifi veren kim olursa olsun, pencereye bakan herkes aynı anda gördü.
ortam: {"taze": true, "oyuncular": ["Ece", "Kaan"], "kontrol": ["paket"], "paketler": [["Ece 150 versin", {"miktar": 150, "ver": 2}, "ver", "Ece"], ["Kaan 200 versin", {"miktar": 200, "ver": 2}, "ver", "Kaan"]]}

Oyunun altında iki düğme var: Ece ve Kaan aynı pencereyi açıp teklif verir. Bas ve kendi ekranına bak: fiyat arttı, sende değişmedi.

Mappet yalnız **düğmeye basan** oyuncuya kendiliğinden yollar. Ötekiler için iki şey gerekir: onların penceresini bulmak ve `sendToPlayer()` demek.

```javascript
var ctx = oyuncu.getUIContext();     // penceresi yoksa null

ctx.get("fiyat").label("...");
ctx.sendToPlayer();                  // şimdi yolla
```

Tuzak: penceresi açık olan herkes **bu** pencereye bakmıyor olabilir. Biri marketteyse onda `fiyat` yoktur ve `get` null döner. İkisini de sor.

```gorev
`herkese(c)` fonksiyonunu yaz: çevrimiçi oyuncuları gez, penceresi olmayanı ve içinde `fiyat` bulunmayanı atla, kalanların `fiyat` ve `sahip` yazılarını değiştirip yolla.
```

```baslangic
function herkese(c)
{
    var s = c.getServer().getStates();
    var ctx = c.getSubject().getUIContext();

    ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
    ctx.get("sahip").label("§7" + s.getString("sahip"));
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```cozum
function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.sendToPlayer();
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```baska
function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
            ctx.get("sahip").label("§7" + s.getString("sahip"));
            ctx.sendToPlayer();
        }
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.sendToPlayer();
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx)
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.sendToPlayer();
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```ipucu
Döngünün başı: `var ctx = liste.get(i).getUIContext();` Ardından `if (!ctx || !ctx.get("fiyat")) { continue; }`. Sırası önemli: `ctx` null ise `get` sorulamaz.
```

```denetim
function yazi(d, id, kim) { return d.pencere(kim).bul(id).goz.replace(/§./g, ""); }
function ac(d, ad) { var p = d.ortam.sunucu.getPlayer(ad); d._bak(d.ortam.tetikle("main", p)); return p; }
dene("Ece teklif verince sende de değişiyor", function (d) { d.calistir(); var e = ac(d, "Ece"); d.doldur("miktar", 150, e); d.tikla("ver", e); d.olsun(yazi(d, "fiyat", e) === "150 altın", "Teklifi veren Ece'nin ekranında \"" + yazi(d, "fiyat", e) + "\" yazıyor."); d.olsun(yazi(d, "fiyat") === "150 altın", "Ece 150 verdi, senin ekranında hâlâ \"" + yazi(d, "fiyat") + "\" yazıyor. Onun penceresini bulup sendToPlayer() dedin mi?"); d.olsun(yazi(d, "sahip") === "Ece", "Fiyatın altında Ece yazmalıydı, \"" + yazi(d, "sahip") + "\" var."); });
dene("Başka pencereye bakan oyuncu işi bozmuyor", function (d) { var k = d.ortam.sunucu.getPlayer("Kaan"); k.openUI(d.ortam.mappet.createUI()); d.calistir(); var e = ac(d, "Ece"); d.doldur("miktar", 150, e); d.tikla("ver", e); d.olsun(yazi(d, "fiyat") === "150 altın", "Kaan'ın önünde başka bir pencere varken teklif sana ulaşmadı: \"" + yazi(d, "fiyat") + "\"."); });
dene("Senin yazdığın sayı silinmiyor", function (d) { d.calistir(); d.doldur("miktar", 175); var e = ac(d, "Ece"); d.doldur("miktar", 150, e); d.tikla("ver", e); var m = d.pencere().bul("miktar").deger; d.olsun(m === 175, "Kutunda 175 yazıyordu, Ece teklif verince " + m + " oldu."); });
dene("Biri başka pencerede, biri penceresizken sıra devam ediyor", function (d) { d.ortam.sunucu.getPlayer("Ece").openUI(d.ortam.mappet.createUI()); var k = ac(d, "Kaan"); d.doldur("miktar", 150, k); d.tikla("ver", k); d.olsun(yazi(d, "fiyat", k) === "150 altın", "Sen pencereyi hiç açmamıştın, Ece'nin önünde başka bir pencere vardı; Kaan'ın ekranı güncellenmedi. Uygun olmayanı atlarken return değil continue yaz."); });
```

## Pencereyi kapattı
bravo: Önce sor, sonra yolla.

Ece fiyata bakıp Esc'e bastı. Az sonra Kaan teklif verdi. Script herkesi sırayla gezerken Ece'ye geldi. Ne olmalı?

```secenek
- [ ] Güncelleme yollanır, pencere yeniden açılır. :: Güncelleme pencere açmaz. Yalnız açık duran pencerenin içini değiştirir.
- [ ] Pencereyi onun için baştan açmak gerekir. :: Oyuncu kapattıysa bakmak istemiyordur. Önüne zorla pencere açmak onu kızdırır.
- [x] Atlanır: kapanan pencereye güncelleme boşa iştir. :: Kapanınca `getUIContext()` null döner. Kapanış anında çalışan handler'da da `isClosed()` true olur. İkisinde de dur.
- [ ] Fiyat Ece için saklanır, pencereyi açınca hepsi sırayla gelir. :: Böyle bir kuyruk yok. Pencere açılırken `main` en son fiyatı defterden zaten okur.
```

## Canlı açık artırma
bravo: Tek saat bütün pencereleri besliyor, kimse bakmayınca da duruyor.
ortam: {"izle": 2, "oyuncular": ["Ece", "Kaan"], "kontrol": ["paket"], "paketler": [["Ece 150 versin", {"miktar": 150, "ver": 2}, "ver", "Ece"], ["Kaan 200 versin", {"miktar": 200, "ver": 2}, "ver", "Kaan"]]}

Şimdi süre. Saniyede bir çalışan bir döngü bütün pencereleri tazeleyecek. Dört ayrıntısı var:

1. **Süreyi sayma, hesapla.** Deftere bitiş anını yaz, kalan her seferinde `bitis - Date.now()` olsun. Döngü bir an takılsa bile saat doğru kalır.
2. **Tek döngü.** `main` her açılışta çalışır. Her açılışta döngü başlatırsan on kişi on döngü demektir.
3. **Kimse bakmıyorsa dur.** Boş salona anons yapılmaz.
4. Döngünün içinden kurulan iş bir tick geç kalır, saniyede bir için **19** yazılır.

"Döngü dönüyor mu?" bilgisi en üstteki `donuyor` değişkeninde durur. Bunu deftere yazma: sunucu kapanınca döngü ölür ama defterdeki `true` kalır, saat bir daha hiç başlamaz.

```gorev
1. `main`: `donuyor` değilse `true` yap ve `tazele`yi 19 tick sonraya kur.
2. `tazele`: `herkese(c)` kaç kişinin baktığını dönüyor. Bakan varsa kendini yeniden kur, yoksa `donuyor` yine `false` olsun.
```

```baslangic
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    herkese(c);
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```cozum
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    donuyor = herkese(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(19, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```baska
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    if (herkese(c) === 0)
    {
        donuyor = false;
        return;
    }

    c.scheduleScript(19, tazele);
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(19, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    donuyor = herkese(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    c.scheduleScript(19, tazele);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    herkese(c);
    c.scheduleScript(19, tazele);
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(19, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var bakan = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        bakan++;
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    }

    return bakan;
}

function tazele(c)
{
    if (herkese(c) > 0)
    {
        c.scheduleScript(19, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(19, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```ipucu
`tazele` tek satırda iki işi çözer: `donuyor = herkese(c) > 0;` Bakan varsa true, yoksa false olur. Altına `if (donuyor)` ile kurma satırını koy.
```

```denetim
function sure(d) { return Number(d.pencere().bul("sure").goz.replace(/[^0-9]/g, "")); }
dene("Süre saniyede bir iniyor", function (d) { d.calistir(); d.olsun(sure(d) === 60, "Açılışta 60 saniye görünmeliydi, " + sure(d) + " var."); d.bekle(200); var s = sure(d); d.olsun(s >= 49 && s <= 51, "10 saniye geçti, ekranda 50 civarı olmalıydı ama " + s + " yazıyor. Döngü kendini yeniden kuruyor mu?"); });
dene("Beş kişi de açsa tek döngü var", function (d) { d.calistir(); ["Ece", "Kaan", "Ece", "Kaan"].forEach(function (ad) { d.bekle(3); d._bak(d.ortam.tetikle("main", d.ortam.sunucu.getPlayer(ad))); }); var n = d.ortam.kuyruk.length; d.olsun(n > 0, "Pencere açıldı ama tazele hiç kurulmadı."); d.olsun(n === 1, "Pencere beş kez açıldı ve " + n + " döngü birden dönüyor. Başlatmadan önce donuyor değişkenine bak."); });
dene("Kimse bakmayınca duruyor, açılınca yine başlıyor", function (d) { d.calistir(); d.bekle(30); d.kapat(); d.bekle(45); d.olsun(d.ortam.kuyruk.length === 0, "Pencere kapandı, iki saniye geçti ama döngü hâlâ dönüyor. herkese(c) 0 dönünce kendini kurma."); d.calistir(); var a = sure(d); d.bekle(100); d.olsun(sure(d) <= a - 4, "Pencere yeniden açıldı ama saat " + a + " saniyede kaldı. Döngü durunca donuyor yine false olmalı."); });
```

## Yalnız değişeni yolla
bravo: Saniyede beş kez bakıyor, bir kez yolluyor. Göz farkı görmez, ağ görür.
ortam: {"izle": 2, "oyuncular": ["Ece"], "kontrol": ["paket"], "paketSay": true, "paketler": [["Ece 150 versin", {"miktar": 150, "ver": 2}, "ver", "Ece"]]}

Sunucu yorulunca bir saniye 20 tickten uzun sürer. O zaman saniyede bir bakan saat bazen bir sayıyı atlar: 42, 40. Çözüm daha sık bakmak: 4 tickte bir.

Ama şimdi saniyede beş paket gidiyor, dördü aynı yazıyı taşıyor. **Çalıştır**'a bas, sol üstteki sayaca bak. Her paket ayrıca oyuncunun ekranında bütün pencereyi yeniden dizdirir.

`label` aynı yazıyı versen de "değişti" sayar. Karşılaştırmak sana düşer: ekranda duranı aklında tut, farklıysa yolla.

```gorev
`tazele` 4 tickte bir bakmaya devam etsin ama `herkese(c)`yi yalnız kalan saniye **değiştiğinde** çağırsın. Son yazılan sayıyı en üstteki `sonSure` değişkeninde tut.
```

```baslangic
var donuyor = false;
var sonSure = -1;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function herkese(c)
{
    var s = c.getServer().getStates();

    bakanlar(c).forEach(function (ctx)
    {
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    });
}

function tazele(c)
{
    herkese(c);

    donuyor = bakanlar(c).length > 0;

    if (donuyor)
    {
        c.scheduleScript(3, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(3, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```cozum
var donuyor = false;
var sonSure = -1;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function herkese(c)
{
    var s = c.getServer().getStates();

    bakanlar(c).forEach(function (ctx)
    {
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    });
}

function tazele(c)
{
    var simdi = kalan(c);

    if (simdi !== sonSure)
    {
        sonSure = simdi;
        herkese(c);
    }

    donuyor = bakanlar(c).length > 0;

    if (donuyor)
    {
        c.scheduleScript(3, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(3, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```baska
var donuyor = false;
var sonSure = -1;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function herkese(c)
{
    var s = c.getServer().getStates();

    bakanlar(c).forEach(function (ctx)
    {
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    });
}

function tazele(c)
{
    if (kalan(c) !== sonSure)
    {
        herkese(c);
        sonSure = kalan(c);
    }

    donuyor = bakanlar(c).length > 0;

    if (donuyor)
    {
        c.scheduleScript(3, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(3, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;
var sonSure = -1;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function herkese(c)
{
    var s = c.getServer().getStates();

    bakanlar(c).forEach(function (ctx)
    {
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    });
}

function tazele(c)
{
    var simdi = kalan(c);

    if (simdi !== sonSure)
    {
        herkese(c);
    }

    donuyor = bakanlar(c).length > 0;

    if (donuyor)
    {
        c.scheduleScript(3, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(3, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;
var sonSure = -1;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function herkese(c)
{
    var s = c.getServer().getStates();

    bakanlar(c).forEach(function (ctx)
    {
        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + s.getString("sahip"));
        ctx.get("sure").label("Kalan: " + kalan(c));
        ctx.sendToPlayer();
    });
}

function tazele(c)
{
    herkese(c);

    donuyor = bakanlar(c).length > 0;

    if (donuyor)
    {
        c.scheduleScript(39, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (kalan(c) === 0)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "Teklif yok");
        s.setNumber("bitis", Date.now() + 60000);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);

    if (!donuyor)
    {
        donuyor = true;
        c.scheduleScript(39, tazele);
    }
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```ipucu
Kalanı bir değişkene al: `var simdi = kalan(c);` `simdi !== sonSure` ise önce `sonSure = simdi;` yaz, sonra `herkese(c)` de.
```

```denetim
function sure(d) { return Number(d.pencere().bul("sure").goz.replace(/[^0-9]/g, "")); }
dene("On saniyede on paket", function (d) { d.calistir(); d.bekle(10); var a = d.pencere().guncelleme; d.bekle(200); var n = d.pencere().guncelleme - a; d.olsun(n <= 12, "10 saniyede " + n + " paket gitti. Saniye değişmediyse herkese(c) çağrılmamalı."); d.olsun(n >= 9, "10 saniyede yalnız " + n + " paket gitti, saat takılıyor. Saniye her değiştiğinde bir paket gitmeli."); });
dene("Hiçbir saniye atlanmıyor", function (d) { d.calistir(); d.bekle(10); var once = sure(d); for (var i = 0; i < 100; i++) { d.bekle(1); var s = sure(d); d.olsun(once - s <= 1, "Ekrandaki süre " + once + " iken " + s + " oldu, arada bir sayı atlandı. tazele 4 tickte bir bakmayı sürdürsün."); once = s; } });
dene("Teklif beklemeden görünüyor", function (d) { d.calistir(); d.bekle(10); var e = d.ortam.sunucu.getPlayer("Ece"); d._bak(d.ortam.tetikle("main", e)); d.doldur("miktar", 150, e); d.tikla("ver", e); d.olsun(/150/.test(d.pencere().bul("fiyat").goz), "Ece 150 verdi ama fiyat hemen değişmedi: \"" + d.pencere().bul("fiyat").goz.replace(/§./g, "") + "\"."); });
```

## Göze çarpsın
bravo: Pencere kayarak geldi, düğme fareyi hissediyor, teklif de köşeden haber veriyor.
ortam: {"taze": true, "oyuncular": ["Ece"], "kontrol": ["paket"], "paketler": [["Ece 150 versin", {"miktar": 150, "ver": 2}, "ver", "Ece"], ["Ece 180 versin", {"miktar": 180, "ver": 3}, "ver", "Ece"]]}

Fiyat sessizce değişirse oyuncu fark etmez. Dört küçük araç var:

- `ui.transition("slide_up")`: **pencere** kayarak açılır.
- `.animate("zoom")`: **bileşen** açılırken bir kez büyür.
- `.hover("pulse")` ve `.click("pulse")`: üstüne gelince, basılınca kıpırdar.
- `ctx.notify("...")`: sağ üstten bildirim çıkar.

Tuzak: `animate` pencere açılırken oynar. Fiyat değişince yeniden `animate` yazmak bir şey göstermez, o hareketin süresi çoktan dolmuştur. Sonradan olan değişikliği `notify` ile ya da renkle duyurursun.

`updateDelay` da burada işe yarar: yazı ve sayı kutusu, oyuncu durunca 200 ms bekleyip haber verir. Handler'ın her haberde ağır bir iş yapıyorsa `updateDelay(600)` ile beklemeyi uzat.

```gorev
1. Pencere `slide_up` ile açılsın, **Teklif ver** düğmesi `hover("pulse")` ile kıpırdasın.
2. Teklif gelince pencereye bakan **herkese** `Ece 150 altın verdi` bildirimi gitsin.
```

```baslangic
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
        });
    }
}
```

```cozum
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background().transition("slide_up");
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").hover("pulse").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
            o.notify(p.getName() + " " + miktar + " altın verdi");
        });
    }
}
```

```baska
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background().transition("slide_up", 400);
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").hover("pulse").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
            o.notify("§e" + p.getName() + " §f" + miktar + " altın verdi", 0xffaa00, 5000);
        });
    }
}
```

```yanlis
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background().transition("slide_up");
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").hover("pulse").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
            ctx.notify(p.getName() + " " + miktar + " altın verdi");
        });
    }
}
```

```yanlis
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background().transition("slide_up");
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").hover("pulse").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
            o.get("fiyat").animate("pulse");
        });
    }
}
```

```yanlis
function bakanlar(c)
{
    var liste = c.getServer().getAllPlayers();
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (ctx && ctx.get("fiyat"))
        {
            sonuc.push(ctx);
        }
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!s.has("fiyat"))
    {
        s.setNumber("fiyat", 100);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").animate("pulse").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver")
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);

        bakanlar(c).forEach(function (o)
        {
            o.get("fiyat").label("§6" + miktar + " altın");
            o.sendToPlayer();
            o.notify(p.getName() + " " + miktar + " altın verdi");
        });
    }
}
```

```ipucu
`transition` pencerenin işidir: `mappet.createUI(...).background().transition("slide_up")`. Bildirim ise döngünün içinde, o anki pencereye gider: `o.notify(...)`.
```

```denetim
dene("Pencere kayarak açılıyor, düğme kıpırdıyor", function (d) { d.calistir(); d.pencere(); var g = d.oyuncu.getUIContext()._.ekran.gecis; d.olsun(g && g.ad === "slide_up", "Pencerede slide_up geçişi yok" + (g ? ", \"" + g.ad + "\" var" : "") + ". ui.transition(\"slide_up\") yaz."); d.olsun(d.pencere().bul("ver").ustCan === "pulse", "Teklif ver düğmesinde hover(\"pulse\") yok."); });
dene("Ece'nin teklifi sana bildirim olarak geliyor", function (d) { d.calistir(); var e = d.ortam.sunucu.getPlayer("Ece"); d._bak(d.ortam.tetikle("main", e)); d.doldur("miktar", 150, e); d.tikla("ver", e); var b = d.pencere().bildirim, x = d.pencere(e).bildirim; d.olsun(b.length > 0, "Ece 150 verdi ama senin ekranında bildirim çıkmadı. " + (x.length ? "Bildirim yalnız Ece'ye gitti; döngüdeki pencereye yolla." : "Döngünün içinde o.notify(...) çağır.")); d.olsun(b.length === 1, "Sana aynı teklif için " + b.length + " bildirim geldi, 1 olmalıydı."); d.olsun(/Ece/.test(b[0]) && /150/.test(b[0]), "Bildirimde teklif verenin adı ve 150 geçmeliydi: \"" + b[0] + "\"."); d.olsun(x.length === 1, "Teklifi veren Ece'ye " + x.length + " bildirim gitti, 1 olmalıydı."); });
```

## Zor hali: son saniye kurnazlığı
bravo: Son saniyeye saklanan teklif artık herkese on saniye daha kazandırıyor.
ortam: {"izle": 2, "oyuncular": ["Ece", "Kaan"], "kontrol": ["paket"], "paketler": [["Ece 150 versin", {"miktar": 150, "ver": 2}, "ver", "Ece"], ["Kaan 200 versin", {"miktar": 200, "ver": 2}, "ver", "Kaan"]]}

Kurnaz oyuncu son saniyeyi bekler, bir altın fazla verip kaçar. Gerçek açık artırmalar buna karşı süreyi uzatır.

Bir de bitiş var: süre dolunca kazanan **bir kez** ilan edilmeli, düğme kapanmalı.

Denemek kolay olsun diye artırma burada 20 saniye.

```gorev
1. Kalan 10 saniye ya da daha azken gelen geçerli teklif, bitişi 10 saniye ileri alsın. `bitis` milisaniye tutar: 10 saniye `10000` eder.
2. Süre dolunca `bitir(c)` bir kez çalışsın: sohbete `Kazanan: Ece, 150 altın` yazsın, bütün açık pencerelerde `ver` düğmesini kapatsın. Teklif yoksa `Satılmadı` yazsın.
```

```baslangic
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```cozum
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.get("ver").enabled(sure > 0);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
    var s = c.getServer().getStates();
    var sahip = s.getString("sahip");

    c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
    else
    {
        bitir(c);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());

        if (kalan(c) <= 10)
        {
            s.setNumber("bitis", s.getNumber("bitis") + 10000);
        }

        herkese(c);
    }
}
```

```baska
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.get("ver").enabled(sure > 0);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
    var s = c.getServer().getStates();
    var sahip = s.getString("sahip");

    c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
    else
    {
        bitir(c);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());

        if (s.getNumber("bitis") - Date.now() <= 10000)
        {
            s.add("bitis", 10000);
        }

        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.get("ver").enabled(sure > 0);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
    var s = c.getServer().getStates();
    var sahip = s.getString("sahip");

    c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
    else
    {
        bitir(c);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());

        s.setNumber("bitis", s.getNumber("bitis") + 10000);

        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.get("ver").enabled(sure > 0);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
    var s = c.getServer().getStates();
    var sahip = s.getString("sahip");

    c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
    else
    {
        bitir(c);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (kalan(c) <= 10)
    {
        s.setNumber("bitis", s.getNumber("bitis") + 10000);
    }

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());
        herkese(c);
    }
}
```

```yanlis
var donuyor = false;

function kalan(c)
{
    var ms = c.getServer().getStates().getNumber("bitis") - Date.now();

    return Math.max(0, Math.ceil(ms / 1000));
}

function herkese(c)
{
    var s = c.getServer().getStates();
    var liste = c.getServer().getAllPlayers();
    var sure = kalan(c);

    for (var i = 0; i < liste.size(); i++)
    {
        var ctx = liste.get(i).getUIContext();

        if (!ctx || !ctx.get("fiyat"))
        {
            continue;
        }

        ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");
        ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));
        ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);
        ctx.sendToPlayer();
    }
}

function bitir(c)
{
    var s = c.getServer().getStates();
    var sahip = s.getString("sahip");

    c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");
}

function tazele(c)
{
    herkese(c);
    donuyor = kalan(c) > 0;

    if (donuyor)
    {
        c.scheduleScript(19, tazele);
    }
    else
    {
        bitir(c);
    }
}

function main(c)
{
    var p = c.getSubject();
    var s = c.getServer().getStates();

    if (!donuyor)
    {
        s.setNumber("fiyat", 100);
        s.setString("sahip", "");
        s.setNumber("bitis", Date.now() + 20000);

        donuyor = true;
        c.scheduleScript(19, tazele);
    }

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(4);

    kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);
    kutu.label("§lEski kılıç").h(12);
    kutu.label("").id("fiyat").h(12);
    kutu.label("").id("sahip").h(12);
    kutu.label("").id("sure").h(12);
    kutu.trackpad(110).id("miktar").integer().h(18);
    kutu.button("Teklif ver").id("ver").h(18);

    p.openUI(ui);
    herkese(c);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var s = c.getServer().getStates();

    if (ctx.isClosed() || ctx.getLast() !== "ver" || kalan(c) === 0)
    {
        return;
    }

    var miktar = ctx.getData().getInt("miktar");

    if (miktar > s.getNumber("fiyat"))
    {
        s.setNumber("fiyat", miktar);
        s.setString("sahip", p.getName());

        if (kalan(c) <= 10)
        {
            s.setNumber("bitis", s.getNumber("bitis") + 10000);
        }

        herkese(c);
    }
}
```

```ipucu
Uzatma, teklif **kabul edildikten sonra** yapılır; yoksa düşük teklif vererek de süre uzatılır. Bitiş için `tazele`nin sonuna `else { bitir(c); }` yeter: döngü yalnız süre dolunca durduğu için bir kez çalışır.
```

```denetim
function sure(d) { return Number(d.pencere().bul("sure").goz.replace(/§./g, "").replace(/[^0-9]/g, "")); }
function ver(d, ad, n) { var p = d.ortam.sunucu.getPlayer(ad); if (!p.getUIContext()) d._bak(d.ortam.tetikle("main", p)); d.doldur("miktar", n, p); d.tikla("ver", p); }
dene("Son on saniyedeki teklif süreyi uzatıyor", function (d) { d.calistir(); d.bekle(280); var a = sure(d); ver(d, "Ece", 150); var b = sure(d); d.olsun(b - a >= 9 && b - a <= 10, "Kalan " + a + " saniyeyken Ece teklif verdi, süre " + b + " oldu. 10 saniye eklenmeliydi."); });
dene("Erken ya da düşük teklif süreyi uzatmıyor", function (d) { d.calistir(); d.bekle(40); var a = sure(d); ver(d, "Ece", 150); d.olsun(sure(d) <= a, "Kalan " + a + " saniyeyken gelen teklif süreyi " + sure(d) + " yaptı. Yalnız son 10 saniyede uzat."); d.bekle(260); a = sure(d); ver(d, "Kaan", 120); d.bekle(25); d.olsun(sure(d) <= a, "Fiyat 150 iken 120 teklif eden Kaan süreyi " + a + " saniyeden " + sure(d) + " saniyeye çıkardı. Uzatma, kabul edilen teklifin işidir."); });
dene("Bitince kazanan bir kez ilan ediliyor", function (d) { d.calistir(); d.bekle(40); ver(d, "Ece", 150); d.bekle(600); var l = d.sohbet().map(function (m) { return m.replace(/§./g, ""); }).filter(function (m) { return /Kazanan/.test(m); }); d.olsun(l.length === 1, "Süre doldu, kazanan " + l.length + " kez ilan edildi. 1 kez olmalıydı."); d.olsun(/Ece/.test(l[0]) && /150/.test(l[0]), "İlanda Ece ve 150 geçmeliydi: \"" + l[0] + "\"."); d.olsun(!d.pencere().bul("ver").acik, "Artırma bitti ama Teklif ver düğmesi hâlâ açık."); });
dene("Teklif yoksa satılmadı", function (d) { d.calistir(); d.bekle(500); d.olsun(d.sohbet().some(function (m) { return /Satılmadı/.test(m); }), "Kimse teklif vermeden süre doldu, sohbete Satılmadı yazılmalıydı."); });
dene("Tam 10 saniye kala da uzuyor", function (d) { d.calistir(); for (var i = 0; i < 300 && sure(d) > 10; i++) d.bekle(1); ver(d, "Ece", 150); var b = sure(d); d.olsun(b === 20, "Kalan tam 10 saniyeyken teklif geldi, süre 20 olmalıydı, " + b + " oldu. 10 da son saniyelerdendir: <= 10"); });
```

## Kendi oyununda yap

Burada Ece ile Kaan'ı düğmeler oynadı. Gerçek oyunda ikinci bir oyuncu gerekir.

```liste
- Son adımdaki scripti **Scriptler** bölümüne koy, bir arkadaşınla aynı anda aç. :: Yeni script oluştur, kodu yapıştır, kaydet. İkiniz de `/mp script exec @s <script adı>` yazın ya da scripti bir bloğa bağla.
- Arkadaşın teklif versin, sen ekranına bak. :: Fiyat sende de aynı anda artmalı. Artmıyorsa `sendToPlayer()` satırına bak.
- Kutuna bir sayı yaz, gönderme. Arkadaşın teklif versin. :: Yazdığın sayı yerinde durmalı. Siliniyorsa pencere yeniden açılıyordur.
- İkiniz de kapatıp yeniden açın. :: Süre hızlanmamalı, kazanan bir kez ilan edilmeli.
```

## Son

- Açık pencereyi yeniden açma. `ctx.get("kimlik")` ile parçayı bul, yerinde değiştir.
- Handler bitince Mappet yalnız basan oyuncuya yollar. Ötekilere `sendToPlayer()` gerekir.
- `getUIContext()` null olabilir, pencere başka bir pencere olabilir. İkisini de sor.
- Bir döngü herkese yeter. Kimse bakmıyorsa dursun, yazı değişmediyse yollamasın.

Pencerelerin artık çalışıyor ama hepsi aynı mavi düğmelerden oluşuyor. Sıradaki derste kendi market kartını **çizeceksin**: çerçeve, gölge, resim ve üstüne gelince parlayan bir yüz.
