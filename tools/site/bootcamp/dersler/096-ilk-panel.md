# İlk panelin
slug: ilk-panel
seviye: zor
bolum: Arayüz
sure: 13
simge: ender_pearl
ozet: createUI ile bir pencere aç, düğmeye basılınca sunucuda işini yap.
hedef: Ekranda düğmeli bir pencere açacak, basılan düğmeyi tanıyacak ve oyuncuyu istediği yere ışınlayacaksın.

Şimdiye kadar oyuncu seninle sohbetten konuştu: `!isinlan koy` yazdı, sen de anladın. Yazım hatası yaptığında ise hiçbir şey olmadı.

Bu konuda oyuncunun önüne **pencere** koyacaksın: düğmeler, kutular, listeler. Mappet bunu scriptten kurar. Oyuncuya ek bir şey yükletmezsin, çünkü oyuncuda Mappet zaten var.

Bir pencere iki parçadır:

- `main` pencereyi **tarif eder** ve oyuncuya yollar.
- `handler`, oyuncu bir şeye bastığında sunucuda çalışır.

Lokanta gibi düşün. `main` menüyü masaya bırakır. `handler` siparişi alan garsondur; müşteri parmağını bir yemeğe koyana kadar bekler.

## Ekranı aç
bravo: Karanlık zemin ve üstünde bir yazı. İlk pencereni açtın.

```javascript
var ui = mappet.createUI(c, "handler").background();
p.openUI(ui);
```

- `createUI(c, "handler")` boş bir pencere hazırlar. İkinci bilgi, basılınca çalışacak fonksiyonun **adıdır**. Tırnak içinde yazılır, sonunda parantez olmaz.
- `.background()` arkadaki oyunu karartır. Yazmazsan pencere saydam kalır ve yazılar otların arasında kaybolur.
- `p.openUI(ui)` pencereyi oyuncuya yollar. Bu satır yoksa ekranda hiçbir şey olmaz, hata da çıkmaz.

Pencereye bir yazı koymak için `ui.label("...")` kullanırsın. Nerede ve ne kadar büyük duracağını hemen arkasına eklersin: `.xy(20, 20)` köşeden uzaklığı, `.wh(160, 20)` genişliği ve yüksekliğidir.

```gorev
1. `ui.label("§lIşınlanma")` ile başlığı koy; arkasına `.xy(20, 20).wh(160, 20)` ekle.
2. En sona `p.openUI(ui);` yaz.
3. **Çalıştır**'a bas, pencereyi gör. Sonra Esc'e ya da **Kapat** düğmesine basıp kapat.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();


}

function handler(c)
{
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").xy(20, 20).wh(160, 20);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").xy(20, 20).wh(160, 20);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    p.openUI(ui);

    ui.label("§lIşınlanma").xy(20, 20).wh(160, 20);
}

function handler(c)
{
}
```

```ipucu
Pencere açılmıyorsa `p.openUI(ui);` satırı eksiktir. `ui` pencerenin tarifidir, onu yollayan `openUI`dir.
```

```ipucu
Pencere açılıyor ama yazı yoksa sıraya bak. `openUI` tarifin o anki halini yollar; sonra eklenen yazı oyuncuya gitmez.
```

```denetim
dene("Pencere açılıyor", function (d) { d.calistir(); d.olsun(d.arayuz(), "Kod çalıştı ama pencere açılmadı. p.openUI(ui) yazıldı mı?"); });
dene("Başlık görünüyor", function (d) { d.calistir(); var u = d.pencere(); d.olsun(u.yazilar.length, "Pencere açıldı ama içi boş. Yazı openUI satırından önce eklenmeli."); d.olsun(sade(u.yazilar[0]) === "isinlanma", "Başlıkta \"" + u.yazilar[0] + "\" yazıyor; Işınlanma bekleniyordu."); });
dene("Arka plan karanlık, pencere kapanabiliyor", function (d) { d.calistir(); d.olsun(d.pencere().arka, ".background() kalkmış; yazı oyunun üstünde okunmaz."); d.olsun(d.kapat(), "Pencere Esc ile kapanmıyor."); });
```

