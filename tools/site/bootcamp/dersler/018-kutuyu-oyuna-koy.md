# Şans kutunu gerçek oyuna koy
slug: kutuyu-oyuna-koy
seviye: kolay
bolum: Kendi sistemin
sure: 6
simge: chest
ozet: Tarayıcıda yazdığın kutuyu panele taşı, eşyaya bağla, sekiz maddelik listeyle dene.
hedef: Kendi yazdığın bir sistemi gerçek dünyaya kuracak ve bozulmadığını yöntemle göstereceksin.

Bir script tarayıcıda çalıştı diye bitmiş sayılmaz. Oyuna taşınır, bir şeye bağlanır ve **denenir**: envanter doluyken, çıkıp girince, iki kişi aynı anda kullanınca.

Bu ders kolay seviyenin son projesi. Sonunda elinde sağ tıklanan, gerçek bir şans kutusu olacak.

## Scripti panele taşı
bravo: Kod artık panelde. Bir sonraki adımda ona bir eşya vereceksin.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sohbet"]}

Geçen derste yazdığın kutunun bitmiş hali burada. Kendi yazdığını kullanmak istersen geçen dersin son adımını açıp kodunu kopyala; ödülleri değiştirdiysen onlar da gelsin.

```javascript
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    if (kacinci % 10 === 0)
    {
        odul = ODULLER[3];
    }

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    var ad = String(p.getName());

    p.sendActionBar("§7Kutu açılıyor...");
    c.scheduleScript(30, function (c2) { ac(c2, ad); });
}
```

```kurulum
{"scripts": {}}
```

```gorev
Panelde **`sans_kutusu`** adında bir script oluştur ve kodu içine yapıştır. Sonra sohbetten kendin için çalıştırıp bir ödül çıktığını gör.
```

```adimlar
1. Yukarıdaki kodun köşesindeki **Kopyala** düğmesine bas.
2. **Paneli aç**, **+ Ekle**, ad: `sans_kutusu`, **Tamam**.
3. Editördeki her şeyi seçip (Ctrl+A) yapıştır (Ctrl+V), **Kaydet**, **Kapat**.
4. Sohbete yaz: `/mp script exec @s sans_kutusu`
```

```cozum
k.scripts.sans_kutusu = "var BEKLEME = 60;\n\nvar ODULLER = [\n    { id: \"minecraft:bread\",      adet: 5, ad: \"Ekmek\" },\n    { id: \"minecraft:iron_ingot\", adet: 3, ad: \"Demir külçe\" },\n    { id: \"minecraft:gold_ingot\", adet: 2, ad: \"Altın külçe\" },\n    { id: \"minecraft:diamond\",    adet: 1, ad: \"Elmas\" }\n];\n\nfunction ac(c, ad)\n{\n    var p = c.getServer().getPlayer(ad);\n\n    if (!p) return;\n\n    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];\n    var kacinci = Math.floor(p.getStates().add(\"kutu_sayi\", 1));\n\n    if (kacinci % 10 === 0)\n    {\n        odul = ODULLER[3];\n    }\n\n    p.giveItem(mappet.createItem(odul.id, odul.adet));\n    p.sendTitle(\"§6\" + odul.ad);\n    p.send(\"§7Bu \" + kacinci + \". kutun.\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || !p.isPlayer()) return;\n\n    var defter = p.getStates();\n    var gecen = (Date.now() - defter.getNumber(\"kutu_son\")) / 1000;\n\n    if (gecen < BEKLEME)\n    {\n        p.sendActionBar(\"§cYeni kutuya \" + Math.ceil(BEKLEME - gecen) + \" saniye var.\");\n        return;\n    }\n\n    defter.setNumber(\"kutu_son\", Date.now());\n\n    var ad = String(p.getName());\n\n    p.sendActionBar(\"§7Kutu açılıyor...\");\n    c.scheduleScript(30, function (c2) { ac(c2, ad); });\n}\n";
yap("komut:/mp script exec @s sans_kutusu");
```

