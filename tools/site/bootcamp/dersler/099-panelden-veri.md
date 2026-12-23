# Panelden veri almak
slug: panelden-veri
seviye: zor
bolum: Arayüz
sure: 14
simge: paper
ozet: Oyuncunun yazdıklarını oku, türüne çevir, pencerenin kimin için açıldığını hatırla.
hedef: Bir klan kurma formunu okuyacak, hangi bilginin ne zaman geldiğini görecek ve yarım kalan yazıyı saklayacaksın.

Geçen derste `ctx.getData()` yazdın ve içinden bir ad çıktı. O ad oyuncunun klavyesinden sunucuya nasıl geldi, hiç düşündün mü?

Pencere oyuncunun bilgisayarında durur. Oyuncu bir şeyi değiştirince oyunu sana küçük bir **mektup** yollar. Zarfın üstünde ne değiştiği yazar, içinde ise formun **tamamı** vardır:

- `ctx.getLast()` zarfın üstüdür: son dokunulan parçanın id'si.
- `ctx.getData()` zarfın içidir: bütün alanların o anki değerleri.

Bu ikisini karıştırmak panel yazarken en çok yapılan hatadır.

## Mektupları izle
bravo: Listeye dokundun, haber hemen geldi. Yazı kutusunda ise ara verince geldi.

Aşağıdaki formda bir ad kutusu ve bir renk listesi var. Handler şimdilik sessiz. Gelen her mektubu sohbete yazdır, sonra forma dokunup izle.

`getData()` bir NBT kutusudur. İçini yazı olarak görmek için `stringify()` çağırırsın.

```gorev
1. Handler'da kapanış denetiminden sonra iki satır yolla: `Değişen: ad` ve `Veri: {...}`.
2. **Çalıştır**'a bas. Listeden renk seç, sonra kutuya hızlıca bir ad yaz. Haber ne zaman geliyor, izle.
```

```baslangic
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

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
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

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

    p.send("§7Değişen: §f" + ctx.getLast());
    p.send("§7Veri: §f" + ctx.getData().stringify());
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    p.send("§7Değişen: §f" + ctx.getLast());
    p.send("§7Veri: §f" + ctx.getData().stringify());
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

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

    p.send("§7Değişen: §f" + ctx.getData().stringify());
}
```

```ipucu
İki ayrı `p.send` satırı: birinde `ctx.getLast()`, ötekinde `ctx.getData().stringify()`.
```

```denetim
dene("Listeye dokununca haber hemen geliyor", function (d) { d.calistir(); d.yazBirak("renk", "Mavi"); d.olsun(d.gordu("Değişen: renk"), "Listeden Mavi seçildi ama \"Değişen: renk\" yazmadı. Son mesaj: \"" + d.sonMesaj() + "\"."); d.olsun(d.gordu("Mavi") && d.gordu("Kartallar"), "\"Veri\" satırında hem ad hem renk görünmeli. ctx.getData().stringify() yolla."); });
dene("Yazı, ara verilince tek haberle geliyor", function (d) { d.calistir(); ["A", "As", "Asl", "Aslan"].forEach(function (y) { d.yazBirak("ad", y); d.bekle(1); }); d.olsun(!d.gordu("Değişen: ad"), "Beklenmedik: haber yazı bitmeden geldi."); d.bekle(6); var n = d.sohbet().filter(function (m) { return /Değişen: .{0,2}ad$/.test(m); }).length; d.olsun(n === 1, "Dört harflik bir yazı için " + n + " haber yazıldı; bir tane bekleniyordu." + (n || !d.sonMesaj() ? "" : " Son mesaj \"" + d.sonMesaj() + "\"; beklenen yazı, kendi satırında, \"Değişen: ad\".")); });
dene("Kapanışta mesaj yok", function (d) { d.calistir(); d.kapat(); d.olsun(!d.sohbet().length, "Esc'e basınca da \"" + d.sonMesaj() + "\" yazdı. Kapanış denetimi handler'ın başında durmalı."); });
```