## Ortaya oturt
bravo: Artık ekran büyük de olsa küçük de olsa başlık ortada.

`.xy(20, 20)` senin ekranında güzel durur. Ama her oyuncunun ekranı başka boydadır. Bu yüzden yeri **oranla** söylersin:

- `.rxy(0.5, 0.3)` enin yarısı, boyun onda üçü demektir. Baştaki r, "relative" yani "ekrana göre" sözünden gelir.
- `.wh(160, 20)` boyutu hâlâ pikseldir.

Bir tuzak var. `rxy` bileşenin **sol üst köşesini** oraya koyar. Köşe ortadadır, kendisi sağa taşar. Bir resmi duvara köşesinden değil ortasından asmak istersin; çiviyi nereye çakacağını `anchor` söyler:

- `.anchor(0.5, 0.5)` bileşeni tam ortasından tutar. `0` baş, `1` son demektir.

Başlıkta bir ayar daha var: `.labelAnchor(0.5, 0.5)` yazıyı kendi kutusunun içinde ortalar. Düğmenin yazısı zaten ortadadır, orada gerekmez.

```gorev
Başlığı ekranın tam ortasına hizala: yeri `rxy(0.5, 0.3)`, tutuş noktası ortası olsun, yazı da kutusunun ortasında dursun.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20);

    p.openUI(ui);
}

function handler(c)
{
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rx(0.5).ry(0.3).w(200).h(12).anchor(0.5).labelAnchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").xy(133, 62).wh(160, 20).labelAnchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
İki ayrı ortalama var. `anchor` kutuyu ekrana, `labelAnchor` yazıyı kutuya göre ortalar.
```

```denetim
function orta(d, W, H) { d.calistir(); var u = d.pencere(null, W, H), y = u.yer("Işınlanma"); return { u: u, k: y.x + y.w / 2 - W / 2, y: u.yaziYeri("Işınlanma"), kutu: y }; }
dene("Kutu ekranın ortasında", function (d) { var o = orta(d, 427, 240); d.olsun(Math.abs(o.k) <= 2, "Başlığın kutusu ortadan " + Math.abs(Math.round(o.k)) + " piksel " + (o.k > 0 ? "sağda" : "solda") + ". anchor(0.5, 0.5) eklendi mi?"); });
dene("Yazı kutunun ortasında", function (d) { var o = orta(d, 427, 240), f = o.y.x + o.y.w / 2 - 213; d.olsun(Math.abs(f) <= 4, "Kutu ortada ama yazı " + Math.abs(Math.round(f)) + " piksel " + (f > 0 ? "sağda" : "solda") + " duruyor. labelAnchor(0.5, 0.5) yazıyı kutunun ortasına alır."); });
dene("Büyük ekranda da ortada", function (d) { var o = orta(d, 640, 360); d.olsun(Math.abs(o.k) <= 2, "Daha büyük bir ekranda başlık ortadan " + Math.abs(Math.round(o.k)) + " piksel kaydı. Yeri piksel yerine rxy ile ver."); });
```

## Düğme ve adı
bravo: Garson siparişi aldı. Düğmenin üstündeki yazıyı değil, id'sini okudu.

```javascript
ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);
```

`"Köy"` oyuncunun gördüğü yazıdır. `.id("koy")` ise düğmenin sana söylenen adıdır. Yazıyı yarın "Köye dön" yaparsın, id aynı kalır ve kodun bozulmaz.

Basılınca Mappet `handler` fonksiyonunu çalıştırır. Pencerenin bilgisi oyuncudadır:

```javascript
var ctx = p.getUIContext();
var son = ctx.getLast();      // en son dokunulan bileşenin id'si: "koy"
```

**id vermeyi unutma.** Kimliksiz düğmeye basılır, düğme yerinden oynar ama sunucuya hiçbir haber gitmez. Handler çalışmaz, hata da yazmaz. Panel dersleri boyunca en çok bu tuzağa düşülür.