```ipucu
Panelde hazır gelen `function main` duruyorsa onu sil; yoksa iki `main` olur ve alttaki geçerli sayılır.
```

```denetim
dene("Panelde sans_kutusu var ve ödül veriyor", function (d) {
  d.script("sans_kutusu"); d.bekle(60);
  d.olsun(d.esya() > 0, "Script çalıştı ama 3 saniye sonra hâlâ ödül gelmedi. Kodun tamamını yapıştırdın mı?");
});
dene("Hemen ikinci kez açılmıyor", function (d) {
  d.script("sans_kutusu"); d.bekle(60); var n = d.esya(); d.script("sans_kutusu"); d.bekle(60);
  d.olsun(d.esya() === n, "Bekleme süresi çalışmıyor; ikinci kutu da açıldı.");
});
dene("Komutla denedin", function (d) { d.olsun(d.yapti(/^(komut:\/?mp script exec \S+ sans_kutusu|calistir:sans_kutusu|f6:sans_kutusu)/), "Sohbete yaz: /mp script exec @s sans_kutusu"); });
```

```yanlis
k.scripts["sans kutusu"] = "function main(c) {}";
```

## Eşyaya bağla
bravo: Artık bu, sıradan bir sandık değil. Oyuncuya verebileceğin bir eşya.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["esyaAc", "esya"]}

Elindeki eşyaya script bağlamak için onu eline alıp **END** tuşuna basarsın. **Scriptli eşya** ekranı açılır: üstte adı ve açıklaması, altında hangi olayda ne çalışacağı.

Bize gereken **Oyuncu: Havaya tıklayınca**. Bir bloğa bakarken tıklamak ayrı bir olaydır: **Blokla etkileşimde**. İkisine de bağlarsan yere bakarken de açılır, ama ender sandığı yere de konur. Şimdilik yalnız havaya bağla.

```kurulum
{"scripts": {"sans_kutusu": "var BEKLEME = 60;\n\nvar ODULLER = [\n    { id: \"minecraft:bread\",      adet: 5, ad: \"Ekmek\" },\n    { id: \"minecraft:iron_ingot\", adet: 3, ad: \"Demir külçe\" },\n    { id: \"minecraft:gold_ingot\", adet: 2, ad: \"Altın külçe\" },\n    { id: \"minecraft:diamond\",    adet: 1, ad: \"Elmas\" }\n];\n\nfunction ac(c, ad)\n{\n    var p = c.getServer().getPlayer(ad);\n\n    if (!p) return;\n\n    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];\n    var kacinci = Math.floor(p.getStates().add(\"kutu_sayi\", 1));\n\n    if (kacinci % 10 === 0)\n    {\n        odul = ODULLER[3];\n    }\n\n    p.giveItem(mappet.createItem(odul.id, odul.adet));\n    p.sendTitle(\"§6\" + odul.ad);\n    p.send(\"§7Bu \" + kacinci + \". kutun.\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || !p.isPlayer()) return;\n\n    var defter = p.getStates();\n    var gecen = (Date.now() - defter.getNumber(\"kutu_son\")) / 1000;\n\n    if (gecen < BEKLEME)\n    {\n        p.sendActionBar(\"§cYeni kutuya \" + Math.ceil(BEKLEME - gecen) + \" saniye var.\");\n        return;\n    }\n\n    defter.setNumber(\"kutu_son\", Date.now());\n\n    var ad = String(p.getName());\n\n    p.sendActionBar(\"§7Kutu açılıyor...\");\n    c.scheduleScript(30, function (c2) { ac(c2, ad); });\n}\n"}, "items": {"0": {"id": "ender_chest", "n": 1, "ad": "", "lore": []}}}
```

