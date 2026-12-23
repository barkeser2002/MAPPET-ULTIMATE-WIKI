# Fonksiyon düğümleri: hesabı tek yere topla
slug: fonksiyon-paneli
seviye: zor
bolum: Olay ve fonksiyon düğümleri
sure: 14
simge: redstone_torch
ozet: Girdisi ve dönüş değeri olan bir hesap grafiği; üç ayrı olay aynı hesabı çağırır, sayı tek yerden değişir.
hedef: Fonksiyonlar bölümünde girdi alıp sonuç döndüren bir hesap kuracak, onu scriptten, olaydan ve bir koşulda kullanacaksın.

Olay bir **iş** yapar: eşya verir, ses çalar. Fonksiyon bir **soruya cevap** verir: "12. seviyedeki oyuncu kaç altın almalı?"

Aşçının tartısı gibi düşün. Üstüne bir şey koyarsın, sana bir sayı söyler. Tartıyı mutfaktaki herkes kullanır; ayarı bozuksa bir kez düzeltirsin, herkes doğru tartar.

Panelde bu tartının yeri **Fonksiyonlar** bölümüdür. Düzenleyicisi Olaylar'ınkinin aynısı, üstüne hesap düğümleri eklenmiş hali.

## Girdi gir, sonuç al
bravo: 5 girdi 13 çıktı, 30 girdi 63 çıktı. Hesap panelde, soruyu soran scriptte.
bolumler: functions, scripts
ac: functions
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet"]}

Fonksiyona verilen her değer, içeride adıyla duran bir **değişken** olur. `{seviye:5}` yollarsan düğümlerde `seviye` yazdığın yerde 5 vardır.

Cevabı veren düğüm **Döndür**'dür. İçine bir formül yazarsın; oraya varılınca fonksiyon biter.

Scriptten çağırmak tek satır: `c.executeFunction("odul", "{seviye:5}")`. `dene` scripti bunu iki sayıyla yapıyor.

**Bilmen gereken bir kusur:** paneldeki **▶ Fonksiyonu tetikle** düğmesi `/mp function debug ...` komutunu yollar. Dersin yazıldığı sürümde `/mp` komutunun `function` diye bir alt komutu kayıtlı değil, sohbette yalnız hata görürsün. Denemenin çalışan yolu küçük bir scripttir.

```kurulum
{"functions": {}, "scripts": {"dene": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"5. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:5}\"));\n    p.send(\"30. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:30}\"));\n}\n"}}
```

```gorev
`odul` adında bir fonksiyon kur: seviyenin iki katının 3 fazlasını döndürsün. Sonra `dene` scriptini çalıştır.
```

```adimlar
1. **+** düğmesi, ad `odul`, **Tamam**.
2. **Düğüm ekle...**, **Döndür**. Dönüş değeri: `seviye * 2 + 3`. **Değeri ifade olarak işle** işaretli kalsın.
3. **Giriş düğümü yap**.
4. **Scriptler**, **dene**, **Çalıştır**. Sonra **Kapat** ve sohbeti oku.
```

```cozum
k.functions.odul = { ana: 1, dugum: [{ no: 1, tur: "dondur", x: 90, y: 20, deger: "seviye * 2 + 3" }], bag: [], girdiler: "seviye", ciktilar: "altın sayısı", test: "{seviye:5}" };
yap("calistir:dene");
```

```ipucu
Düğüm seçili değilken sağda (telefonda altta) **Girdiler** ve **Çıktılar** kutuları görünür. Bunlar yalnız nottur: kendin ve ekip arkadaşların için `seviye` yaz. Mappet oraya yazılanı denetlemez.
```

```denetim
dene("5. seviye 13 ediyor", function (d) { var s = d.fonksiyon("odul", { seviye: 5 }); d.olsun(d.grafik("functions", "odul").ana !== null, "Giriş düğümü işaretlenmemiş. Döndür'ü seçip Giriş düğümü yap'a bas."); d.olsun(s === 13, "seviye 5 iken fonksiyon " + s + " döndürdü, 13 bekleniyordu: 5 * 2 + 3."); });
dene("30. seviye 63 ediyor", function (d) { var s = d.fonksiyon("odul", { seviye: 30 }); d.olsun(s === 63, "seviye 30 iken fonksiyon " + s + " döndürdü, 63 bekleniyordu. Formülde sayı değil seviye adı geçmeli."); });
dene("dene scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:dene$|^komut:\/?mp script exec \S+ dene/), "Scriptler bölümünde dene'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.functions.odul = { ana: 1, dugum: [{ no: 1, tur: "dondur", x: 90, y: 20, deger: "seviye * 2 + 3", ifade: false }], bag: [] };
yap("calistir:dene");
```

```yanlis
k.functions.odul = { ana: 1, dugum: [{ no: 1, tur: "dondur", x: 90, y: 20, deger: "5 * 2 + 3" }], bag: [] };
yap("calistir:dene");
```

## "Ödülün: true" ne demek?
bravo: true yerine sayı geldi. Bir daha true görürsen nereye bakacağını biliyorsun.
bolumler: functions, scripts
ac: functions/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet"]}