```gorev
1. Başlığın altına `Köy` yazan, id'si `koy` olan bir düğme ekle: `rxy(0.5, 0.45)`, `wh(160, 20)`, ortadan tut.
2. `handler` içinde basılan düğmenin id'sini oyuncuya yolla: `Basılan: koy`.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    p.send("Basılan: " + ctx.getLast());
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    p.send("Basılan: " + ctx.getLast());
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.45).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    p.send("Basılan: " + ctx.getLast());
}
```

```ipucu
Düğmeye basınca hiçbir şey olmuyorsa önce `.id("koy")` var mı diye bak.
```

```ipucu
Düğmenin zemini görünmüyor ve basılmıyorsa `.wh(160, 20)` eksiktir: genişliği ve yüksekliği sıfır kalmıştır.
```

```denetim
dene("Köy düğmesi yerinde", function (d) { d.calistir(); var u = d.pencere(), b = u.varMi("Köy"); d.olsun(b && b.tur === "button", "Pencerede üstünde Köy yazan bir düğme yok."); d.olsun(u.bul("koy"), "Köy düğmesi var ama id'si \"koy\" değil. Kimliksiz düğmeye basılınca sunucuya haber gitmez."); });
dene("Düğmeye basılabiliyor", function (d) { d.calistir(); d.olsun(d.tikla("koy"), "Düğmeye basılamadı: " + d.neden + "."); });
dene("Handler basılanı söylüyor", function (d) { d.calistir(); d.tikla("koy"); d.olsun(d.gordu("basilan: koy"), "Köy'e basınca \"" + d.sonMesaj() + "\" yazdı. ctx.getLast() basılan düğmenin id'sini verir."); });
dene("Yazı getLast'tan geliyor", function (d) { d.calistir(); d.temizle(); d.paket({ deneme: 2 }, "deneme"); d.olsun(d.gordu("basilan: deneme"), "Basılan düğmenin id'si \"deneme\" olsaydı da \"" + d.sonMesaj() + "\" yazacaktı. Adı elle yazma: \"Basılan: \" + ctx.getLast() yaz."); });
```

## Kod nerede çalışır
Oyuncu Ankara'da, sunucun Almanya'da. Oyuncu ekranındaki **Köy** düğmesine bastı. `handler` fonksiyonu hangi bilgisayarda çalışır?

```secenek
- [ ] Oyuncunun bilgisayarında, çünkü pencere orada açık. :: Pencere orada çizilir ama kodun oraya hiç gitmez. Oyuncu senin scriptini göremez.
- [x] Sunucuda; oyuncunun ekranı yalnız neye basıldığını yollar. :: Doğru. Bu yüzden kontrol sende kalır: parayı, yeri, izni sunucudaki kod denetler.
- [ ] İkisinde birden; sonuçlar aynı olsun diye. :: Kod tek yerde, sunucuda çalışır. Oyuncunun ekranı yalnız tarifi çizer ve basılanı bildirir.
```

## Esc de haber verir
bravo: Esc artık yalnızca kapatıyor. Vazgeçen oyuncu olduğu yerde kaldı.

Aşağıdaki pencerede iki düğme var ve kod çalışıyor gibi görünüyor. Ama bir oyuncu şikâyet etti: "Esc'e bastım, kendimi madende buldum!"

Sebebi şu: pencere **kapanınca da** `handler` çalışır. O anda `getLast()` boştur. Kod "köy değilse madendir" dediği için boşu da maden saymış.

Kapanışı `ctx.isClosed()` ile anlarsın. Handler'ın ilk işi hep bu soru olsun:

```javascript
if (ctx.isClosed())
{
    return;
}
```

`p.closeUI()` pencereyi scriptten kapatır. Dikkat: ondan sonra da handler bir kez daha, kapanış haberiyle çalışır. İlk satırdaki soru bu ikinci çalışmayı da karşılar.