```gorev
Elindeki ender sandığın **adını** `§6Şans Kutusu` yap ve **havaya tıklayınca** `sans_kutusu` scriptini çalıştırsın. Ekranı kapatıp dene.
```

```adimlar
1. Oyunun altındaki **Eşya düzenleyici (END)** düğmesine bas.
2. **Görünen ad** kutusuna `§6Şans Kutusu` yaz.
3. **Oyuncu: Havaya tıklayınca** satırındaki **Tetikleyicileri düzenle...** düğmesine bas.
4. **+ Ekle**, **Script**, script olarak `sans_kutusu` seç. **Tamam**, **Kapat**.
5. **Elindekine sağ tıkla**.
```

```cozum
k.items[0].ad = "§6Şans Kutusu";
k.items[0].interact_with_air = [{ tur: "script", siklik: 1, ad: "sans_kutusu", fonksiyon: "", satirici: false, kod: "" }];
yap("esya:sag");
```

```ipucu
`§6` altın rengi demektir. `§` işaretini yazamıyorsan görev metninden kopyala.
```

```ipucu
Script tetikleyicisinde **Script** kutusu "(seçilmedi)" kalırsa oyunda hiçbir şey olmaz ve hata da çıkmaz.
```

```denetim
dene("Eşyanın adı Şans Kutusu", function (d) {
  var e = d.k.items && d.k.items[0];
  d.olsun(e && sade(e.ad || "").indexOf("sans kutusu") >= 0, "Eşyanın adı \"" + duz(e && e.ad || "") + "\". Şans Kutusu olmalı.");
});
dene("Havaya sağ tıklayınca ödül geliyor", function (d) {
  var once = d.esya();
  d.is({ tur: "esya", nerede: "hava" }); d.bekle(60);
  d.olsun(d.esya() > once, "Sağ tıkladık, 3 saniye bekledik, ödül gelmedi. Havaya tıklayınca listesinde sans_kutusu seçili mi?");
});
dene("Kendin denedin", function (d) { d.olsun(d.yapti(/^esya:sag/), "Ekranı kapat ve Elindekine sağ tıkla düğmesine bas."); });
```

```yanlis
k.items[0].ad = "§6Şans Kutusu";
k.items[0].interact_with_block = [{ tur: "script", siklik: 1, ad: "sans_kutusu", fonksiyon: "", satirici: false, kod: "" }];
yap("esya:sag");
```

## Denerken süreyi kısalt
bravo: Beş saniyede bir deneme. Bitince eski süreye dönmeyi unutma.
bolumler: scripts
ortam: {"kip": 0, "kontrol": ["esya"], "defterGoster": true}

"Bekleme süresi çalışıyor mu" sorusunu denemek için her seferinde 60 saniye beklemek istemezsin. Ayarlar bu yüzden kodun en üstünde, büyük harfle durur: denerken `BEKLEME` sayısını 5 yaparsın.

Tehlikesi de burada: denemesi biten kod 5 ile sunucuya giderse oyuncular beş saniyede bir elmas çeker. Satırın sonuna kendine bir not bırak:

```javascript
var BEKLEME = 5; // deneme bitince 60 yap
```