Arkadaşın aynı hesabı iki düğümle kurmuş: bir **Matematik** düğümü çarpıyor, sonucu **Çıktı anahtarı**'na yazdığı `carpim` adıyla saklıyor, **Döndür** de 3 ekleyip veriyor. Ama script "Ödül: true" yazıyor.

**Tuzak:** fonksiyon Döndür'e varmadan biterse hata vermez, boş da dönmez. Mappet'in cevabı `true` olur: "kimse iptal etmedi" demektir. `true * 3` ise JavaScript'te 3 eder; yani oyuncuya sessizce yanlış altın verirsin.

Çalıştırıp haritaya bak: hangi kutu yanmıyor?

```kurulum
{"functions": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "hesap", "x": 90, "y": 20, "islem": "multiply", "a": "seviye", "b": "2", "cikti": "carpim"}, {"no": 2, "tur": "dondur", "x": 90, "y": 150, "deger": "carpim + 3"}], "bag": [], "girdiler": "seviye", "ciktilar": "altın sayısı", "test": "{seviye:5}"}}, "scripts": {"dene": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"5. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:5}\"));\n    p.send(\"30. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:30}\"));\n}\n"}}
```

```gorev
`odul` fonksiyonu 5 için yine 13 versin. Eksik olan tek şeyi bul.
```

```adimlar
1. **Scriptler**, **dene**, **Çalıştır**, **Kapat**. Sohbette `true` yazdığını gör.
2. **Fonksiyonlar**, **odul**. Matematik kutusunun yuvarlağına bas, sonra Döndür'e bas.
3. `dene`'yi yeniden çalıştır.
```

```cozum
k.functions.odul.bag.push([1, 2]);
yap("calistir:dene");
```

```baska
k.functions.odul.dugum = [{ no: 2, tur: "dondur", x: 90, y: 20, deger: "seviye * 2 + 3" }];
k.functions.odul.ana = 2;
yap("calistir:dene");
```

```ipucu
Yanan kutu Matematik, sönük kalan Döndür. Aralarında ok yok.
```

```denetim
dene("Döndür düğümüne varılıyor", function (d) { var s = d.fonksiyon("odul", { seviye: 5 }); d.olsun(s !== true, "Fonksiyon true döndürdü: akış Döndür düğümüne varmadan bitti. Matematik'ten Döndür'e bağla."); d.olsun(typeof s === "number", "Fonksiyon sayı değil, " + s + " döndürdü."); });
dene("5 için 13, 30 için 63", function (d) { var a = d.fonksiyon("odul", { seviye: 5 }), b = d.fonksiyon("odul", { seviye: 30 }); d.olsun(a === 13 && b === 63, "5 için " + a + ", 30 için " + b + " döndü; 13 ve 63 bekleniyordu."); });
dene("dene scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:dene$|^komut:\/?mp script exec \S+ dene/), "Scriptler bölümünde dene'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.functions.odul.ana = 2;
yap("calistir:dene");
```

```yanlis
k.functions.odul.bag.push([2, 1]);
yap("calistir:dene");
```

## Seviyeye göre ödül
bravo: Üç kural, dört kutu. Yeni başlayan aç kalmıyor, en üst seviye de sunucuyu batırmıyor.
bolumler: functions, scripts
ac: functions/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet"]}

Gerçek bir ödül tek formülle olmaz. Kurallarımız:

- Seviyesi 10'dan küçük olan hep **5** altın alır.
- Ötekiler seviyesinin iki katını alır.
- Ama en çok **40**. Üst sınır koymazsan 200. seviyedeki biri 400 altın alır.

Yolu **Koşul** ayırır, **İkili** ile. Üst sınır için **Matematik**'te `min` işlemi var: iki sayıdan küçüğünü verir. A ve B kutularına da formül yazabilirsin.

Bir fonksiyonda birden çok **Döndür** olabilir. Hangisine önce varılırsa cevap odur.

```kurulum
{"functions": {"odul": {"ana": null, "dugum": [], "bag": [], "girdiler": "seviye", "ciktilar": "altın sayısı", "test": "{seviye:5}"}}, "scripts": {"dene": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"5. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:5}\"));\n    p.send(\"30. seviyenin ödülü: \" + c.executeFunction(\"odul\", \"{seviye:30}\"));\n}\n"}}
```

```gorev
`odul` fonksiyonu: seviye 10'dan küçükse 5; değilse seviyenin iki katı, en çok 40.
```

```adimlar
1. **Koşul** ekle, giriş yap. **İfade** kipi: `seviye < 10`. **İkili** işaretli.
2. **Döndür** ekle: `5`. Koşul'un **birinci** çıkışı buna.
3. **Matematik** ekle: İşlem `min`, A `seviye * 2`, B `40`, Çıktı anahtarı `altin`. Koşul'un **ikinci** çıkışı buna.
4. **Döndür** ekle: `altin`. Matematik'ten ona bağla.
5. `dene`'yi çalıştır: 5 ve 40 görmelisin.
```

```cozum
k.functions.odul.dugum = [
    { no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "ifade", bloklar: [], ifade: "seviye < 10" } },
    { no: 2, tur: "dondur", x: 10, y: 130, deger: "5" },
    { no: 3, tur: "hesap", x: 170, y: 130, islem: "min", a: "seviye * 2", b: "40", cikti: "altin" },
    { no: 4, tur: "dondur", x: 170, y: 230, deger: "altin" }
];
k.functions.odul.bag = [[1, 2], [1, 3], [3, 4]]; k.functions.odul.ana = 1;
yap("calistir:dene");
```