## Neden bekledi?
Liste seçimi hemen geldi. Kutuya "Aslan" yazdığında ise beş harf için beş haber değil, bir haber geldi. Neden?

```secenek
- [x] Yazı her harfte değil, yazmaya kısa bir ara verince yollanır. :: Doğru. Yazı, sayı alanı ve eşya gözü saniyenin beşte biri kadar bekler. Düğme, anahtar ve liste hiç beklemez. Kur'a basarsan bekleyen yazı da aynı anda gider.
- [ ] Yazı kutusu ancak Enter'a basınca haber verir. :: Enter gerekmez. Kısa bir ara vermen yeter.
- [ ] Sunucu yavaş olduğu için harfler birikir. :: Bekleyen sunucu değil, oyuncunun kendi oyunudur. Her harfte mektup yollamamak için bilerek bekler.
```

## Doğru türde oku
bravo: Yanlış türde okursan hata almazsın, sıfır ya da boş yazı alırsın. O yüzden baştan doğru kapıyı seç.

Mektubun içindeki her değerin bir türü vardır ve onu türüne uygun yöntemle okursun. Yanlış yöntem **hata vermez**, sessizce `0` ya da boş yazı döner. Panel yazarken "sayı hep sıfır geliyor" derdinin sebebi budur.

Liste iki değer birden yollar: seçilen yazı `renk`, seçilen sıra `renk.index` adıyla gelir. Sıra sıfırdan başlar.

```gorev
Her değeri onu okuyan yönteme taşı.
```

```tasi
- Yazı kutusundaki ad => getString :: Yazı kutusunun değeri her zaman yazıdır. İçine 12 yazılsa bile yazıdır.
- Listeden seçilen "Mavi" => getString :: Seçilen satırın yazısı listenin kendi id'siyle gelir.
- Listede kaçıncı satırın seçildiği => getInt :: `renk.index` tam sayıdır; ilk satır 0'dır.
- integer() yazılmış sayı alanı => getInt :: Tam sayı olduğu için getInt okur.
- Virgüllü sayı alanı => getDouble :: 2.5 değerini getInt ile okursan 2 olur, kesir kaybolur.
- Anahtar açık mı => getBoolean :: Açıksa true, kapalıysa false döner.
```

## İki alanı birlikte oku
bravo: Kur'a basıldı, iki alan birden okundu. Yazarken artık hiçbir şey olmuyor.

Bu handler, son dokunulan parçayı formun kendisi sanıyor. Ad kutusuna dokununca "ad" adında, Kur'a basınca "kur" adında bir klan kuruyor!

İki kural koyacaksın:

- İşi ne zaman yapacağını **`getLast()`** söyler: yalnız `kur` geldiğinde.
- İşi hangi bilgiyle yapacağını **`getData()`** söyler.

Renk için hazır bir tablo var: `KOD`. Sırası `RENK` ile aynı, o yüzden `renk.index` ile okursun.

```gorev
`kur` düğmesine basılınca adı ve rengi oku, `Klan kuruldu: Kartallar` diye yaz. Ad, seçilen rengin koduyla başlasın.
```

```baslangic
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18);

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

    var ad = ctx.getLast();

    p.send("Klan kuruldu: " + ad);
}
```