```kurulum
{"scripts": {"sans_kutusu": "var BEKLEME = 60;\n\nvar ODULLER = [\n    { id: \"minecraft:bread\",      adet: 5, ad: \"Ekmek\" },\n    { id: \"minecraft:iron_ingot\", adet: 3, ad: \"Demir külçe\" },\n    { id: \"minecraft:gold_ingot\", adet: 2, ad: \"Altın külçe\" },\n    { id: \"minecraft:diamond\",    adet: 1, ad: \"Elmas\" }\n];\n\nfunction ac(c, ad)\n{\n    var p = c.getServer().getPlayer(ad);\n\n    if (!p) return;\n\n    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];\n    var kacinci = Math.floor(p.getStates().add(\"kutu_sayi\", 1));\n\n    if (kacinci % 10 === 0)\n    {\n        odul = ODULLER[3];\n    }\n\n    p.giveItem(mappet.createItem(odul.id, odul.adet));\n    p.sendTitle(\"§6\" + odul.ad);\n    p.send(\"§7Bu \" + kacinci + \". kutun.\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || !p.isPlayer()) return;\n\n    var defter = p.getStates();\n    var gecen = (Date.now() - defter.getNumber(\"kutu_son\")) / 1000;\n\n    if (gecen < BEKLEME)\n    {\n        p.sendActionBar(\"§cYeni kutuya \" + Math.ceil(BEKLEME - gecen) + \" saniye var.\");\n        return;\n    }\n\n    defter.setNumber(\"kutu_son\", Date.now());\n\n    var ad = String(p.getName());\n\n    p.sendActionBar(\"§7Kutu açılıyor...\");\n    c.scheduleScript(30, function (c2) { ac(c2, ad); });\n}\n"}, "items": {"0": {"id": "ender_chest", "n": 1, "ad": "§6Şans Kutusu", "lore": ["§7Sağ tıkla ve aç"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "sans_kutusu", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
Panelde `BEKLEME` sayısını **5** yap ve yanına not yaz. Kutuyu aç, hemen bir daha dene (reddetmeli), 5 saniye sonra bir daha aç.
```