```baska
k.functions.odul.dugum = [{ no: 1, tur: "dondur", x: 90, y: 20, deger: "seviye < 10 ? 5 : min(seviye * 2, 40)" }];
k.functions.odul.ana = 1;
yap("calistir:dene");
```

```ipucu
Kutuda gördüğün çıktı adı ile Döndür'deki ad harfi harfine aynı olmalı. `altin` yazıp `altın` okursan sonuç 0 olur, uyarı çıkmaz.
```

```denetim
dene("Küçük seviyeler 5 alıyor", function (d) { var a = d.fonksiyon("odul", { seviye: 1 }), b = d.fonksiyon("odul", { seviye: 9 }); d.olsun(a === 5 && b === 5, "1. seviye " + a + ", 9. seviye " + b + " aldı; ikisi de 5 almalı. " + (a === true ? "true, Döndür'e varılmadı demektir." : "Koşul'un birinci çıkışı evet dalıdır.")); });
dene("10 ve 12. seviye iki katını alıyor", function (d) { var a = d.fonksiyon("odul", { seviye: 10 }), b = d.fonksiyon("odul", { seviye: 12 }); d.olsun(a === 20 && b === 24, "10. seviye " + a + ", 12. seviye " + b + " aldı; 20 ve 24 bekleniyordu."); });
dene("Kimse 40'ı geçmiyor", function (d) { var a = d.fonksiyon("odul", { seviye: 20 }), b = d.fonksiyon("odul", { seviye: 200 }); d.olsun(a === 40 && b === 40, "20. seviye " + a + ", 200. seviye " + b + " aldı; ikisi de 40 bekleniyordu. min işlemini 40 ile kullan."); });
dene("dene scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:dene$|^komut:\/?mp script exec \S+ dene/), "Scriptler bölümünde dene'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.functions.odul.dugum = [{ no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "ifade", bloklar: [], ifade: "seviye < 10" } }, { no: 2, tur: "dondur", x: 10, y: 130, deger: "5" }, { no: 3, tur: "hesap", x: 170, y: 130, islem: "max", a: "seviye * 2", b: "40", cikti: "altin" }, { no: 4, tur: "dondur", x: 170, y: 230, deger: "altin" }];
k.functions.odul.bag = [[1, 2], [1, 3], [3, 4]]; k.functions.odul.ana = 1;
yap("calistir:dene");
```

```yanlis
k.functions.odul.dugum = [{ no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "ifade", bloklar: [], ifade: "seviye < 10" } }, { no: 2, tur: "dondur", x: 10, y: 130, deger: "5" }, { no: 3, tur: "hesap", x: 170, y: 130, islem: "min", a: "seviye * 2", b: "40", cikti: "altin" }, { no: 4, tur: "dondur", x: 170, y: 230, deger: "altin" }];
k.functions.odul.bag = [[1, 3], [1, 2], [3, 4]]; k.functions.odul.ana = 1;
yap("calistir:dene");
```

## Üç olay, tek hesap
bravo: Üç ödül de aynı kapıdan geçiyor. Yarın kural değişirse tek kutu değişecek.
bolumler: scripts, functions, events
ac: scripts/odul_ver
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet", "seviye"]}

Üç olay var: `sandik`, `gorev`, `boss`. Üçü de **Tetikleyici** düğümüyle `odul_ver` scriptinin bir fonksiyonunu çağırıyor.

Aynı formül scriptte üç kez yazılmış ve biri unutulmuş: üst sınır 40 yapılırken `gorev`'inki 30'da kalmış. Kopya hesabın sonu hep budur.

Olay düzenleyicisinde fonksiyon çağıran bir düğüm yoktur. Köprü scripttir: olay scripti, script `c.executeFunction` ile fonksiyonu çağırır.

Oyuncunun seviyesini yazıya katarak yolla:

```js
c.executeFunction("odul", "{seviye:" + c.getSubject().getXpLevel() + "}")
```