```cozum
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18);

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

    if (ctx.getLast() === "kur")
    {
        var veri = ctx.getData();
        var ad = veri.getString("ad");
        var renk = veri.getInt("renk.index");

        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```baska
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18);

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

    if (ctx.getLast() === "kur")
    {
        var veri = ctx.getData();
        var ad = veri.getString("ad");
        var renk = RENK.indexOf(String(veri.getString("renk")));

        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18);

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

    if (ctx.getLast() === "kur")
    {
        var veri = ctx.getData();
        var ad = veri.getString("ad");
        var renk = veri.getInt("renk");

        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18);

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

    var veri = ctx.getData();
    var ad = veri.getString("ad");
    var renk = veri.getInt("renk.index");

    p.send("Klan kuruldu: " + KOD[renk] + ad);
}
```

```ipucu
Renk hep kırmızı çıkıyorsa `getInt("renk")` yazmışsındır. O değer bir yazıdır, sayı olarak okununca 0 döner. Sıra `renk.index` adıyla gelir.
```

```denetim
dene("Kur'a basınca ad ve renk geliyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.doldur("renk", "Yeşil"); d.temizle(); d.tikla("kur"); d.olsun(d.gordu("Klan kuruldu: Kurtlar"), "Ad Kurtlar yazıldı, Kur'a basıldı. Beklenen \"Klan kuruldu: Kurtlar\", yazan \"" + d.sonMesaj() + "\"."); d.olsun(/§aKurtlar/.test(d.sohbet().join("\n")), "Yeşil seçildi ama ad §a ile başlamıyor. Rengin sırası renk.index içinde."); });
dene("Hiç dokunmadan Kur'a basmak da oluyor", function (d) { d.calistir(); d.tikla("kur"); d.olsun(/§cKartallar/.test(d.sohbet().join("\n")), "Formdaki ilk değerlerle Kur'a basıldı ama \"" + d.sonMesaj() + "\" yazdı; kırmızı Kartallar bekleniyordu."); });
dene("Yazarken klan kurulmuyor", function (d) { d.calistir(); d.doldur("ad", "Kur"); d.doldur("renk", "Mavi"); d.olsun(!d.sohbet().length, "Daha Kur'a basılmadan \"" + d.sonMesaj() + "\" yazdı. İşi yalnız getLast() \"kur\" olduğunda yap."); });
```

## Dokunmadan okumak
ortam: {"kontrol": [["pencereTus", 28, "Enter'a bas"]]}
bravo: İkinci bilgi true olunca sunucu, pencerenin ilk değerlerini baştan biliyor.

Forma bir kısayol eklendi: Enter da klanı kuruyor. Ama bir oyuncu şunu yaşadı: formu açtı, ilk değerleri beğendi, hiçbir şeye dokunmadan Enter'a bastı. Klanı **adsız** kuruldu.

Sebep mektuplarda. İlk değerler sunucuya, oyuncunun **ilk dokunuşuyla** birlikte gelir. Kısayol ise yalnız kendi adını yollar, içine form koymaz. Oyuncu hiçbir alana dokunmadıysa sunucunun elindeki `getData()` bomboştur.

Çözüm tek kelime:

```javascript
p.openUI(ui, true);
```

`true` dersen Mappet ilk değerleri pencere açılırken sunucuya da yazar.

```gorev
Pencereyi ilk değerleriyle aç. Sonra **Çalıştır**'a bas ve hiçbir şeye dokunmadan Enter'a bas. Klavyen yoksa oyunun altındaki **Enter'a bas** düğmesi aynı işi yapar.
```

```baslangic
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    ui.getCurrent().keybind(28, "kur", "Kur");
    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur (Enter)").id("kur").h(18);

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

    if (ctx.getLast() === "kur" || ctx.getHotkey() === "kur")
    {
        var veri = ctx.getData();

        p.send("Klan kuruldu: " + KOD[veri.getInt("renk.index")] + veri.getString("ad"));
    }
}
```

```cozum
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    ui.getCurrent().keybind(28, "kur", "Kur");
    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur (Enter)").id("kur").h(18);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kur" || ctx.getHotkey() === "kur")
    {
        var veri = ctx.getData();

        p.send("Klan kuruldu: " + KOD[veri.getInt("renk.index")] + veri.getString("ad"));
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    ui.getCurrent().keybind(28, "kur", "Kur");
    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur (Enter)").id("kur").h(18);

    p.openUI(ui, false);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kur" || ctx.getHotkey() === "kur")
    {
        var veri = ctx.getData();

        p.send("Klan kuruldu: " + KOD[veri.getInt("renk.index")] + veri.getString("ad"));
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("Kartallar", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur (Enter)").id("kur").h(18);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kur" || ctx.getHotkey() === "kur")
    {
        var veri = ctx.getData();

        p.send("Klan kuruldu: " + KOD[veri.getInt("renk.index")] + veri.getString("ad"));
    }
}
```

```ipucu
Yalnız `main` içindeki son satır değişecek: `openUI` ikinci bir bilgi alır.
```

```denetim
dene("Dokunmadan Enter'a basınca ad geliyor", function (d) { d.calistir(); d.olsun(d.pencereTus(28), "Enter tuşu bağlı değil; keybind(28, \"kur\", \"Kur\") satırı kalkmış."); d.olsun(d.gordu("Klan kuruldu: Kartallar"), "Hiçbir şeye dokunmadan Enter'a basıldı ve \"" + d.sonMesaj() + "\" yazdı. Sunucuda ilk değerler yok; openUI(ui, true) onları baştan yazar."); });
dene("Değiştirip Enter'a basınca yeni ad geliyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.pencereTus(28); d.olsun(d.gordu("Klan kuruldu: Kurtlar"), "Ad Kurtlar yapıldı ama \"" + d.sonMesaj() + "\" yazdı."); });
```

## Kimin için açıldı?
ortam: {"tetik": "sohbet", "mesaj": "!odul Ece", "oyuncular": ["Ece", "Kaan"], "defterGoster": true}
bravo: Hedef, pencereyi açanın defterinde duruyor. İki yönetici aynı anda açsa da karışmaz.

Yönetici `!odul Ece` yazıyor, Ece için bir ödül penceresi açılıyor. **Ver**'e basınca kime verilecek?

`handler` yeni bir olaydır. Sohbet mesajını bilmez, `main` içindeki `hedef` değişkenini de görmez. Bir yere **not bırakman** gerekir.

Aklına gelen ilk yol en üste `var HEDEF;` yazmak olabilir. Yapma. Scriptin en üstündeki değişken **herkes için tektir**. İkinci bir yönetici pencere açınca birincinin hedefi değişir ve ödül yanlış kişiye gider.

Doğru yer, pencereyi açan oyuncunun defteridir: `p.getStates()`.

```gorev
1. `main`: hedefin adını yöneticinin defterine `odul_hedef` adıyla yaz.
2. `handler`: `ver` basılınca adı defterden oku, oyuncuyu bul, ona 5 elmas ver.
3. Hedef oyundan çıktıysa ödül verme, yöneticiye `Ece oyunda değil` yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");
    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (parca[0] !== "!odul" || !hedef)
    {
        return;
    }



    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5);

    kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);
    kutu.label("Ödül: §l" + hedef.getName()).h(12);
    kutu.button("5 elmas ver").id("ver").h(18);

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

    if (ctx.getLast() === "ver")
    {

    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");
    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (parca[0] !== "!odul" || !hedef)
    {
        return;
    }

    p.getStates().setString("odul_hedef", hedef.getName());

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5);

    kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);
    kutu.label("Ödül: §l" + hedef.getName()).h(12);
    kutu.button("5 elmas ver").id("ver").h(18);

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

    if (ctx.getLast() === "ver")
    {
        var ad = p.getStates().getString("odul_hedef");
        var hedef = c.getServer().getPlayer(ad);

        if (!hedef)
        {
            p.send("§c" + ad + " oyunda değil");
            return;
        }

        hedef.giveItem(mappet.createItem("minecraft:diamond", 5));
        p.send("§a" + ad + " ödülünü aldı");
    }
}
```

```yanlis
var HEDEF;