```adimlar
1. **Paneli aç**. İlk satırda 60 yazan yeri 5 yap, sonuna `// deneme bitince 60 yap` ekle.
2. **Kapat**. Eşyaya sağ tıkla: kutu açılır.
3. Hemen yeniden tıkla: "Yeni kutuya ... saniye var".
4. Beş saniye sonra bir daha tıkla: ikinci kutu açılır.
```

```cozum
k.scripts.sans_kutusu = k.scripts.sans_kutusu.replace("var BEKLEME = 60;", "var BEKLEME = 5; // deneme bitince 60 yap");
yap("esya:sag"); yap("esya:sag"); yap("esya:sag");
```

```ipucu
Yalnız ilk satır değişecek. `BEKLEME` yazan öteki satırlara dokunma; onlar sayıyı buradan okuyor.
```

```denetim
dene("Kutu 5 saniye sonra yeniden açılıyor", function (d) {
  d.is({ tur: "esya", nerede: "hava" }); d.bekle(110); var n = d.esya();
  d.is({ tur: "esya", nerede: "hava" }); d.bekle(40);
  d.olsun(d.esya() > n, "5,5 saniye sonra ikinci kutu açılmadı. BEKLEME 5 mi?");
});
dene("5 saniye dolmadan açılmıyor", function (d) {
  d.is({ tur: "esya", nerede: "hava" }); d.bekle(60); var n = d.esya();
  d.is({ tur: "esya", nerede: "hava" }); d.bekle(35);
  d.olsun(d.esya() === n, "3 saniye sonra da açıldı. Süreyi 5'in altına indirme, denetimi silme.");
});
dene("Kendine not bıraktın", function (d) {
  d.olsun(/BEKLEME\s*=\s*5\s*;[^\n]*\/\/.*60/.test(d.k.scripts.sans_kutusu), "Aynı satırın sonuna yaz: // deneme bitince 60 yap");
});
dene("En az üç kez denedin", function (d) {
  d.olsun((d.k.yapilan || []).filter(function (y) { return y === "esya:sag"; }).length >= 3, "Üç deneme: aç, hemen tekrar dene, süre dolunca tekrar aç.");
});
```

```yanlis
k.scripts.sans_kutusu = k.scripts.sans_kutusu.replace("var BEKLEME = 60;", "var BEKLEME = 0; // deneme bitince 60 yap");
yap("esya:sag"); yap("esya:sag"); yap("esya:sag");
```

## Nerede denemeli

Kutuyu yaratıcı modda denedin, her şey yolunda. Bir arkadaşın hayatta kalma modunda açtı ve "ödülüm yok" dedi. Envanteri tıka basa doluydu; ödül ayağının dibine düşmüş, o görmemişti.

Bundan ne öğrenirsin?

```secenek
- [x] Oyuncu nasıl kullanacaksa öyle denemeliyim: hayatta kalma modunda ve envanter doluyken de. :: Yaratıcı mod birçok sorunu gizler. Kendini en kötü durumdaki oyuncunun yerine koy.
- [ ] Yaratıcı modda çalışıyorsa script doğrudur, sorun oyuncudadır. :: Oyuncu senin yazmadığın bir durumu buldu. Bu senin işin.
- [ ] Kutuyu yalnız yaratıcı modda kullandırmalıyım. :: Sorunu çözmez, saklar.
```

## Sekiz maddelik deneme

Şimdi kendi oyununda. Gerçek sunucu yapan herkesin böyle bir listesi vardır: her satır "şunu yap, şunu görmelisin" der. Biri tutmazsa hatayı **satırıyla** not al: ne yaptın, ne bekledin, ne oldu.

```liste
- Açılıyor: kutuya sağ tıklayınca 1,5 saniye sonra ödül geliyor :: Panelde scripti oluştur, eşyayı eline al, **END** ile bağla. BEKLEME 5 olsun.
- Ödül doğru: başlıkta yazan ile envantere gelen aynı :: "Elmas" yazıp demir veriyorsa tablodaki `id` ile `ad` ayrı satırlardan gelmiştir.
- Bekleme çalışıyor: hemen ikinci kez açılmıyor, kalan süreyi söylüyor :: Süre geriye doğru azalmalı.
- Çıkıp girince sürüyor: dünyadan çık, gir, kaçıncı kutun olduğunu unutmamış :: `/mp state print @s` ile de bakabilirsin.
- Envanter doluyken: ödül kaybolmuyor, yere düşüyor :: Hayatta kalma modunda envanteri taşla doldurup dene. Oyuncu görsün diye sohbete "envanterin doluysa yere bak" yazabilirsin.
- İki oyuncu karışmıyor: biri açınca ötekinin süresi dolmuyor :: Tek başınaysan bir arkadaşını yerel ağdan çağır ya da bu satırı sonraya bırak.
- Onuncu kutu garantili: 10. kutuda elmas çıkıyor :: Dokuz kez açmak yerine `/mp state set @s kutu_sayi 9` yaz, sonra bir kez aç.
- Hata yok: `/mp script errors sans_kutusu` boş diyor :: Sonra BEKLEME sayısını 60 yap ve kaydet.
```

## Zor hali: duvara koy
bravo: Aynı script, bu kez bir blokta. Script nereye bağlandığını bilmez, bilmesi de gerekmez.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sag", "kip"], "bloklar": [["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4]]}

Sunucunun meydanına herkesin kullanacağı bir kutu koy: scripti eşya yerine **tetikleyici bloğuna** bağla. Deneme de bitti; süreyi eski haline getirmenin zamanı.

```kurulum
{"scripts": {"sans_kutusu": "var BEKLEME = 5;\n\nvar ODULLER = [\n    { id: \"minecraft:bread\",      adet: 5, ad: \"Ekmek\" },\n    { id: \"minecraft:iron_ingot\", adet: 3, ad: \"Demir külçe\" },\n    { id: \"minecraft:gold_ingot\", adet: 2, ad: \"Altın külçe\" },\n    { id: \"minecraft:diamond\",    adet: 1, ad: \"Elmas\" }\n];\n\nfunction ac(c, ad)\n{\n    var p = c.getServer().getPlayer(ad);\n\n    if (!p) return;\n\n    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];\n    var kacinci = Math.floor(p.getStates().add(\"kutu_sayi\", 1));\n\n    if (kacinci % 10 === 0)\n    {\n        odul = ODULLER[3];\n    }\n\n    p.giveItem(mappet.createItem(odul.id, odul.adet));\n    p.sendTitle(\"§6\" + odul.ad);\n    p.send(\"§7Bu \" + kacinci + \". kutun.\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || !p.isPlayer()) return;\n\n    var defter = p.getStates();\n    var gecen = (Date.now() - defter.getNumber(\"kutu_son\")) / 1000;\n\n    if (gecen < BEKLEME)\n    {\n        p.sendActionBar(\"§cYeni kutuya \" + Math.ceil(BEKLEME - gecen) + \" saniye var.\");\n        return;\n    }\n\n    defter.setNumber(\"kutu_son\", Date.now());\n\n    var ad = String(p.getName());\n\n    p.sendActionBar(\"§7Kutu açılıyor...\");\n    c.scheduleScript(30, function (c2) { ac(c2, ad); });\n}\n"}, "blocks": [{"id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [], "carpisir": true}]}
```

```gorev
`BEKLEME` sayısını **60**'a geri al. Sonra duvardaki tetikleyici bloğunun **sağ tık** listesine `sans_kutusu` scriptini bağla ve hayatta kalma modunda dene.
```

```adimlar
1. **Paneli aç**, ilk satırdaki 5'i 60 yap, **Kapat**.
2. Bloğa sağ tıkla, sağ tık listesine **Script** ekle: `sans_kutusu`.
3. **Tamam**, **Kapat**, hayatta kalma moduna geç, bloğa sağ tıkla.
```

```cozum
k.scripts.sans_kutusu = k.scripts.sans_kutusu.replace("var BEKLEME = 5;", "var BEKLEME = 60;");
k.blocks[0].sag = [{ tur: "script", siklik: 1, ad: "sans_kutusu", fonksiyon: "", satirici: false, kod: "" }];
yap("blok:sag");
```

```ipucu
Süre denetiminden kalıyorsan panelde ilk satıra bak: hâlâ 5 mi yazıyor?
```

```denetim
dene("Bloğa sağ tıklayan ödül alıyor", function (d) {
  d.blokaTikla("sag"); d.bekle(60);
  d.olsun(d.esya() > 0, "Bloğa tıkladık, 3 saniye sonra ödül gelmedi. Sağ tık listesinde sans_kutusu var mı?");
});
dene("30 saniye sonra hâlâ açılmıyor", function (d) {
  d.blokaTikla("sag"); d.bekle(600); var n = d.esya(); d.blokaTikla("sag"); d.bekle(40);
  d.olsun(d.esya() === n, "30 saniye sonra ikinci kutu açıldı. BEKLEME'yi 60 yapmayı unuttun.");
});
dene("60 saniye sonra açılıyor", function (d) {
  d.blokaTikla("sag"); d.bekle(1210); var n = d.esya(); d.blokaTikla("sag"); d.bekle(40);
  d.olsun(d.esya() > n, "Bir dakika sonra da açılmadı.");
});
dene("Kendin denedin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Hayatta kalma modunda bloğa sağ tıkla."); });
```

```yanlis
k.blocks[0].sag = [{ tur: "script", siklik: 1, ad: "sans_kutusu", fonksiyon: "", satirici: false, kod: "" }];
yap("blok:sag");
```

## Son

Kolay seviye bitti. Hiç kod bilmeden başladın; şimdi kendi yazdığın bir sistem gerçek bir dünyada, bir eşyanın ya da bir bloğun içinde çalışıyor.

- Script bir yerde durur, birçok yere bağlanır: eşya, blok, olay, komut.
- Ayarlar en üstte: denerken kısalt, bitince geri al.
- "Çalışıyor" demek, listedeki her satırı denedim demektir.

Orta seviyede bu parçalarla bir **köy** kuracaksın: özel eşyalar, komutlar, bölgeler, konuşan karakterler ve görevler.