```kurulum
{"functions": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "kosul", "x": 90, "y": 20, "ikili": true, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "seviye < 10"}}, {"no": 2, "tur": "dondur", "x": 10, "y": 130, "deger": "5"}, {"no": 3, "tur": "hesap", "x": 170, "y": 130, "islem": "min", "a": "seviye * 2", "b": "40", "cikti": "altin"}, {"no": 4, "tur": "dondur", "x": 170, "y": 230, "deger": "altin"}], "bag": [[1, 2], [1, 3], [3, 4]], "girdiler": "seviye", "ciktilar": "altın sayısı", "test": "{seviye:5}"}}, "events": {"sandik": {"ana": 1, "dugum": [{"no": 1, "tur": "tetik", "x": 90, "y": 20, "tetik": [{"tur": "script", "siklik": 1, "ad": "odul_ver", "fonksiyon": "sandik", "satirici": false, "kod": ""}]}], "bag": []}, "gorev": {"ana": 1, "dugum": [{"no": 1, "tur": "tetik", "x": 90, "y": 20, "tetik": [{"tur": "script", "siklik": 1, "ad": "odul_ver", "fonksiyon": "gorev", "satirici": false, "kod": ""}]}], "bag": []}, "boss": {"ana": 1, "dugum": [{"no": 1, "tur": "tetik", "x": 90, "y": 20, "tetik": [{"tur": "script", "siklik": 1, "ad": "odul_ver", "fonksiyon": "boss", "satirici": false, "kod": ""}]}], "bag": []}}, "scripts": {"odul_ver": "function sandik(c)\n{\n    var s = c.getSubject().getXpLevel();\n\n    ver(c, s < 10 ? 5 : Math.min(s * 2, 40));\n}\n\nfunction gorev(c)\n{\n    var s = c.getSubject().getXpLevel();\n\n    ver(c, s < 10 ? 5 : Math.min(s * 2, 30));\n}\n\nfunction boss(c)\n{\n    var s = c.getSubject().getXpLevel();\n\n    ver(c, (s < 10 ? 5 : Math.min(s * 2, 40)) * 3);\n}\n\nfunction ver(c, n)\n{\n    c.getSubject().giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n    c.getSubject().send(\"§6\" + n + \" altın\");\n}\n"}}
```

```gorev
Scriptteki üç formülü sil, üçü de `odul` fonksiyonunu çağırsın. `boss` yine 3 katını versin. Sonra üçünü de çalıştır: sohbete `/mp event trigger @p sandik`, ardından `gorev` ve `boss` için aynısını yaz.
```

```adimlar
1. `seviyeOdulu(c)` adlı küçük bir fonksiyon yaz, içinde yukarıdaki satırı `return` et.
2. `sandik`, `gorev` ve `boss` ödülü ondan alsın.
3. **Kapat**. Sohbete `/mp event trigger @p sandik`, sonra `gorev` ve `boss` için aynısını yaz.
```

```cozum
k.scripts.odul_ver = "function seviyeOdulu(c)\n{\n    return c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\");\n}\n\nfunction sandik(c)\n{\n    ver(c, seviyeOdulu(c));\n}\n\nfunction gorev(c)\n{\n    ver(c, seviyeOdulu(c));\n}\n\nfunction boss(c)\n{\n    ver(c, seviyeOdulu(c) * 3);\n}\n\nfunction ver(c, n)\n{\n    c.getSubject().giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n    c.getSubject().send(\"§6\" + n + \" altın\");\n}\n";
yap("komut:/mp event trigger @p sandik"); yap("komut:/mp event trigger @p gorev"); yap("komut:/mp event trigger @p boss");
```

```ipucu
`"{seviye:" + 12 + "}"` yazısı `{seviye:12}` olur. Süslü parantezler tırnağın içinde kalmalı.
```

```denetim
dene("12. seviye: 24, 24, 72", function (d) { var l = ["sandik", "gorev", "boss"].map(function (e) { d.bosalt(); d.olayCalistir(e); return d.esya("gold_ingot"); }); d.olsun(l[0] === 24 && l[1] === 24 && l[2] === 72, "sandik " + l[0] + ", gorev " + l[1] + ", boss " + l[2] + " altın verdi; 24, 24 ve 72 bekleniyordu."); }, { seviye: 12 });
dene("30. seviyede gorev de 40 veriyor", function (d) { d.olayCalistir("gorev"); d.olsun(d.esya("gold_ingot") === 40, "gorev " + d.esya("gold_ingot") + " altın verdi, 40 bekleniyordu. Eski formül hâlâ orada mı?"); }, { seviye: 30 });
dene("Kural değişince üçü birden değişiyor", function (d) { var g = d.grafik("functions", "odul"), l; d.olsun(g, "odul fonksiyonu yok."); g.dugum.forEach(function (x) { if (x.tur === "dondur") x.deger = "7"; }); l = ["sandik", "gorev", "boss"].map(function (e) { d.bosalt(); d.olayCalistir(e); return d.esya("gold_ingot"); }); d.olsun(l[0] === 7 && l[1] === 7 && l[2] === 21, "Fonksiyonu 7 döndürecek hale getirdik: sandik " + l[0] + ", gorev " + l[1] + ", boss " + l[2] + " verdi; 7, 7 ve 21 bekleniyordu. Biri hâlâ kendi formülünü kullanıyor."); }, { seviye: 12 });
dene("Üç olayı da denedin", function (d) { d.olsun(["sandik", "gorev", "boss"].every(function (e) { return d.yapti(new RegExp("event trigger \\S+ " + e)); }), "Üç olayı da çalıştır: /mp event trigger @p sandik, gorev, boss."); });
```

```yanlis
k.scripts.odul_ver = k.scripts.odul_ver.replace("Math.min(s * 2, 30)", "Math.min(s * 2, 40)");
yap("komut:/mp event trigger @p sandik"); yap("komut:/mp event trigger @p gorev"); yap("komut:/mp event trigger @p boss");
```