function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");
    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (parca[0] !== "!odul" || !hedef)
    {
        return;
    }

    HEDEF = hedef.getName();

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5);

    kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);
    kutu.label("Ödül: §l" + hedef.getName()).h(12);
    kutu.button("5 elmas ver").id("ver").h(18);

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

    if (ctx.getLast() === "ver")
    {
        var ad = HEDEF;
        var hedef = c.getServer().getPlayer(ad);

        if (!hedef)
        {
            p.send("§c" + ad + " oyunda değil");
            return;
        }

        hedef.giveItem(mappet.createItem("minecraft:diamond", 5));
        p.send("§a" + ad + " ödülünü aldı");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");
    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (parca[0] !== "!odul" || !hedef)
    {
        return;
    }

    p.getStates().setString("odul_hedef", hedef.getName());

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5);

    kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);
    kutu.label("Ödül: §l" + hedef.getName()).h(12);
    kutu.button("5 elmas ver").id("ver").h(18);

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

    if (ctx.getLast() === "ver")
    {
        var ad = String(c.getValue("message")).split(" ")[1];
        var hedef = c.getServer().getPlayer(ad);

        if (!hedef)
        {
            p.send("§c" + ad + " oyunda değil");
            return;
        }

        hedef.giveItem(mappet.createItem("minecraft:diamond", 5));
        p.send("§a" + ad + " ödülünü aldı");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");
    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (parca[0] !== "!odul" || !hedef)
    {
        return;
    }

    p.getStates().setString("odul_hedef", hedef.getName());

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5);

    kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);
    kutu.label("Ödül: §l" + hedef.getName()).h(12);
    kutu.button("5 elmas ver").id("ver").h(18);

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

    if (ctx.getLast() === "ver")
    {
        var ad = p.getStates().getString("odul_hedef");
        var hedef = c.getServer().getPlayer(ad);

        hedef.giveItem(mappet.createItem("minecraft:diamond", 5));
        p.send("§a" + ad + " ödülünü aldı");
    }
}
```

```ipucu
Defterden adı okuyunca elinde yalnız bir **yazı** vardır. Oyuncunun kendisi için `c.getServer().getPlayer(ad)` gerekir.
```

```denetim
function say(d, p) { var n = 0, l = p.getInventory(); for (var i = 0; i < l.size(); i++) { var e = l.getStack(i); if (!e.isEmpty() && e.getItem().getId() === "minecraft:diamond") n += e.getCount(); } return n; }
function kisi(d, ad) { return d.ortam.sunucu.getPlayer(ad); }
dene("Ödül hedefe gidiyor", function (d) { d.yaz("!odul Ece"); d.olsun(d.tikla("ver"), "Ver'e basılamadı: " + d.neden + "."); d.olsun(say(d, kisi(d, "Ece")) === 5, "Ece'nin çantasında " + say(d, kisi(d, "Ece")) + " elmas var, 5 olmalıydı."); d.olsun(!say(d, d.oyuncu), "Elmaslar pencereyi açan yöneticiye gitti."); }, { oyuncular: ["Ece", "Kaan"] });
dene("İki yönetici birbirini bozmuyor", function (d) { var e = kisi(d, "Ece"), k = kisi(d, "Kaan"); d.yaz("!odul Ece"); d.yaz("!odul Kaan", k); d.tikla("ver"); d.olsun(say(d, e) === 5 && say(d, k) === 0, "Sen Ece için açtın, sonra başka bir yönetici Kaan için açtı. Senin ödülün Ece'ye " + say(d, e) + ", Kaan'a " + say(d, k) + " elmas verdi. Hedefi en üstteki değişkende değil, açanın defterinde tut."); }, { oyuncular: ["Ece", "Kaan"] });
dene("Hedef çıktıysa söylüyor", function (d) { d.yaz("!odul Ece"); d.cik(kisi(d, "Ece")); d.tikla("ver"); d.olsun(d.gordu("Ece oyunda değil"), "Ece oyundan çıktı, Ver'e basıldı. \"Ece oyunda değil\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); }, { oyuncular: ["Ece", "Kaan"] });
```

## Zor hali: yarım kalan form
ortam: {"defterGoster": true}
bravo: Esc'e bas, yeniden çalıştır: yazdıkların duruyor. Yarım form artık kaybolmuyor.

Oyuncu adı yazdı, tam o sırada bir zombi geldi, Esc'e bastı. Döndüğünde form yine boş. Taslağını sakla.

Kapanışta handler bir kez daha çalışır ve `getData()` **son hali** hâlâ taşır. Saklamak için en iyi an budur. Açarken de taslağı ilk değer olarak verirsin.

Bir tuzak var. Oyuncu formu açıp hiçbir şeye dokunmadan kapatırsa ne olur? Bir önceki bölümü hatırla.

```gorev
1. Kapanışta adı `taslak_ad`, rengin sırasını `taslak_renk` adıyla oyuncunun defterine yaz.
2. Form açılırken bu değerlerle açılsın.
3. Açıp hemen kapatmak taslağı silmesin.
```

```baslangic
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }
}
```

```cozum
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox(d.getString("taslak_ad"), 16).id("ad").h(18);
    form.stringList(RENK, d.getNumber("taslak_renk")).id("renk").h(48);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        p.getStates().setString("taslak_ad", veri.getString("ad"));
        p.getStates().setNumber("taslak_renk", veri.getInt("renk.index"));
        return;
    }
}
```

```baska
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox(d.getString("taslak_ad"), 16).id("ad").h(18);
    form.stringList(RENK, d.getNumber("taslak_renk")).id("renk").h(48);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    p.getStates().setString("taslak_ad", veri.getString("ad"));
    p.getStates().setNumber("taslak_renk", veri.getInt("renk.index"));
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox(d.getString("taslak_ad"), 16).id("ad").h(18);
    form.stringList(RENK, d.getNumber("taslak_renk")).id("renk").h(48);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        p.getStates().setString("taslak_ad", veri.getString("ad"));
        p.getStates().setNumber("taslak_renk", veri.getInt("renk.index"));
        return;
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(5);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox(d.getString("taslak_ad"), 16).id("ad").h(18);
    form.stringList(RENK, 0).id("renk").h(48);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        p.getStates().setString("taslak_ad", veri.getString("ad"));
        p.getStates().setNumber("taslak_renk", veri.getInt("renk.index"));
        return;
    }
}
```

```ipucu
Açıp kapatınca taslak siliniyorsa kapanışta `getData()` boştur. İlk değerleri sunucuya baştan yazdır: `openUI(ui, true)`.
```

```denetim
function form(d) { var u = d.pencere(); return u.bul("ad").yazi + " / " + d.al("RENK")[u.bul("renk").secili]; }
dene("Yazılanlar bir sonraki açılışta duruyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.doldur("renk", "Yeşil"); d.kapat(); d.bekle(2); d.calistir(); d.olsun(form(d) === "Kurtlar / Yeşil", "Kurtlar ve Yeşil yazılıp kapatıldı. Yeniden açınca formda \"" + form(d) + "\" var."); });
dene("Açıp hemen kapatmak taslağı silmiyor", function (d) { d.calistir(); d.kapat(); d.bekle(2); d.calistir(); d.olsun(form(d) === "Aslanlar / Mavi", "Taslakta Aslanlar ve Mavi vardı. Form açılıp dokunulmadan kapatıldı, şimdi \"" + form(d) + "\" var."); }, { defter: { taslak_ad: "Aslanlar", taslak_renk: 1 } });
```

## Kendi oyununda yap

```liste
- Mektupları izleyen ilk scripti oyunumda çalıştırdım :: Yazı kutusuna hızlı ve yavaş yaz; sohbete kaç satır düştüğünü karşılaştır.
- Yazıp hemen Esc'e bastım :: Yazı henüz yollanmadıysa kaybolur. Önemli bir alan için oyuncuyu bir düğmeye bastır.
- Yazı kutusunun içindeyken Esc'e bir kez bastım :: İlk Esc yalnız kutudan çıkarır, ikincisi pencereyi kapatır.
- Klan formunu bir NPC'nin diyaloğundan ya da bir komuttan açtım :: Komut: `/mp script exec @p klan`.
```

## Son

- `getLast()` ne zaman çalışacağını, `getData()` neyle çalışacağını söyler.
- Liste iki değer yollar: `renk` ve `renk.index`. Yanlış türde okumak hata vermez, `0` ya da boş verir.
- İlk değerler ilk dokunuşla gelir. Dokunulmadan da gereken yerde `openUI(ui, true)`.
- Pencerenin kimin için açıldığını açanın defterine yaz, en üstteki değişkene değil.

Form okunuyor ama her şeyi kabul ediyor: boş ad, kırk harf, küfür. Sıradaki derste yanlış girişi alanın yanında gösterip kapıda durduracaksın.