```gorev
1. Handler'ın başına kapanış denetimini ekle.
2. "Değilse madendir" yerine madeni de adıyla sor: `son === "maden"`.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.57).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    if (son === "koy")
    {
        p.closeUI();
        p.setPosition(8.5, 64, 6.5);
    }
    else
    {
        p.closeUI();
        p.setPosition(-9.5, 64, 4.5);
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.57).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    var son = ctx.getLast();

    if (son === "koy")
    {
        p.closeUI();
        p.setPosition(8.5, 64, 6.5);
    }
    else if (son === "maden")
    {
        p.closeUI();
        p.setPosition(-9.5, 64, 4.5);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.57).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = ctx.getLast();

    if (son === "koy")
    {
        p.closeUI();
        p.setPosition(8.5, 64, 6.5);
    }
    else
    {
        p.closeUI();
        p.setPosition(-9.5, 64, 4.5);
    }

    if (ctx.isClosed())
    {
        return;
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background().notClosable();

    ui.button("Köy").id("koy").rxy(0.5, 0.45).wh(160, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.57).wh(160, 20).anchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = ctx.getLast();

    if (ctx.isClosed()) return;

    if (son === "koy")
    {
        p.setPosition(8.5, 64, 6.5);
    }
    else if (son === "maden")
    {
        p.setPosition(-9.5, 64, 4.5);
    }
}
```

```ipucu
`isClosed()` sorusu her şeyden önce gelmeli. İşlerden sonra sorarsan iş çoktan yapılmıştır.
```

```denetim
function uzak(d, x, z) { return Math.hypot(d.ben.x - x, d.ben.z - z) < 0.3; }
dene("Esc oyuncuyu yerinde bırakıyor", function (d) { d.calistir(); d.olsun(d.kapat(), "Pencere Esc ile kapanmıyor; vazgeçme yolunu kapatma."); d.bekle(3); d.olsun(uzak(d, 0.5, 0.5), "Esc'e basan oyuncu x " + d.ben.x + ", z " + d.ben.z + " noktasına ışınlandı. Kapanışta handler hiçbir iş yapmamalı."); });
dene("Köy köye götürüyor", function (d) { d.calistir(); d.tikla("koy"); d.bekle(3); d.olsun(uzak(d, 8.5, 6.5), "Köy'e basan oyuncu x " + d.ben.x + ", z " + d.ben.z + " noktasında. Beklenen 8.5 ve 6.5; closeUI'den sonraki kapanış haberi yerini değiştirmiş olabilir."); d.olsun(!d.arayuz(), "Işınlandıktan sonra pencere açık kaldı. p.closeUI() ile kapat."); });
dene("Maden madene götürüyor", function (d) { d.calistir(); d.tikla("maden"); d.bekle(3); d.olsun(uzak(d, -9.5, 4.5), "Maden'e basan oyuncu x " + d.ben.x + ", z " + d.ben.z + " noktasında; beklenen -9.5 ve 4.5."); d.olsun(!d.arayuz(), "Pencere açık kaldı."); });
dene("Kapanış sorusu yazılmış", function (d, kod) { d.calistir(); d.olsun(kod.cagri("isClosed"), "Handler ctx.isClosed() sorusunu sormuyor. Bugün sonuç aynı görünüyor, çünkü kapanışta getLast() boş gelir. Yarın handler'a eklenen bir satır Esc'e basılınca da çalışır."); });
```

## Üç hedefli ışınlanma
ortam: {"bloklar": [["planks", 8, 63, 6], ["planks", 9, 63, 6], ["planks", 8, 63, 7], ["planks", 9, 63, 7], ["stone", -10, 63, 4], ["stone", -9, 63, 4], ["coal_ore", -10, 63, 5], ["stone", -9, 63, 5], ["water", 2, 63, -10], ["water", 3, 63, -10], ["sand", 2, 63, -9], ["sand", 3, 63, -9]]}
bravo: Dördüncü yeri eklemek tek satır. Tablo büyür, kod büyümez.

Üçüncü yer için bir `button` satırı ve bir `else if` daha yazabilirsin. Onuncuda pişman olursun. Yerler bir tabloda dursun, düğmeleri döngü koysun:

```javascript
for (var i = 0; i < YER.length; i++)
{
    ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);
}
```

`ry(0.42, i * 24)` iki bilgi alır: önce oran, sonra eklenecek piksel. Her düğme bir öncekinin 24 piksel altına iner.

Handler'da da aynı tabloyu ararsın: id'si `getLast()` ile aynı olan satırı bul, oraya götür.

```gorev
1. `main` içinde üç yerin düğmesini döngüyle ekle.
2. `handler` içinde basılan yeri tabloda bul; pencereyi kapat, oyuncuyu oraya götür ve `Köy: hoş geldin` gibi yerin adıyla karşıla.
```

```baslangic
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

}
```

```cozum
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    for (var i = 0; i < YER.length; i++)
    {
        ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id === ctx.getLast())
        {
            p.closeUI();
            p.setPosition(YER[i].x, 64, YER[i].z);
            p.send("§a" + YER[i].ad + ": hoş geldin");
        }
    }
}
```

```yanlis
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < YER.length; i++)
    {
        ui.button(YER[i].ad).id(YER[i].id).rxy(0.5, 0.42).wh(160, 20).anchor(0.5, 0.5);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id === ctx.getLast())
        {
            p.closeUI();
            p.setPosition(YER[i].x, 64, YER[i].z);
            p.send("§a" + YER[i].ad + ": hoş geldin");
        }
    }
}
```

```yanlis
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < YER.length; i++)
    {
        ui.button(YER[i].ad).id("yer").rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    p.closeUI();
    p.setPosition(YER[0].x, 64, YER[0].z);
    p.send("§a" + YER[0].ad + ": hoş geldin");
}
```

```ipucu
Yalnız İskele'ye basılıyorsa düğmeler üst üste duruyordur. En son eklenen en üsttedir ve tıklamayı o alır. `ry(0.42, i * 24)` ile aşağı kaydır.
```

```ipucu
Handler'da `for` ile tabloyu gez, `if (YER[i].id === ctx.getLast())` içinde üç iş yap: `closeUI`, `setPosition`, `send`.
```

```denetim
dene("Üç düğme de basılabiliyor", function (d) { d.calistir(); var u = d.pencere(); d.olsun(u.dugmeler.length === 3, "Pencerede " + u.dugmeler.length + " düğme var; üç yerin üçü de görünmeli."); u.dugmeler.forEach(function (b) { d.olsun(u.noktada(u.yer(b.yazi).x + 20, u.yer(b.yazi).y + 10) === u.yer(b.yazi).n, b.yazi + " düğmesinin üstünde başka bir düğme duruyor. Her düğme bir öncekinin altına insin."); }); });
dene("Her düğme kendi yerine götürüyor", function (d) { d.al("YER").forEach(function (y) { d.temizle(); d.calistir(); d.olsun(d.tikla(y.ad), "\"" + y.ad + "\" düğmesine basılamadı: " + d.neden + "."); d.bekle(3); d.olsun(Math.hypot(d.ben.x - y.x, d.ben.z - y.z) < 0.3, y.ad + " düğmesi oyuncuyu x " + d.ben.x + ", z " + d.ben.z + " noktasına götürdü; beklenen " + y.x + " ve " + y.z + "."); d.olsun(d.gordu(y.ad), "\"" + y.ad + ": hoş geldin\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); }); });
dene("Tabloya eklenen yer de çalışıyor", function (d) { d.al("YER").push({ id: "kule", ad: "Kule", x: 5.5, z: 1.5 }); d.calistir(); d.olsun(d.arayuz().bul("kule"), "Tabloya dördüncü bir yer eklendi ama düğmesi çıkmadı. Düğmeleri döngü koysun."); d.tikla("kule"); d.bekle(3); d.olsun(Math.abs(d.ben.x - 5.5) < 0.3, "Kule'ye basan oyuncu Kule'ye gitmedi. Handler da tabloyu aramalı."); });
dene("Işınlanınca pencere kapanıyor", function (d) { d.al("YER").forEach(function (y) { d.calistir(); d.tikla(y.ad); d.bekle(3); d.olsun(!d.arayuz(), "\"" + y.ad + "\" düğmesine basıldı ama pencere hâlâ açık. Handler'da p.closeUI() çağır."); }); });
```