```yanlis
k.scripts.odul_ver = "function seviyeOdulu(c)\n{\n    return c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\");\n}\n\nfunction sandik(c)\n{\n    ver(c, seviyeOdulu(c));\n}\n\nfunction gorev(c)\n{\n    ver(c, seviyeOdulu(c));\n}\n\nfunction boss(c)\n{\n    ver(c, seviyeOdulu(c) * 3);\n}\n\nfunction ver(c, n)\n{\n    c.getSubject().giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n    c.getSubject().send(\"§6\" + n + \" altın\");\n}\n".replace("c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\")", "c.executeFunction(\"odul\")");
yap("komut:/mp event trigger @p sandik"); yap("komut:/mp event trigger @p gorev"); yap("komut:/mp event trigger @p boss");
```

## Fonksiyon fonksiyonu çağırır
bravo: Boss ödülü artık öbürünün üstüne kurulu. Alt taraf değişirse üstteki kendiliğinden uyar.
bolumler: functions, scripts
ac: functions
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet"]}

"3 katı" da bir kuraldır ve scriptte duruyor. Onu da panele taşıyalım: `boss_odulu`, `odul`'e sorsun, cevabı 3 ile çarpsın.

Bir fonksiyonun içinden ötekini çağıran düğüm **Fonksiyon**'dur. Cevap **Çıktı anahtarı**'na yazdığın adla saklanır. O anki bütün değişkenler çağrılana da geçer; `seviye`'yi yeniden yollaman gerekmez.

```kurulum
{"functions": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "kosul", "x": 90, "y": 20, "ikili": true, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "seviye < 10"}}, {"no": 2, "tur": "dondur", "x": 10, "y": 130, "deger": "5"}, {"no": 3, "tur": "hesap", "x": 170, "y": 130, "islem": "min", "a": "seviye * 2", "b": "40", "cikti": "altin"}, {"no": 4, "tur": "dondur", "x": 170, "y": 230, "deger": "altin"}], "bag": [[1, 2], [1, 3], [3, 4]], "girdiler": "seviye", "ciktilar": "altın sayısı", "test": "{seviye:5}"}}, "scripts": {"dene": "function main(c)\n{\n    c.getSubject().send(\"Boss ödülü: \" + c.executeFunction(\"boss_odulu\", \"{seviye:12}\"));\n}\n"}}
```

```gorev
`boss_odulu` fonksiyonunu kur: `odul`'ün cevabının 3 katını döndürsün. İçinde seviyeyle ilgili hiçbir sayı geçmesin.
```

```adimlar
1. **+** ile `boss_odulu`.
2. **Fonksiyon** düğümü ekle, giriş yap: Fonksiyon **odul**, Çıktı anahtarı `taban`.
3. **Döndür** ekle: `taban * 3`. Fonksiyon düğümünden ona bağla.
4. `dene`'yi çalıştır: 72 yazmalı.
```

```cozum
k.functions.boss_odulu = { ana: 1, dugum: [{ no: 1, tur: "fonksiyon", x: 90, y: 20, fonksiyon: "odul", cikti: "taban" }, { no: 2, tur: "dondur", x: 90, y: 130, deger: "taban * 3" }], bag: [[1, 2]], girdiler: "seviye", ciktilar: "altın sayısı", test: "{seviye:12}" };
yap("calistir:dene");
```

```ipucu
Sonuç 0 geliyorsa **Çıktı anahtarı** boştur ya da Döndür'deki ad farklıdır: tanınmayan ad 0 sayılır.
```

```denetim
dene("12. seviye 72, 3. seviye 15", function (d) { var a = d.fonksiyon("boss_odulu", { seviye: 12 }), b = d.fonksiyon("boss_odulu", { seviye: 3 }); d.olsun(a === 72 && b === 15, "12. seviye " + a + ", 3. seviye " + b + " verdi; 72 ve 15 bekleniyordu."); });
dene("odul değişince o da değişiyor", function (d) { d.olsun(d.grafik("functions", "boss_odulu"), "boss_odulu adında bir fonksiyon yok."); d.grafik("functions", "odul").dugum.forEach(function (x) { if (x.tur === "dondur") x.deger = "7"; }); var s = d.fonksiyon("boss_odulu", { seviye: 12 }); d.olsun(s === 21, "odul 7 döndürürken boss_odulu " + s + " verdi, 21 bekleniyordu. Hesabı kopyalama, Fonksiyon düğümüyle odul'e sor."); });
dene("dene scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:dene$|^komut:\/?mp script exec \S+ dene/), "Scriptler bölümünde dene'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.functions.boss_odulu = { ana: 1, dugum: [{ no: 1, tur: "fonksiyon", x: 90, y: 20, fonksiyon: "odul", cikti: "" }, { no: 2, tur: "dondur", x: 90, y: 130, deger: "taban * 3" }], bag: [[1, 2]] };
yap("calistir:dene");
```

```yanlis
k.functions.boss_odulu = { ana: 1, dugum: [{ no: 1, tur: "dondur", x: 90, y: 20, deger: "(seviye < 10 ? 5 : min(seviye * 2, 40)) * 3" }], bag: [] };
yap("calistir:dene");
```

## Yazı ve liste
bravo: Sayı girdi, yazı çıktı. Uzun bir koşul merdiveni yerine tek bir liste.
bolumler: functions, scripts
ac: functions/unvan
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet"]}

Hesap düğümleri yalnız sayıyla çalışmaz:

| Düğüm | Ne yapar | Örnek işlem |
| --- | --- | --- |
| **Metin** | Yazıyı değiştirir, arar, böler | `upper`, `contains`, `split`, `join`, `length` |
| **Liste** | Sıralı değerler tutar | `create`, `get`, `size`, `add`, `contains` |
| **NBT** | `{can:20,zirh:{kask:1}}` gibi iç içe veriyi okur, yazar | `parse`, `get`, `set`, `has` |
| **Her biri için**, **Tekrarla** | Altındaki kutuları tur tur çalıştırır | |

Unvan verelim: 0-9 Çırak, 10-19 Kalfa, 20-29 Usta. Listede sıra 0'dan başlar, yani sıra `seviye / 10`'un tam kısmıdır. 30 ve üstü bu listede yok; gerçek sunucuda sırayı bir `min` ile sınırlarsın.

**Tuzak:** bu kutular önce **ifade** olarak okunur. `Çırak,Kalfa,Usta` bir formül değildir; **Değer bir ifade** açık kalırsa Mappet onu okuyamaz, sessizce 0 yazar.

```kurulum
{"functions": {"unvan": {"ana": null, "dugum": [], "bag": [], "girdiler": "seviye", "ciktilar": "unvan", "test": "{seviye:25}"}}, "scripts": {"dene": "function main(c)\n{\n    for (var s = 5; s < 30; s += 10)\n    {\n        c.getSubject().send(s + \". seviye: \" + c.executeFunction(\"unvan\", \"{seviye:\" + s + \"}\"));\n    }\n}\n"}}
```

```gorev
`unvan` fonksiyonu seviyeye göre `Çırak` (0-9), `Kalfa` (10-19) ya da `Usta` (20-29) döndürsün. Unvanları bir **Liste** düğümünde topla; orada **Değer bir ifade** kapalı olsun.
```

```adimlar
1. **Liste** ekle, giriş yap: İşlem `create`, Liste anahtarı `unvanlar`, Değer `Çırak,Kalfa,Usta`. **Değer bir ifade** kutusunu **kapat**.
2. **Matematik** ekle: İşlem `floor`, A `seviye / 10`, Çıktı anahtarı `sira`.
3. Bir **Liste** daha: İşlem `get`, Liste anahtarı `unvanlar`, Değer `sira`, Çıktı anahtarı `unvan`. Burada ifade **açık** kalır, çünkü `sira` bir değişken.
4. **Döndür**: `unvan`. Dördünü yukarıdan aşağı bağla, `dene`'yi çalıştır.
```

```cozum
k.functions.unvan.dugum = [
    { no: 1, tur: "liste", x: 90, y: 10, islem: "create", liste: "unvanlar", deger: "Çırak,Kalfa,Usta", degerIfade: false },
    { no: 2, tur: "hesap", x: 90, y: 100, islem: "floor", a: "seviye / 10", cikti: "sira" },
    { no: 3, tur: "liste", x: 90, y: 190, islem: "get", liste: "unvanlar", deger: "sira", cikti: "unvan" },
    { no: 4, tur: "dondur", x: 90, y: 280, deger: "unvan" }
];
k.functions.unvan.bag = [[1, 2], [2, 3], [3, 4]]; k.functions.unvan.ana = 1;
yap("calistir:dene");
```

```ipucu
Hep 0 dönüyorsa birinci Liste'de **Değer bir ifade** açıktır. Döndür'de **Değeri ifade olarak işle** ise açık olmalı: orada `unvan` bir değişken adıdır.
```

```ipucu
15. seviyede Usta çıkıyorsa `floor` yerine doğrudan `seviye / 10` kullanmışsındır. Liste düğümü 1.5'i 2'ye yuvarlar.
```

```denetim
dene("5. seviye Çırak", function (d) { var s = d.fonksiyon("unvan", { seviye: 5 }); d.olsun(s !== true, "Fonksiyon true döndürdü: Döndür'e varılmadı. Giriş ve bağları denetle."); d.olsun(s === "Çırak", "5. seviye için " + s + " döndü, Çırak bekleniyordu." + (Number(s) === 0 ? " Listeyi kuran düğümde Değer bir ifade kapalı mı?" : "")); });
dene("10, 15 ve 19. seviye Kalfa", function (d) { [10, 15, 19].forEach(function (n) { var s = d.fonksiyon("unvan", { seviye: n }); d.olsun(s === "Kalfa", n + ". seviye için " + s + " döndü, Kalfa bekleniyordu. Sırayı floor ile aşağı yuvarla."); }); });
dene("25. seviye Usta", function (d) { var s = d.fonksiyon("unvan", { seviye: 25 }); d.olsun(s === "Usta", "25. seviye için " + s + " döndü, Usta bekleniyordu."); });
dene("dene scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:dene$|^komut:\/?mp script exec \S+ dene/), "Scriptler bölümünde dene'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.functions.unvan.dugum = [{ no: 1, tur: "liste", x: 90, y: 10, islem: "create", liste: "unvanlar", deger: "Çırak,Kalfa,Usta", degerIfade: true }, { no: 2, tur: "hesap", x: 90, y: 100, islem: "floor", a: "seviye / 10", cikti: "sira" }, { no: 3, tur: "liste", x: 90, y: 190, islem: "get", liste: "unvanlar", deger: "sira", cikti: "unvan" }, { no: 4, tur: "dondur", x: 90, y: 280, deger: "unvan" }];
k.functions.unvan.bag = [[1, 2], [2, 3], [3, 4]]; k.functions.unvan.ana = 1;
yap("calistir:dene");
```