## Zor hali: yalnız açtığı yerler
ortam: {"defter": {"acik_koy": 1, "acik_iskele": 1}, "defterGoster": true, "kontrol": ["paket"], "paketler": [["Hileli: madene git", {"maden": 2}, "maden"]], "bloklar": [["planks", 8, 63, 6], ["planks", 9, 63, 6], ["planks", 8, 63, 7], ["planks", 9, 63, 7], ["stone", -10, 63, 4], ["stone", -9, 63, 4], ["coal_ore", -10, 63, 5], ["stone", -9, 63, 5], ["water", 2, 63, -10], ["water", 3, 63, -10], ["sand", 2, 63, -9], ["sand", 3, 63, -9]]}
bravo: Görünmeyen düğme bir kolaylık, handler'daki soru ise kilit. İkisini de koydun.

Oyuncu bir yeri ilk kez bulduğunda deftere `acik_koy` gibi bir satır yazdığını düşün. Panelde yalnız açtığı yerler görünsün.

Düğmeyi göstermemek yetmez. Pencere oyuncunun bilgisayarındadır ve değiştirilmiş bir oyun, ekranda olmayan bir düğmenin id'sini de yollayabilir. **Oyuncudan gelene güvenme** dersindeki kural burada da geçer: **kararı sunucu verir**, yani handler aynı soruyu bir daha sorar.

Soruyu iki yerde ayrı ayrı yazma, bir fonksiyona koy: `acikMi(p, yer)`.

```gorev
1. `acikMi(p, yer)`: oyuncunun defterinde `"acik_" + yer.id` anahtarı varsa `true` dönsün.
2. `main` yalnız açık yerlerin düğmesini koysun, arada boşluk kalmasın.
3. `handler` kapalı bir yerin id'si gelirse götürmesin, `Orayı henüz bulmadın` yazsın. Oyunun altındaki **Hileli: madene git** düğmesi tam bunu dener; önce pencereyi aç.
```

```baslangic
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function acikMi(p, yer)
{
    return true;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    for (var i = 0; i < YER.length; i++)
    {
        ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id === ctx.getLast())
        {
            p.closeUI();
            p.setPosition(YER[i].x, 64, YER[i].z);
        }
    }
}
```

```cozum
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function acikMi(p, yer)
{
    return p.getStates().has("acik_" + yer.id);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var sira = 0;

    ui.label("§lIşınlanma").rxy(0.5, 0.3).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    for (var i = 0; i < YER.length; i++)
    {
        if (acikMi(p, YER[i]))
        {
            ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, sira * 24).wh(160, 20).anchor(0.5, 0.5);
            sira++;
        }
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id !== ctx.getLast())
        {
            continue;
        }

        if (!acikMi(p, YER[i]))
        {
            p.send("§cOrayı henüz bulmadın");
            return;
        }

        p.closeUI();
        p.setPosition(YER[i].x, 64, YER[i].z);
    }
}
```

```yanlis
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function acikMi(p, yer)
{
    return p.getStates().has("acik_" + yer.id);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var sira = 0;

    for (var i = 0; i < YER.length; i++)
    {
        if (acikMi(p, YER[i]))
        {
            ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, sira * 24).wh(160, 20).anchor(0.5, 0.5);
            sira++;
        }
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id === ctx.getLast())
        {
            p.closeUI();
            p.setPosition(YER[i].x, 64, YER[i].z);
        }
    }
}
```

```yanlis
var YER = [
    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },
    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },
    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }
];

function acikMi(p, yer)
{
    return p.getStates().has("acik_" + yer.id);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < YER.length; i++)
    {
        if (acikMi(p, YER[i]))
        {
            ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);
        }
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < YER.length; i++)
    {
        if (YER[i].id === ctx.getLast())
        {
            if (!acikMi(p, YER[i]))
            {
                p.send("§cOrayı henüz bulmadın");
                return;
            }

            p.closeUI();
            p.setPosition(YER[i].x, 64, YER[i].z);
        }
    }
}
```

```ipucu
Arada boşluk kalıyorsa `i` yerine ayrı bir sayaç kullan. Sayaç yalnız düğme konunca artar.
```

```denetim
dene("Yalnız açılan yerler görünüyor", function (d) { d.calistir(); var y = d.arayuz().dugmeler.map(function (b) { return b.yazi; }).join(", "); d.olsun(y === "Köy, İskele", "Defterinde Köy ile İskele açık olan oyuncu şu düğmeleri gördü: " + (y || "hiçbiri") + "."); }, { defter: { acik_koy: 1, acik_iskele: 1 } });
dene("Düğmeler art arda diziliyor", function (d) { d.calistir(); var u = d.arayuz(), f = u.yer("İskele").y - u.yer("Köy").y; d.olsun(f >= 20 && f <= 40, "Köy ile İskele arasında " + f + " piksel var; gizlenen yerin boşluğu kalmış."); }, { defter: { acik_koy: 1, acik_iskele: 1 } });
dene("Hileli istek reddediliyor", function (d) { d.calistir(); d.paket({ maden: 2 }, "maden"); d.bekle(3); d.olsun(Math.hypot(d.ben.x - 0.5, d.ben.z - 0.5) < 0.3, "Ekranda olmayan maden düğmesinin id'si yollandı ve oyuncu madene ışınlandı. Handler da acikMi sorusunu sormalı."); d.olsun(d.gordu("henuz bulmadin"), "\"Orayı henüz bulmadın\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); }, { defter: { acik_koy: 1 } });
dene("Açık yere götürüyor", function (d) { d.calistir(); d.tikla("iskele"); d.bekle(3); d.olsun(Math.abs(d.ben.z + 8.5) < 0.3, "İskele açık ama oyuncu oraya gitmedi."); }, { defter: { acik_iskele: 1 } });
```

## Kendi oyununda yap
Pencereyi gerçek oyunda aç. Panelde **Scriptler** bölümünde `isinlanma` adlı bir JavaScript scripti oluştur ve son kodunu yapıştır.

```liste
- `YER` tablosuna kendi dünyandan üç nokta yazdım :: Durduğun yeri F3 ekranındaki XYZ satırından oku. Yüksekliği de tabloya ekleyip `setPosition` içinde kullan.
- Scripti kaydedip F6 ile çalıştırdım, pencere açıldı :: F6, panelde en son açılan scripti çalıştırır. Pencere yerine sohbette kırmızı yazı görürsen satır numarasına bak.
- Her düğmeye bir kez bastım, bir kez de Esc ile çıktım :: Düğme basılıyor ama bir şey olmuyorsa id'yi ve handler'ın adını denetle. `createUI(c, "handler")` içindeki ad, fonksiyonun adıyla aynı olmalı.
- Oyun penceresini küçülttüm, başlık ortada kaldı :: Kayıyorsa bir yerde `rxy` yerine `xy` ya da eksik bir `anchor` vardır.
- Pencereyi bir pusulaya bağladım :: Pusulayı eline al, `END` tuşuyla scriptli eşya yap, sağ tıkına `isinlanma` scriptini bağla.
```

## Son

- `createUI(c, "handler")` tarif eder, `p.openUI(ui)` yollar. Sıra önemlidir: önce bileşenler, en son `openUI`.
- `rxy` yeri oranla, `wh` boyu pikselle verir. `anchor(0.5, 0.5)` ortasından tutar.
- id'si olmayan düğme sunucuya haber vermez.
- Handler'ın ilk sorusu `ctx.isClosed()`. Esc de `closeUI` da oradan geçer.
- Düğmeyi gizlemek izin denetimi değildir; handler yeniden sorar.

Tek tek `ry` hesaplamak üç düğmede kolaydı. Sıradaki derste düğmeleri kendisi dizen kutularla tanışacaksın: sütun, satır ve ızgara.