```yanlis
k.functions.unvan.dugum = [{ no: 1, tur: "liste", x: 90, y: 10, islem: "create", liste: "unvanlar", deger: "Çırak,Kalfa,Usta", degerIfade: false }, { no: 3, tur: "liste", x: 90, y: 190, islem: "get", liste: "unvanlar", deger: "seviye / 10", cikti: "unvan" }, { no: 4, tur: "dondur", x: 90, y: 280, deger: "unvan" }];
k.functions.unvan.bag = [[1, 3], [3, 4]]; k.functions.unvan.ana = 1;
yap("calistir:dene");
```

## Faydası burada da aynı mı?
`odul` fonksiyonunu scriptte de yazabilirdin. Üç satır:

```js
function odul(seviye)
{
    return seviye < 10 ? 5 : Math.min(seviye * 2, 40);
}
```

O zaman bunu panelde kurmanın ne faydası var?

```secenek
- [ ] Hiç yok, düğümler yalnız yavaşlatır. :: Hız farkını oyuncu hissetmez. Asıl soru, kuralın nerede durduğu ve kaç yerden okunduğudur.
- [x] Faydası aynıdır: kural tek yerde durur, düzelttiğin an çağıran herkes yeni halini kullanır. :: Doğru. Düğüm ya da kod, önemli olan tek kopya olması. Kod bilmeyen bir arkadaşın sayıları değiştirecekse panel kolaylık sağlar.
- [ ] Yalnız fonksiyon paneli sonuç döndürebilir. :: Script fonksiyonları da `return` ile döndürür; kendi fonksiyonunu yazdığın ilk dersten beri yapıyorsun.
```

## Zor hali: fonksiyonu koşula sok
bravo: Koşul fonksiyonu tanımıyordu, sen cevabı onun okuyabildiği yere koydun. Artık her koşul bu sayıyı kullanabilir.
bolumler: events, functions
ac: events/kapi
ortam: {"kip": 0, "konum": [0.5, 1.5], "seviye": 12, "kontrol": ["sohbet", "seviye"], "defterGoster": true}

`kapi` olayı şunu istiyor: ödülü 20 ya da daha çok olan geçsin, ötekine "Henüz erken." yazsın.

Akla ilk gelen, Koşul'a `odul(seviye) >= 20` yazmaktır. **Olmaz.** İfadeler yalnız kendi hazır işlevlerini tanır: `state`, `min`, `inv_has` gibi. Senin fonksiyonunu bilmez, bütün ifadeyi 0 sayar, herkes kapıda kalır. Uyarı da çıkmaz.

Çözüm bir ara durak: önce cevabı bir **duruma yaz**, sonra koşul durumu **okusun**. Yazan iş için **Tetikleyici** düğümüne **Script** bloğu koy, **Satır içi** kutusunu işaretle:

```js
c.getSubject().getStates().setNumber("odul", c.executeFunction("odul", "{seviye:" + c.getSubject().getXpLevel() + "}"));
```

```kurulum
{"functions": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "kosul", "x": 90, "y": 20, "ikili": true, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "seviye < 10"}}, {"no": 2, "tur": "dondur", "x": 10, "y": 130, "deger": "5"}, {"no": 3, "tur": "hesap", "x": 170, "y": 130, "islem": "min", "a": "seviye * 2", "b": "40", "cikti": "altin"}, {"no": 4, "tur": "dondur", "x": 170, "y": 230, "deger": "altin"}], "bag": [[1, 2], [1, 3], [3, 4]], "girdiler": "seviye", "ciktilar": "altın sayısı", "test": "{seviye:5}"}}, "events": {"kapi": {"ana": 2, "dugum": [{"no": 2, "tur": "kosul", "x": 90, "y": 130, "ikili": true, "kosul": {"kip": "ifade", "bloklar": [], "ifade": ""}}, {"no": 3, "tur": "komut", "x": 10, "y": 250, "komut": "tellraw @s {\"text\":\"Kapı açık, geç.\"}"}, {"no": 4, "tur": "komut", "x": 170, "y": 250, "komut": "tellraw @s {\"text\":\"Henüz erken.\"}"}], "bag": [[2, 3], [2, 4]]}}}
```

```gorev
Olay önce oyuncunun ödülünü `odul` durumuna yazsın, sonra Koşul `odul` durumunun en az 20 olmasına baksın: `state("odul", subject) >= 20`. Aşağıdaki **Seviye** kutusunu değiştirip dene.
```

```adimlar
1. **Tetikleyici** ekle, giriş yap. İçine **Script**, **Satır içi**, yukarıdaki satır.
2. Tetikleyici'den **Koşul**'a bağla.
3. Koşul'un ifadesi: `state("odul", subject) >= 20`
4. **▶ Olayı tetikle**. Sonra Seviye'yi 5 yap, yeniden tetikle.
```

```cozum
var g = k.events.kapi;
g.dugum.push({ no: 1, tur: "tetik", x: 90, y: 20, tetik: [{ tur: "script", siklik: 1, ad: "", fonksiyon: "", satirici: true, kod: "c.getSubject().getStates().setNumber(\"odul\", c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\"));" }] });
g.bag.push([1, 2]); g.ana = 1;
g.dugum[0].kosul.ifade = "state(\"odul\", subject) >= 20";
yap("komut:/mp event trigger @p kapi");
```

```baska
var g = k.events.kapi;
g.dugum.push({ no: 1, tur: "tetik", x: 90, y: 20, tetik: [{ tur: "script", siklik: 1, ad: "", fonksiyon: "", satirici: true, kod: "c.getSubject().getStates().setNumber(\"odul\", c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\"));" }] });
g.bag.push([1, 2]); g.ana = 1;
g.dugum[0].kosul = { kip: "kosul", ifade: "", bloklar: [{ tur: "state", degil: false, veya: false, id: "odul", kiyas: ">=", deger: 20, metin: "", hedef: "subject" }] };
yap("komut:/mp event trigger @p kapi");
```

```ipucu
`state("odul")` sunucunun defterine bakar. Oyuncununki için ikinci bilgi gerekir: `state("odul", subject)`. Burada `subject` tırnaksız yazılır.
```

```denetim
dene("12. seviye geçiyor", function (d) { d.olayCalistir("kapi"); d.olsun(d.gordu("kapi acik") && !d.gordu("henuz erken"), "12. seviyenin ödülü 24, yani geçmeliydi. Sohbette: \"" + d.sonMesaj() + "\". " + (/odul\s*\(/.test(JSON.stringify(d.grafik("events", "kapi").dugum.map(function (x) { return x.kosul; }))) ? "Koşul ifadesi odul(...) fonksiyonunu tanımaz." : "Durum Koşul'dan önce yazılıyor mu, oyuncunun durumuna mı bakılıyor?")); }, { seviye: 12 });
dene("5. seviye geçemiyor", function (d) { d.olayCalistir("kapi"); d.olsun(d.gordu("henuz erken") && !d.gordu("kapi acik"), "5. seviyenin ödülü 5, geçmemeliydi. Sohbette: \"" + d.sonMesaj() + "\"."); }, { seviye: 5 });
dene("Eski cevap kalmıyor", function (d) { d.oyuncu.getStates().setNumber("odul", 40); d.olayCalistir("kapi"); d.olsun(d.gordu("henuz erken"), "Defterde eskiden kalma 40 vardı, 5. seviye yine de geçti. Durumu her seferinde Koşul'dan önce yaz."); }, { seviye: 5 });
dene("Olayı denedin", function (d) { d.olsun(d.yapti(/^komut:\/?mp event trigger \S+ kapi/), "▶ Olayı tetikle'ye bas."); });
```

```yanlis
k.events.kapi.dugum[0].kosul.ifade = "odul(seviye) >= 20";
yap("komut:/mp event trigger @p kapi");
```

```yanlis
var g = k.events.kapi;
g.dugum.push({ no: 1, tur: "tetik", x: 330, y: 250, tetik: [{ tur: "script", siklik: 1, ad: "", fonksiyon: "", satirici: true, kod: "c.getSubject().getStates().setNumber(\"odul\", c.executeFunction(\"odul\", \"{seviye:\" + c.getSubject().getXpLevel() + \"}\"));" }] });
g.bag.push([2, 1]);
g.dugum[0].kosul.ifade = "state(\"odul\", subject) >= 20";
yap("komut:/mp event trigger @p kapi");
```

## Kendi oyununda yap

```liste
- **Girdiler** ve **Çıktılar** kutularını doldur :: Üstte `odul(seviye)` diye imza çıkar. Altı ay sonra ne yolladığını oradan hatırlarsın.
- Yalnız hesap yapan fonksiyonda **Saf fonksiyon**, bir şey değiştirende **Eylem fonksiyonu** işaretini seç :: İkisi de nottur, çalışmayı değiştirmez. Saf olanı koşulda gönül rahatlığıyla çağırırsın.
- Fonksiyonun içine **Komut** düğümü koyacaksan `@s` yerine `${player_name}` yaz :: Fonksiyondaki komutu sunucu çalıştırır; sunucunun "kendisi" bir oyuncu değildir, `@s` kimseyi bulmaz.
- Scriptte adı yanlış yaz: `c.executeFunction("odull")` :: Hata çıkmaz, `true` döner. Fonksiyon sonucu sayı olmalıysa scriptte `typeof sonuc === "number"` diye bak.
```

## Son

- Girdi adıyla gelir, cevap **Döndür** ile çıkar. Döndür'e varılmazsa cevap `true`'dur.
- Hesabı kopyalama, sor: scriptten `c.executeFunction`, fonksiyondan **Fonksiyon** düğümü.
- Koşul ifadesi senin fonksiyonunu tanımaz; cevabı önce bir duruma yaz.

Buraya kadar oyuncular hep kendi görünüşleriyle dolaştı. Sıradaki derste bir scriptin içinden **morph** üretip insanların, eşyaların ve blokların kılığını değiştireceksin.
