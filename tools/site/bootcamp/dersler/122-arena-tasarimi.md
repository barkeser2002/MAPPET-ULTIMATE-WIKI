# Tasarla ve böl
slug: arena-tasarimi
seviye: zor
bolum: Bitirme projesi: boss arenası
sure: 15
simge: iron_door
ozet: Boss arenasının boş iskeletini kur: dört hal, tek ayar tablosu, kararı veren tek yer.
hedef: Bir boss arenasını kâğıtta tasarlayacak, beş küçük parçaya bölecek ve baştan sona dönen boş halini kuracaksın.

Ev yapan usta işe perdeyi asarak başlamaz. Önce temeli atar, duvarı örer, çatıyı kapatır. Evin içi bomboştur ama kapıdan girip bütün odaları gezebilirsin.

Dört ders boyunca bir **boss arenası** kuruyorsun ve bu derste evin kabasını çıkarıyorsun. Ateş topu yok, kükreme yok. Ama kapıdan girip sonuna kadar gidebiliyorsun. Sonraki üç ders aynı kodun içini dolduracak: boss, ödül, son kontrol.

## Yedi cümle
bravo: Arena artık bir cümle yığını değil, dört hal. Kod da tam bu dört parçaya bölünecek.

Koddan önce kâğıt. Oyuncunun **gördüğü** şeyi yedi kısa cümleyle yaz. Kod kelimesi kullanma; "state", "tick", "fonksiyon" yok.

Sonra her cümlenin yanına şunu yaz: bu olurken arena hangi haldedir? Durum makinesini **Durum ve geçiş** dersinde kurmuştun. Burada dört hal yetiyor: **kapalı**, **bekliyor**, **savaş**, **ödül**.

Tuzak: cümle iki hale birden giriyorsa cümle iki iş anlatıyordur. İkiye böl.

```gorev
Yedi cümleyi ait olduğu hale taşı.
```

```tasi
- Kapı taşına ilk dokunan oyuncu arenayı açar => kapalı :: Kapalı arena yalnız bu işi bekler.
- Ekranda geri sayım akar, arkadaşların yetişir => bekliyor :: Kapı hâlâ açık. Süre dolunca savaş başlar.
- Boss ortada belirir ve saldırır => savaş :: Bu ders boş duracak, sonraki ders dolacak.
- Canı azaldıkça boss hızlanır, yeni saldırılar açar => savaş :: Aşamalar ayrı bir hal değildir; savaşın içindeki bir ayrıntıdır.
- Düşen oyuncu dışarıda uyanır, ötekiler sürdürür => savaş :: Bir kişinin ölmesi arenayı bitirmez.
- Sıralama görünür, herkes payını alır => ödül :: Boss öldükten sonraki birkaç saniye.
- Herkes kapının önüne döner, arena yeni oyuncuları bekler => kapalı :: Son cümle ilk cümleye bağlanır. Arena böylece durmadan dönebilir.
```

## İlk ne yazılır?
bravo: Önce iskelet. Boş haliyle dönmeyen arena, süslü haliyle hiç dönmez.

Elinde dört hal ve yedi cümle var. İçinde bir ses "önce o ateş topunu yapayım" diyor.

Tuzak: **efektten başlamak**. İki gün uğraşırsın, ateş topu çok güzel olur. Sonra oyuncu ortada çıkınca arenanın hiç kapanmadığını görürsün ve ateş topunun yarısını yeniden yazarsın.

İlk yazılacak şey ne?

```secenek
- [ ] En gösterişli saldırı; gerisi ona göre şekillenir :: Saldırı, savaş halinin içinde yaşar. O hal ne zaman başlar, ne zaman biter, daha belli değil.
- [x] Baştan sona dönen en küçük hal: giriş, geri sayım, boş savaş, ödül, kapanış :: Doğru. Bundan sonra eklediğin her parçayı hemen, gerçek yerinde denersin.
- [ ] Ayar paneli; oyuncu sayısı ve süreler oradan değişsin :: Henüz ayarlanacak bir şey yok. Tek tablo yeter, onu da az sonra yazacaksın.
- [ ] Boss'un modeli ve sesleri :: Model hazır olunca da arena dönmüyor olacak. Süs en sona kalır, çünkü en kolay değişen odur.
```

## Dört hal, bir tablo
bolumler: scripts
ac: scripts/arena/hal
bravo: Arena boş ama dönüyor. Yanlış anda gelen olay da hiçbir şeyi bozmuyor.
ortam: {"dunya": "arena", "taze": true, "kontrol": ["blok:0", "blok:1"], "defterGoster": ["arena", "arena_no", "arena_oldu"]}

**Geçiş tablosu** dersindeki tablo burada işe yarıyor: soldaki hal, yanında "hangi olay gelirse hangi hale geçer". Tabloda olmayan olay yok sayılır.

| Hal | Olay ve yeni hal |
|---|---|
| kapali | girildi: bekliyor |
| bekliyor | sureDoldu: savas, bosaldi: kapali |
| savas | bossOldu: odul, bosaldi: kapali, sureDoldu: kapali |
| odul | sureDoldu: kapali |

Bu tablo `arena/hal` modülünde duruyor. Dışarıya yalnız dört şey açar: `hal(c)`, `kalan(c)`, `olay(c, ad)` ve `giris`. Ötekiler halin nasıl saklandığını bilmez, **olay adını** söyler. `giris` boş bir kutudur; ana script "bu hale girince şunu yap" diye doldurur.

Boss henüz yok. Onun yerine arenanın ortasında bir düğme duruyor. Bastığında "boss öldü" sayılır.

Bu derslerde bir scripti kaydettiğin an sahne yeni kodla baştan kurulur. Gerçek oyunda aynı işi `/mp script reload arena` yapar: ana script modülleri ancak o zaman yeniden okur.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\n// Her hal şimdilik yalnız adını söylüyor. İçleri sonra dolacak.\nH.giris.bekliyor = function (c)\n{\n    c.send(\"§eBekliyor: §7geri sayım burada akacak\");\n    don(c, defter(c).add(\"arena_no\", 1));\n};\n\nH.giris.savas = function (c)\n{\n    c.send(\"§cSavaş: §7boss burada olacak\");\n};\n\nH.giris.odul = function (c)\n{\n    c.send(\"§6Ödül: §7sıralama burada olacak\");\n};\n\nH.giris.kapali = function (c)\n{\n    c.send(\"§7Kapalı: herkes dışarı\");\n};\n\n// Yarım saniyede bir bakar. no değiştiyse bu döngü eskimiştir.\nfunction don(c, no)\n{\n    if (defter(c).getNumber(\"arena_no\") !== no || H.hal(c) === \"kapali\") return;\n\n    if (H.kalan(c) <= 0) H.olay(c, \"sureDoldu\");\n\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    if (!H.olay(c, \"girildi\")) c.getSubject().sendActionBar(\"§7Arena açık, hal: §f\" + H.hal(c) + \" \" + H.kalan(c) + \" sn\");\n}\n\n// Boss gelene kadar onun yerine duran düğme\nfunction dugme(c)\n{\n    if (!H.olay(c, \"bossOldu\")) c.getSubject().sendActionBar(\"§7Şu an savaş yok\");\n}\n","arena/hal":"// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    // Üç satır daha: bekliyor, savas, odul\n\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (SURE[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n"},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]},{"id":"trigger","x":0,"y":64,"z":15,"ad":"Boss yerine düğme","sagYazi":"Boss öldü say","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dugme"}]}]}
```

```gorev
Tablonun üç satırını ve `olay` fonksiyonunu yaz. Tabloda karşılığı olmayan olay hiçbir şeyi değiştirmesin ve `false` döndürsün.

- `bekliyor`: `sureDoldu` gelince `savas`, `bosaldi` gelince `kapali`
- `savas`: `bossOldu` gelince `odul`, `bosaldi` ya da `sureDoldu` gelince `kapali`
- `odul`: `sureDoldu` gelince `kapali`
```

```adimlar
1. `arena/hal` açık. `GECIS` içine yukarıdaki tablodan **bekliyor**, **savas** ve **odul** satırlarını ekle. Satır aralarına virgül koy.
2. `olay` içinde yeni hali bul: `var yeni = GECIS[hal(c)][ad];`
3. Yoksa çık: `if (!yeni) return false;`
4. Varsa geç: `gec(c, yeni);` ve `return true;`
5. **Kaydet**. **Kapı taşına tıkla**, geri sayımı bekle, **Boss öldü say** de. Dört hal de sohbette görünmeli.
```

```cozum
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Üç satır daha: bekliyor, savas, odul\n\n", function () { return "    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n", function () { return "    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n"; });
```

```baska
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Üç satır daha: bekliyor, savas, odul\n\n", function () { return "    odul: {sureDoldu: \"kapali\"},\n    savas: {sureDoldu: \"kapali\", bossOldu: \"odul\", bosaldi: \"kapali\"},\n    bekliyor: {bosaldi: \"kapali\", sureDoldu: \"savas\"}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n", function () { return "    var satir = GECIS[hal(c)];\n\n    if (satir[ad])\n    {\n        gec(c, satir[ad]);\n        return true;\n    }\n\n    return false;\n"; });
```

```yanlis
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Üç satır daha: bekliyor, savas, odul\n\n", function () { return "    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n", function () { return "    gec(c, GECIS[hal(c)][ad]);\n\n    return true;\n"; });
```

```yanlis
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Üç satır daha: bekliyor, savas, odul\n\n", function () { return "    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n", function () { return "    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n"; });
```

```yanlis
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Üç satır daha: bekliyor, savas, odul\n\n", function () { return "    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"bekliyor\"}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("    // Satırı oku. Yoksa false döndür. Varsa gec(c, yeni) de, true döndür\n\n", function () { return "    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n"; });
```

```ipucu
Örnek satır: `bekliyor: {sureDoldu: "savas", bosaldi: "kapali"},`. Soldaki ad olay, sağdaki tırnaklı ad gidilecek hal.
```

```ipucu
`GECIS[hal(c)]` şu anki halin satırıdır. Sonuna `[ad]` koyunca olayın karşılığını alırsın. Karşılığı yoksa `undefined` gelir.
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function kapi(d) { d.blokaTikla("sag", 0); }
function dugme(d) { d.blokaTikla("sag", 1); }
dene("Boş arena baştan sona dönüyor", function (d) { var yol = []; kapi(d); yol.push(hal(d)); d.bekle(112); yol.push(hal(d)); dugme(d); yol.push(hal(d)); d.bekle(112); yol.push(hal(d)); d.olsun(yol.join() === "bekliyor,savas,odul,kapali", "Beklenen yol: bekliyor, savas, odul, kapali. Olan: " + yol.join(", ") + "."); });
dene("Yanlış anda gelen olay bir şey bozmuyor", function (d) { dugme(d); d.olsun(hal(d) === "kapali", "Arena kapalıyken \"boss öldü\" olayı geldi ve hal \"" + hal(d) + "\" oldu. Tabloda karşılığı olmayan olay yok sayılmalı."); kapi(d); dugme(d); d.olsun(hal(d) === "bekliyor", "Geri sayım sürerken \"boss öldü\" olayı geldi ve hal \"" + hal(d) + "\" oldu. bekliyor satırında bossOldu yok; olay false döndürüp çıkmalı."); });
dene("Kimse kazanamazsa süre bitiriyor", function (d) { kapi(d); d.bekle(112); d.olsun(hal(d) === "savas", "Geri sayım bitince savaş başlamadı, hal " + hal(d) + "."); d.bekle(420); d.olsun(hal(d) === "kapali", "Savaş süresi dolalı çok oldu ama hal hâlâ " + hal(d) + ". savas satırına sureDoldu: \"kapali\" ekle."); });
dene("İkinci oyun da açılıyor", function (d) { for (var i = 0; i < 2; i++) { kapi(d); d.bekle(112); dugme(d); d.bekle(112); } d.olsun(hal(d) === "kapali", "İkinci oyunun sonunda arena kapanmadı, hal " + hal(d) + "."); kapi(d); d.olsun(hal(d) === "bekliyor", "İki oyundan sonra kapı taşı arenayı açmadı, hal " + hal(d) + "."); });
```

## Bütün sayılar tek tabloda
bolumler: scripts
ac: scripts/arena/ayar
bravo: Geri sayımı değiştirmek isteyen artık kod okumuyor, tek satıra bakıyor.
ortam: {"dunya": "arena", "taze": true, "kontrol": ["blok:0", "blok:1"], "defterGoster": ["arena", "arena_no", "arena_oldu"]}

Savaşı zorlaştırmak isteyen biri hangi dosyayı açacak? Süre `hal` içinde, boss'un canı `boss` içinde, kapının yeri ana scriptteyse cevap "hepsini". Bir hafta sonra sen de bulamazsın.

Çözümü **Modüller** dersinde görmüştün: ayarlar da bir modüldür. `arena/ayar` yalnız sayıları ve adları taşır, hiçbir iş yapmaz. Ötekiler ondan okur.

```text
var AYAR = require("arena/ayar");
AYAR.sure.savas        // 20
```

Tuzak: sayıyı tabloya **kopyalayıp** eskisini yerinde bırakmak. İki sayı olunca biri yalan söyler: tabloyu değiştirirsin, arena duymaz.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false},"arena/ayar":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\n// Her hal şimdilik yalnız adını söylüyor. İçleri sonra dolacak.\nH.giris.bekliyor = function (c)\n{\n    c.send(\"§eBekliyor: §7geri sayım burada akacak\");\n    don(c, defter(c).add(\"arena_no\", 1));\n};\n\nH.giris.savas = function (c)\n{\n    c.send(\"§cSavaş: §7boss burada olacak\");\n};\n\nH.giris.odul = function (c)\n{\n    c.send(\"§6Ödül: §7sıralama burada olacak\");\n};\n\nH.giris.kapali = function (c)\n{\n    c.send(\"§7Kapalı: herkes dışarı\");\n};\n\n// Yarım saniyede bir bakar. no değiştiyse bu döngü eskimiştir.\nfunction don(c, no)\n{\n    if (defter(c).getNumber(\"arena_no\") !== no || H.hal(c) === \"kapali\") return;\n\n    if (H.kalan(c) <= 0) H.olay(c, \"sureDoldu\");\n\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    if (!H.olay(c, \"girildi\")) c.getSubject().sendActionBar(\"§7Arena açık, hal: §f\" + H.hal(c) + \" \" + H.kalan(c) + \" sn\");\n}\n\n// Boss gelene kadar onun yerine duran düğme\nfunction dugme(c)\n{\n    if (!H.olay(c, \"bossOldu\")) c.getSubject().sendActionBar(\"§7Şu an savaş yok\");\n}\n","arena/hal":"// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (SURE[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n","arena/ayar":"// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.\nmodule.exports =\n{\n    kapi: {x: 0.5, y: 64, z: 2.5},\n    merkez: {x: 0.5, y: 64, z: 15.5},\n    yaricap: 9,\n\n    // saniye\n    // sure: üç halin süresi\n\n};\n"},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]},{"id":"trigger","x":0,"y":64,"z":15,"ad":"Boss yerine düğme","sagYazi":"Boss öldü say","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dugme"}]}]}
```

```gorev
Üç süreyi `arena/hal` içinden `arena/ayar` tablosuna taşı. `hal` sürelerini oradan okusun, kendi `SURE` tablosu kalmasın. Tablodaki adı `sure` olsun: `sure: {bekliyor: 5, savas: 20, odul: 5}`. `hal` onu `require("arena/ayar")` ile alır.
```

```adimlar
1. `arena/ayar` açık. Yorumun yerine ekle: `sure: {bekliyor: 5, savas: 20, odul: 5}`. Üstündeki satırların virgülü hazır.
2. Listeden `arena/hal` scriptini aç. En üstteki `SURE` satırını ve yorumunu sil, yerine `var AYAR = require("arena/ayar");` yaz.
3. `gec` içindeki `SURE[yeni]` yerine `AYAR.sure[yeni]` yaz.
4. **Kaydet**, arenayı bir kez döndür. Sonra tabloda `bekliyor` sayısını 2 yap ve yeniden dene.
```

```cozum
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("    // sure: üç halin süresi\n\n", function () { return "    sure: {bekliyor: 5, savas: 20, odul: 5}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n", function () { return "var AYAR = require(\"arena/ayar\");\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("(SURE[yeni] || 0)", function () { return "(AYAR.sure[yeni] || 0)"; });
```

```baska
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("    // sure: üç halin süresi\n\n", function () { return "    sure:\n    {\n        bekliyor: 5,\n        savas: 20,\n        odul: 5\n    }\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n", function () { return "var SURE = require(\"arena/ayar\").sure;\n"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("    // sure: üç halin süresi\n\n", function () { return "    sure: {bekliyor: 5, savas: 20, odul: 5}\n"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("    // sure: üç halin süresi\n\n", function () { return "    sure: {bekliyor: 5, savas: 20, odul: 5}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n", function () { return "var AYAR = require(\"ayar\");\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("(SURE[yeni] || 0)", function () { return "(AYAR.sure[yeni] || 0)"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("    // sure: üç halin süresi\n\n", function () { return "    sureler: {bekliyor: 5, savas: 20, odul: 5}\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("// Haller kaç saniye sürer?\nvar SURE = {bekliyor: 5, savas: 20, odul: 5};\n", function () { return "var AYAR = require(\"arena/ayar\");\n"; });
k.scripts["arena/hal"] = k.scripts["arena/hal"].replace("(SURE[yeni] || 0)", function () { return "(AYAR.sure[yeni] || 0)"; });
```

```ipucu
`require` içine klasörüyle yazılır: `require("arena/ayar")`. Yalnız `"ayar"` yazarsan böyle bir script yoktur.
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function kapi(d) { d.blokaTikla("sag", 0); }
dene("Arena eskisi gibi dönüyor", function (d) { var yol = []; kapi(d); yol.push(hal(d)); d.bekle(112); yol.push(hal(d)); d.blokaTikla("sag", 1); d.bekle(112); yol.push(hal(d)); d.olsun(yol.join() === "bekliyor,savas,kapali", "Beklenen yol: bekliyor, savas, kapali. Olan: " + yol.join(", ") + ". Süre 0 gelirse hal bir anda geçer: adların hal adlarıyla aynı mı?"); });
dene("Tablodaki sayı değişince arena da değişiyor", function (d) { var a = String(d.k.scripts["arena/ayar"]), y = a.replace(/(bekliyor["']?\s*:\s*)\d+/, "$12"); d.olsun(a !== y, "arena/ayar içinde bekliyor süresi yok."); d.betikYaz("arena/ayar", y); d.is({ tur: "komut", yazi: "/mp script reload arena" }); kapi(d); d.bekle(55); d.olsun(hal(d) === "savas", "Tabloda bekliyor 2 yapıldı ama savaş 2 saniye sonra başlamadı, hal " + hal(d) + ". hal modülü kendi sayısını kullanıyor olabilir."); });
dene("Eski tablo silindi", function (d) { d.olsun(!/SURE\s*=\s*\{/.test(d.k.scripts["arena/hal"]), "arena/hal içinde kendi SURE tablosu hâlâ duruyor. Aynı sayı iki yerde yazılı."); });
```

## Kararı kim veriyor?
bolumler: scripts
ac: scripts/arena
bravo: Aynı anda gelen iki haber artık her seferinde aynı sırayla okunuyor. Sonuç şansa kalmıyor.
ortam: {"dunya": "arena", "taze": true, "gercekHasar": true, "elde": "iron_sword", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5}], "kontrol": ["blok:0", ["kapi", "Ece", 0, "Ece de girsin"], "blok:1", ["acit", "outOfWorld", 100, "Sen düş"]], "defterGoster": ["arena", "arena_no", "arena_oldu"]}

Son vuruşu yaptın, aynı anda boss da seni yere serdi. Kazandın mı, kaybettin mi?

Oyun bu iki haberi peş peşe yollar ve hangisinin önce geleceğini sen seçemezsin. Her haber kendi başına karar verirse sonuç bazen ödül, bazen kapanış olur. Kural şu:

- **Olaylar karar vermez, not bırakır.** Boss ölünce deftere "bu oturumun boss'u öldü" yazılır. Oyuncu düşünce üyeliği silinir. O kadar.
- **Kararı döngü verir**, tek yerde ve hep aynı sırayla.

Döngü yarım saniyede bir üç soru sorar. İlk evet kazanır. Bizim kuralımız: boss öldüyse ödül vardır, son vuran yere düşmüş olsa bile.

İçeride kimin olduğunu yeni gelen `arena/uye` modülü bilir. **Herkese ayrı makine** dersindeki gibi oyuncunun kendi defterine **oturum numarasını** yazar. Numara bu oyununkiyle aynıysa içeridedir; eski oyundan kalan satır kendiliğinden geçersizdir. `U.liste(c)` şu an içeride olanların dizisini verir.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false},"arena/ayar":{"benzersiz":false},"arena/uye":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\"),\n    U = require(\"arena/uye\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nH.giris.bekliyor = function (c)\n{\n    var no = defter(c).add(\"arena_no\", 1);\n\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n};\n\nH.giris.savas = function (c)\n{\n    U.duyur(c, \"§c§lSAVAŞ\");\n};\n\nH.giris.odul = function (c)\n{\n    U.duyur(c, \"§6§lKAZANDINIZ\");\n};\n\nH.giris.kapali = function (c)\n{\n    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n};\n\nfunction don(c, no)\n{\n    if (U.no(c) !== no || H.hal(c) === \"kapali\") return;\n\n    karar(c);\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\nfunction karar(c)\n{\n    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n    U.yaz(c, \"§e\" + H.hal(c) + \": §f\" + H.kalan(c) + \" §esaniye\");\n}\n\n// ---- Buradan aşağısı hazır: olaylar karar vermez, yalnız not bırakır ----\n\nfunction bossOldu(c)\n{\n    return defter(c).getNumber(\"arena_oldu\") === U.no(c);\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    var p = c.getSubject();\n\n    if (H.hal(c) === \"savas\" || H.hal(c) === \"odul\") return p.sendActionBar(\"§cSavaş sürüyor, sıradakini bekle\");\n\n    H.olay(c, \"girildi\");\n    U.ekle(c, p);\n}\n\n// Boss yerine düğme\nfunction dugme(c)\n{\n    if (H.hal(c) === \"savas\") defter(c).setNumber(\"arena_oldu\", U.no(c));\n}\n\n// Oyuncu ölünce (player_death)\nfunction dustu(c)\n{\n    U.cikar(c.getSubject());\n}\n","arena/hal":"var AYAR = require(\"arena/ayar\");\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (AYAR.sure[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n","arena/ayar":"// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.\nmodule.exports =\n{\n    kapi: {x: 0.5, y: 64, z: 2.5},\n    merkez: {x: 0.5, y: 64, z: 15.5},\n    yaricap: 9,\n\n    // saniye\n    sure: {bekliyor: 5, savas: 20, odul: 5}\n};\n","arena/uye":"// Kim bu oturumda? Oyuncunun defterindeki \"arena\" satırı, oturum numarasıyla aynıysa içeridedir.\nvar AYAR = require(\"arena/ayar\");\n\nfunction no(c)\n{\n    return c.getServer().getStates().getNumber(\"arena_no\");\n}\n\nfunction ekle(c, p)\n{\n    p.getStates().setNumber(\"arena\", no(c));\n    p.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z - 6);\n}\n\nfunction cikar(p)\n{\n    p.getStates().reset(\"arena\");\n}\n\nfunction kapiya(p)\n{\n    p.setPosition(AYAR.kapi.x, AYAR.kapi.y, AYAR.kapi.z);\n}\n\nfunction icinde(c, p)\n{\n    return no(c) > 0 && p.getStates().getNumber(\"arena\") === no(c);\n}\n\nfunction liste(c)\n{\n    var l = c.getServer().getAllPlayers(),\n        iceride = [],\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (icinde(c, l.get(i))) iceride.push(l.get(i));\n    }\n\n    return iceride;\n}\n\nfunction uzak(v, n)\n{\n    var k = v.getPosition();\n\n    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));\n}\n\n// Büyük yazı\nfunction duyur(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendTitle(metin); });\n}\n\n// Can çubuğunun üstündeki yazı\nfunction yaz(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendActionBar(metin); });\n}\n\nmodule.exports = {no: no, ekle: ekle, cikar: cikar, kapiya: kapiya, icinde: icinde, liste: liste, uzak: uzak, duyur: duyur, yaz: yaz};\n"},"settings":{"player_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}]},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]},{"id":"trigger","x":0,"y":64,"z":15,"ad":"Boss yerine düğme","sagYazi":"Boss öldü say","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dugme"}]}]}
```

```gorev
`karar` fonksiyonunun başına üç soruyu yaz: boss öldü mü, içerisi boş mu, süre doldu mu? Bir olay kabul edildiyse fonksiyon orada bitsin.

- `bossOldu(c)` doğruysa olay `"bossOldu"`
- `U.liste(c)` boşsa olay `"bosaldi"`
- `H.kalan(c)` 0 ya da altındaysa olay `"sureDoldu"`

`H.olay(c, ad)` olay kabul edilince `true` döner.
```

```adimlar
1. İlk soru: `if (bossOldu(c) && H.olay(c, "bossOldu")) return;`
2. İkinci soru: liste boşsa (`U.liste(c).length === 0`) olay `"bosaldi"`.
3. Üçüncü soru: `H.kalan(c) <= 0` ise olay `"sureDoldu"`.
4. **Kaydet**. İçeri gir, savaş başlayınca **Boss öldü say** ve **Sen düş** düğmelerine arka arkaya bas. Ödül hali gelmeli.
```

```cozum
k.scripts["arena"] = k.scripts["arena"].replace("    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n", function () { return "    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n"; });
```

```baska
k.scripts["arena"] = k.scripts["arena"].replace("    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n", function () { return "    if (H.hal(c) === \"savas\" && bossOldu(c))\n    {\n        H.olay(c, \"bossOldu\");\n        return;\n    }\n\n    if (H.hal(c) !== \"odul\" && !U.liste(c).length)\n    {\n        H.olay(c, \"bosaldi\");\n        return;\n    }\n\n    if (H.kalan(c) <= 0) return H.olay(c, \"sureDoldu\");\n\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n", function () { return "    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n", function () { return "    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Üç soru, doğru sırayla: boss öldü mü, içerisi boş mu, süre doldu mu?\n\n", function () { return "    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n\n"; });
```

```ipucu
`H.olay` tabloya bakar ve o halde karşılığı yoksa `false` döner. `&&` ile bağlayınca kabul edilmeyen olay sıradaki soruyu engellemez.
```

```ipucu
Üç satır da aynı kalıptadır: `if (SORU && H.olay(c, "OLAY")) return;`
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function basla(d) { d.blokaTikla("sag", 0); d.kapi("Ece", 0); d.bekle(112); d.olsun(hal(d) === "savas", "Geri sayım bitti ama savaş başlamadı, hal " + hal(d) + ". Üçüncü soru süreyi sorar: H.kalan(c) <= 0."); }
function dussun(d, v) { d.saldir(v, 100, null, "outOfWorld"); }
dene("Boss ölünce ödül, sonra kapanış", function (d) { basla(d); d.blokaTikla("sag", 1); d.bekle(12); d.olsun(hal(d) === "odul", "Boss öldü ama hal " + hal(d) + "."); d.bekle(112); d.olsun(hal(d) === "kapali", "Ödül süresi doldu ama arena kapanmadı, hal " + hal(d) + "."); });
dene("İkisi aynı anda düşünce ödül kazanıyor", function (d) { basla(d); dussun(d, d.oyuncu); dussun(d, d.kisi("Ece")); d.blokaTikla("sag", 1); d.bekle(12); d.olsun(hal(d) === "odul", "Boss ile son oyuncu aynı anda düştü, hal " + hal(d) + " oldu. Önce boss sorulmalı: ödül hakkı yanmasın."); });
dene("Herkes düşünce arena kapanıyor", function (d) { basla(d); dussun(d, d.kisi("Ece")); d.bekle(12); d.olsun(hal(d) === "savas", "Yalnız Ece düştü ama hal " + hal(d) + " oldu. İçeride biri kaldıkça savaş sürmeli."); dussun(d, d.oyuncu); d.bekle(12); d.olsun(hal(d) === "kapali", "İçeride kimse kalmadı ama hal hâlâ " + hal(d) + ". Boş arena süre bitene kadar kapalı tutulmamalı."); });
dene("Son saniyede ölen boss da sayılıyor", function (d) { basla(d); d.blokaTikla("sag", 1); d.ortam.defter.setNumber("arena_bitis", d.ortam.simdi() - 1); d.bekle(12); d.olsun(hal(d) === "odul", "Boss tam süre biterken öldü, hal " + hal(d) + " oldu. Boss sorusu süre sorusundan önce gelmeli."); });
```

## Başarısızlık listesi
bolumler: scripts, settings
ac: scripts/arena
bravo: Arena ne zaman terk edilirse edilsin bir sonraki oyuncuya temiz kalıyor.
ortam: {"dunya": "arena", "taze": true, "gercekHasar": true, "elde": "iron_sword", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5}], "kontrol": ["blok:0", ["kapi", "Ece", 0, "Ece de girsin"], ["cik", "Ece", "Ece çıksın"], ["gir", "Ece", "Ece dönsün"], ["kapat", 5, "Sunucuyu kapat aç"], "blok:1"], "defterGoster": ["arena", "arena_no", "arena_oldu"]}

İyi giden oyunu herkes tasarlar. İyi tasarımcı bir liste daha yapar: **ne ters gidebilir ve o zaman arena ne yapar?**

| Ne olur? | Arena ne yapar? |
|---|---|
| Boss ile son oyuncu aynı anda düşer | Ödül verir (az önce yazdın) |
| Kimse kazanamaz | Süre dolunca kapanır |
| Oyuncu oyundan çıkar | Düşmüş sayılır; dönünce dışarıdadır |
| Sunucu savaşın ortasında kapanır | Açılışta **kapalı** başlar |

Üçüncü satır niye böyle? Çıkınca üyelik kalsaydı, yumruk gelirken çıkıp iki saniye sonra dönen oyuncu hiç yara almazdı.

Dördüncü satır en sinsisi. Hal defterde yazılıdır, sunucu kapanınca **kalır**. Döngü ise kuyruktadır, sunucu kapanınca **gider**. Defterde "savas" yazar ama arenayı yürüten kimse yoktur. Kapı taşı sonsuza kadar "Savaş sürüyor" der. **Zaman aşımı** dersindeki kilitli kapının aynısı.

Dene: önce kod yazmadan içeri gir, savaş başlayınca **Sunucuyu kapat aç** de ve kapı taşına yeniden tıkla.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false},"arena/ayar":{"benzersiz":false},"arena/uye":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\"),\n    U = require(\"arena/uye\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nH.giris.bekliyor = function (c)\n{\n    var no = defter(c).add(\"arena_no\", 1);\n\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n};\n\nH.giris.savas = function (c)\n{\n    U.duyur(c, \"§c§lSAVAŞ\");\n};\n\nH.giris.odul = function (c)\n{\n    U.duyur(c, \"§6§lKAZANDINIZ\");\n};\n\nH.giris.kapali = function (c)\n{\n    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n};\n\nfunction don(c, no)\n{\n    if (U.no(c) !== no || H.hal(c) === \"kapali\") return;\n\n    karar(c);\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\nfunction karar(c)\n{\n    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n    U.yaz(c, \"§e\" + H.hal(c) + \": §f\" + H.kalan(c) + \" §esaniye\");\n}\n\n// ---- Buradan aşağısı hazır: olaylar karar vermez, yalnız not bırakır ----\n\nfunction bossOldu(c)\n{\n    return defter(c).getNumber(\"arena_oldu\") === U.no(c);\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    var p = c.getSubject();\n\n    if (H.hal(c) === \"savas\" || H.hal(c) === \"odul\") return p.sendActionBar(\"§cSavaş sürüyor, sıradakini bekle\");\n\n    H.olay(c, \"girildi\");\n    U.ekle(c, p);\n}\n\n// Boss yerine düğme\nfunction dugme(c)\n{\n    if (H.hal(c) === \"savas\") defter(c).setNumber(\"arena_oldu\", U.no(c));\n}\n\n// Oyuncu ölünce (player_death)\nfunction dustu(c)\n{\n    U.cikar(c.getSubject());\n}\n\n// Oyuncu çıkınca (player_logout)\nfunction cikti(c)\n{\n    // Oturumdan düşür\n\n}\n\n// Sunucu açılınca (server_load)\nfunction acildi(c)\n{\n    // Arena kapalıdan başlasın\n\n}\n","arena/hal":"var AYAR = require(\"arena/ayar\");\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (AYAR.sure[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n","arena/ayar":"// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.\nmodule.exports =\n{\n    kapi: {x: 0.5, y: 64, z: 2.5},\n    merkez: {x: 0.5, y: 64, z: 15.5},\n    yaricap: 9,\n\n    // saniye\n    sure: {bekliyor: 5, savas: 20, odul: 5}\n};\n","arena/uye":"// Kim bu oturumda? Oyuncunun defterindeki \"arena\" satırı, oturum numarasıyla aynıysa içeridedir.\nvar AYAR = require(\"arena/ayar\");\n\nfunction no(c)\n{\n    return c.getServer().getStates().getNumber(\"arena_no\");\n}\n\nfunction ekle(c, p)\n{\n    p.getStates().setNumber(\"arena\", no(c));\n    p.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z - 6);\n}\n\nfunction cikar(p)\n{\n    p.getStates().reset(\"arena\");\n}\n\nfunction kapiya(p)\n{\n    p.setPosition(AYAR.kapi.x, AYAR.kapi.y, AYAR.kapi.z);\n}\n\nfunction icinde(c, p)\n{\n    return no(c) > 0 && p.getStates().getNumber(\"arena\") === no(c);\n}\n\nfunction liste(c)\n{\n    var l = c.getServer().getAllPlayers(),\n        iceride = [],\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (icinde(c, l.get(i))) iceride.push(l.get(i));\n    }\n\n    return iceride;\n}\n\nfunction uzak(v, n)\n{\n    var k = v.getPosition();\n\n    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));\n}\n\n// Büyük yazı\nfunction duyur(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendTitle(metin); });\n}\n\n// Can çubuğunun üstündeki yazı\nfunction yaz(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendActionBar(metin); });\n}\n\nmodule.exports = {no: no, ekle: ekle, cikar: cikar, kapiya: kapiya, icinde: icinde, liste: liste, uzak: uzak, duyur: duyur, yaz: yaz};\n"},"settings":{"player_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}],"player_logout":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"cikti"}]},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]},{"id":"trigger","x":0,"y":64,"z":15,"ad":"Boss yerine düğme","sagYazi":"Boss öldü say","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dugme"}]}]}
```

```gorev
`cikti` çıkan oyuncuyu oturumdan düşürsün. `acildi` hali `kapali` yapsın. `acildi` fonksiyonunu sunucu açılışına bağla. Düşüren fonksiyon `U.cikar`, halin satırı sunucunun defterindeki `arena`. Açılış olayının adı **Sunucu ayarları** içinde **Sunucu: yüklendi**.
```

```adimlar
1. `arena` scriptinin en altında `cikti` içine: `U.cikar(c.getSubject());`
2. `acildi` içine: `defter(c).setString("arena", "kapali");`
3. **Kaydet**. Soldan **Sunucu ayarları** bölümünü aç, listeden **Sunucu: yüklendi** olayını seç.
4. **+ Ekle**, tür **Script**, script adı `arena`, fonksiyon `acildi`. `cikti` zaten **Oyuncu: çıkış yaptı** olayına bağlı.
5. Paneli kapat, savaşın ortasında **Sunucuyu kapat aç** de. Kapı taşı yeni oyunu açmalı.
```

```cozum
k.scripts["arena"] = k.scripts["arena"].replace("    // Oturumdan düşür\n\n", function () { return "    U.cikar(c.getSubject());\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // Arena kapalıdan başlasın\n\n", function () { return "    defter(c).setString(\"arena\", \"kapali\");\n"; });
k.settings.server_load = [{ tur: "script", siklik: 1, ad: "arena", fonksiyon: "acildi" }];
```

```baska
k.scripts["arena"] = k.scripts["arena"].replace("    // Oturumdan düşür\n\n", function () { return "    dustu(c);\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // Arena kapalıdan başlasın\n\n", function () { return "    c.getServer().getStates().reset(\"arena\");\n"; });
k.settings.server_load = [{ tur: "script", siklik: 1, ad: "arena", fonksiyon: "acildi" }];
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Oturumdan düşür\n\n", function () { return "    U.cikar(c.getSubject());\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // Arena kapalıdan başlasın\n\n", function () { return "    defter(c).setString(\"arena\", \"kapali\");\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Arena kapalıdan başlasın\n\n", function () { return "    defter(c).setString(\"arena\", \"kapali\");\n"; });
k.settings.server_load = [{ tur: "script", siklik: 1, ad: "arena", fonksiyon: "acildi" }];
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // Oturumdan düşür\n\n", function () { return "    defter(c).setString(\"arena\", \"kapali\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // Arena kapalıdan başlasın\n\n", function () { return "    defter(c).setString(\"arena\", \"kapali\");\n"; });
k.settings.server_load = [{ tur: "script", siklik: 1, ad: "arena", fonksiyon: "acildi" }];
```

```ipucu
Fonksiyonu yazmak yetmez, onu biri çağırmalı. Sunucu açılınca hiçbir oyuncu tıklamaz; o anda çalışan tek şey **Sunucu ayarları** içindeki tetikleyicidir.
```

```ipucu
`cikti` arenanın halini değiştirmemeli. İçeride başkaları savaşıyor olabilir; boşsa döngü zaten yarım saniye içinde kapatır.
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function basla(d) { d.blokaTikla("sag", 0); d.kapi("Ece", 0); d.bekle(112); }
dene("Çıkıp dönen oyuncu dışarıda", function (d) { basla(d); d.cikis("Ece"); d.bekle(4); d.olsun(hal(d) === "savas", "Ece çıkınca savaş senin için de bitti, hal " + hal(d) + ". Çıkış yalnız çıkanı düşürmeli."); d.giris("Ece"); d.bekle(4); var a = d.kisi("Ece")._.defter.getNumber("arena"); d.olsun(a !== d.durum("arena_no"), "Ece çıktı, döndü ve hâlâ oturumda sayılıyor. cikti fonksiyonu üyeliğini silmeli."); });
dene("Kapanan sunucu arenayı kilitlemiyor", function (d) { basla(d); d.yenidenBaslat(5); d.bekle(30); d.olsun(hal(d) === "kapali", "Sunucu açıldıktan sonra defterde hal hâlâ \"" + hal(d) + "\". Döngü yok, bu hali değiştirecek kimse de yok. acildi, Sunucu: yüklendi olayına bağlı mı?"); d.blokaTikla("sag", 0); d.olsun(hal(d) === "bekliyor", "Sunucu açıldı ama kapı taşı yeni oyunu başlatmadı, hal " + hal(d) + "."); d.bekle(112); d.olsun(hal(d) === "savas", "Yeniden açılan arenada geri sayım işlemedi, hal " + hal(d) + "."); });
dene("Son oyuncu çıkınca kapanıyor", function (d) { d.kapi("Ece", 0); d.bekle(112); d.cikis("Ece"); d.bekle(12); d.olsun(hal(d) === "kapali", "İçerideki tek oyuncu çıktı ama hal " + hal(d) + "."); });
dene("Sonradan giren savaşı bozmuyor", function (d) { basla(d); d.cikis("Ece"); d.bekle(4); d.giris("Ece"); d.bekle(12); d.olsun(hal(d) === "savas", "Sen savaşırken Ece sunucuya girdi ve savaşın kapandı, hal " + hal(d) + ". acildi yanlış olaya bağlı: yeri Oyuncu: giriş yaptı değil, Sunucu: yüklendi."); });
```

## Görev: iskeleti kur
bolumler: scripts, npcs
ac: scripts/arena
bravo: Kapı, geri sayım, savaş, ödül, kapanış. Boss'un yerine bir heykel duruyor ama evin çatısı kapandı.
ortam: {"dunya": "arena", "taze": true, "gercekHasar": true, "hasarSayisi": true, "elde": "iron_sword", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "elde": "stone_sword", "savasci": {"npc": "gardiyan", "ara": 16}}], "kontrol": ["blok:0", ["kapi", "Ece", 0, "Ece de girsin"], ["dovus", "gardiyan", "Bossa vur"], ["kapat", 5, "Sunucuyu kapat aç"]]}

Düğme gitti, yerine gerçek bir NPC geldi. Vurmuyor, yürümüyor; canı bitince ölüyor. Bu bile koca bir sorunu çözer: artık bir boss'un **doğması**, **ölmesi** ve **arkada kalmaması** gerekiyor.

Beş parçanın görev dağılımı:

| Modül | Bildiği | Dışarı açtığı |
|---|---|---|
| `ayar` | sayılar, adlar | tablo |
| `hal` | hangi haldeyiz | `hal`, `kalan`, `olay`, `giris` |
| `uye` | kim içeride | `no`, `ekle`, `cikar`, `kapiya`, `liste`, `duyur`, `yaz` |
| `boss` | boss'un kendisi | `dogur`, `temizle`, `bul`, `benim`, `satir` |

Beşincisi ana scripttir: `arena`. Tetikleyicilerin çağırdığı fonksiyonlar onda durur. Orkestra şefi gibidir: hiçbir çalgıyı çalmaz, kime ne zaman gireceğini gösterir. Sana kalan dört işaret, `H.giris` kutusunun dört gözü.

Tuzak: `B.temizle(c)` satırını yalnız kapanışa koymak. NPC dünyayla birlikte **kaydedilir**. Sunucu savaşta kapanırsa boss yerinde kalır, açılışta yenisi de doğar ve iki tane olur. Bu yüzden arena açılırken de temizlenir.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false},"arena/ayar":{"benzersiz":false},"arena/uye":{"benzersiz":false},"arena/boss":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\"),\n    U = require(\"arena/uye\"),\n    B = require(\"arena/boss\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nH.giris.bekliyor = function (c)\n{\n    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n};\n\nH.giris.savas = function (c)\n{\n    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n};\n\nH.giris.odul = function (c)\n{\n    // 3. KAZANDINIZ yazısı çıksın\n\n};\n\nH.giris.kapali = function (c)\n{\n    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n};\n\n// ---- Buradan aşağısı hazır ----\n\nfunction don(c, no)\n{\n    if (U.no(c) !== no || H.hal(c) === \"kapali\") return;\n\n    karar(c);\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\nfunction karar(c)\n{\n    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n    goster(c, H.hal(c), B.bul(c));\n}\n\nfunction goster(c, h, boss)\n{\n    if (h === \"bekliyor\") U.yaz(c, \"§eSavaşa §f\" + H.kalan(c) + \" §esaniye\");\n    if (h === \"savas\" && boss) U.yaz(c, boss.getName() + \" §f\" + Math.ceil(boss.getHp()) + \" §7can\");\n    if (h === \"odul\") U.yaz(c, \"§6Arena §f\" + H.kalan(c) + \" §6saniye sonra kapanıyor\");\n}\n\nfunction bossOldu(c)\n{\n    return defter(c).getNumber(\"arena_oldu\") === U.no(c);\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    var p = c.getSubject();\n\n    if (H.hal(c) === \"savas\" || H.hal(c) === \"odul\") return p.sendActionBar(\"§cSavaş sürüyor, sıradakini bekle\");\n\n    H.olay(c, \"girildi\");\n    U.ekle(c, p);\n}\n\n// Bir varlık ölünce (entity_death)\nfunction oldu(c)\n{\n    if (B.benim(c, c.getSubject())) defter(c).setNumber(\"arena_oldu\", U.no(c));\n}\n\n// Oyuncu ölünce ya da çıkınca (player_death, player_logout)\nfunction dustu(c)\n{\n    U.cikar(c.getSubject());\n}\n\n// Sunucu açılınca (server_load)\nfunction acildi(c)\n{\n    defter(c).setString(\"arena\", \"kapali\");\n}\n","arena/hal":"var AYAR = require(\"arena/ayar\");\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (AYAR.sure[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n","arena/ayar":"// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.\nmodule.exports =\n{\n    kapi: {x: 0.5, y: 64, z: 2.5},\n    merkez: {x: 0.5, y: 64, z: 15.5},\n    yaricap: 9,\n\n    // saniye\n    sure: {bekliyor: 5, savas: 120, odul: 6},\n\n    // Sırayla gelirler\n    bosslar:\n    [\n        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n    ]\n};\n","arena/uye":"// Kim bu oturumda? Oyuncunun defterindeki \"arena\" satırı, oturum numarasıyla aynıysa içeridedir.\nvar AYAR = require(\"arena/ayar\");\n\nfunction no(c)\n{\n    return c.getServer().getStates().getNumber(\"arena_no\");\n}\n\nfunction ekle(c, p)\n{\n    p.getStates().setNumber(\"arena\", no(c));\n    p.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z - 6);\n}\n\nfunction cikar(p)\n{\n    p.getStates().reset(\"arena\");\n}\n\nfunction kapiya(p)\n{\n    p.setPosition(AYAR.kapi.x, AYAR.kapi.y, AYAR.kapi.z);\n}\n\nfunction icinde(c, p)\n{\n    return no(c) > 0 && p.getStates().getNumber(\"arena\") === no(c);\n}\n\nfunction liste(c)\n{\n    var l = c.getServer().getAllPlayers(),\n        iceride = [],\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (icinde(c, l.get(i))) iceride.push(l.get(i));\n    }\n\n    return iceride;\n}\n\nfunction uzak(v, n)\n{\n    var k = v.getPosition();\n\n    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));\n}\n\n// Büyük yazı\nfunction duyur(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendTitle(metin); });\n}\n\n// Can çubuğunun üstündeki yazı\nfunction yaz(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendActionBar(metin); });\n}\n\nmodule.exports = {no: no, ekle: ekle, cikar: cikar, kapiya: kapiya, icinde: icinde, liste: liste, uzak: uzak, duyur: duyur, yaz: yaz};\n","arena/boss":"// Şimdilik yerinde duran bir boss. Aşamalar ve saldırılar sonraki derste.\nvar AYAR = require(\"arena/ayar\"),\n    U = require(\"arena/uye\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\n// Bu oturumun boss'u: tablodaki sıradaki satır\nfunction satir(c)\n{\n    return AYAR.bosslar[(U.no(c) - 1) % AYAR.bosslar.length];\n}\n\nfunction bul(c)\n{\n    var kimlik = defter(c).getString(\"arena_boss\");\n\n    return kimlik ? c.getServer().getEntity(kimlik) : null;\n}\n\nfunction benim(c, v)\n{\n    return v.getUniqueId() === defter(c).getString(\"arena_boss\");\n}\n\nfunction dogur(c)\n{\n    var s = satir(c),\n        boss = c.getWorld().spawnNpc(s.npc, AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z);\n\n    if (!boss)\n    {\n        mappet.getLogger().error(\"Arena: \" + s.npc + \" adında bir NPC yok\");\n        return;\n    }\n\n    boss.setName(\"§c\" + s.ad);\n    boss.setMaxHp(s.can);\n    boss.setHp(s.can);\n    defter(c).setString(\"arena_boss\", boss.getUniqueId());\n}\n\n// Arenada kalan bütün bossları siler, eski oturumdan kalanı da\nfunction temizle(c)\n{\n    var l = c.getWorld().getEntities(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z, 40),\n        bizim = AYAR.bosslar.map(function (s) { return s.npc; }),\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (l.get(i).isNPC() && bizim.indexOf(l.get(i).getNpcId()) >= 0) l.get(i).remove();\n    }\n\n    defter(c).reset(\"arena_boss\");\n}\n\nmodule.exports = {satir: satir, bul: bul, benim: benim, dogur: dogur, temizle: temizle};\n"},"settings":{"entity_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"oldu"}],"player_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}],"player_logout":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}],"server_load":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"acildi"}]},"npcs":{"gardiyan":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Scale:1.5f,Skin:\"b.a:fred/skins/muhafiz.png\"}","enCokCan":40,"hiz":0,"hasar":0,"kipirdamaz":true,"bak":true}}}},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]}]}
```

```gorev
Dört hale girişin işlerini yaz:

- **bekliyor**: yeni oturum numarası, eski boss silinsin, `don` 10 tick sonra başlasın
- **savas**: boss doğsun, ekranda SAVAŞ yazsın
- **odul**: ekranda KAZANDINIZ yazsın
- **kapali**: boss silinsin, herkes oturumdan düşsün ve kapıya gitsin

Oturum numarası `arena_no` satırındadır. Hazır fonksiyonlar: `B.dogur(c)`, `B.temizle(c)`, `U.duyur(c, yazi)`, `U.liste(c)`, `U.cikar(p)`, `U.kapiya(p)`.
```

```adimlar
1. bekliyor: `var no = defter(c).add("arena_no", 1);`, sonra `B.temizle(c);`, sonra `c.scheduleScript(10, function (c2) { don(c2, no); });`
2. savas: `B.dogur(c);` ve `U.duyur(c, "§c§lSAVAŞ");`
3. odul: `U.duyur(c, "§6§lKAZANDINIZ");`
4. kapali: `B.temizle(c);`, sonra `U.liste(c).forEach(function (p) { U.cikar(p); U.kapiya(p); });`
5. **Kaydet**. İçeri gir, Ece'yi de al, **Bossa vur** düğmesiyle dövüş. Uzaktaysan önce yanına koşarsın.
```

```cozum
k.scripts["arena"] = k.scripts["arena"].replace("    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n", function () { return "    var no = defter(c).add(\"arena_no\", 1);\n\n    B.temizle(c);\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n", function () { return "    B.dogur(c);\n    U.duyur(c, \"§c§lSAVAŞ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 3. KAZANDINIZ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§6§lKAZANDINIZ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n", function () { return "    B.temizle(c);\n    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n"; });
```

```baska
k.scripts["arena"] = k.scripts["arena"].replace("    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n", function () { return "    B.temizle(c);\n    defter(c).add(\"arena_no\", 1);\n\n    var no = U.no(c);\n\n    c.scheduleScript(5, function (c2) { don(c2, no); });\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§4Savaş başladı!\");\n    B.dogur(c);\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 3. KAZANDINIZ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§eKazandınız!\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n", function () { return "    var l = U.liste(c), i;\n\n    for (i = 0; i < l.length; i++)\n    {\n        U.kapiya(l[i]);\n        U.cikar(l[i]);\n    }\n\n    B.temizle(c);\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n", function () { return "    var no = defter(c).add(\"arena_no\", 1);\n\n    B.temizle(c);\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n", function () { return "    B.dogur(c);\n    U.duyur(c, \"§c§lSAVAŞ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 3. KAZANDINIZ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§6§lKAZANDINIZ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n", function () { return "    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n", function () { return "    B.temizle(c);\n    don(c, U.no(c));\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n", function () { return "    B.dogur(c);\n    U.duyur(c, \"§c§lSAVAŞ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 3. KAZANDINIZ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§6§lKAZANDINIZ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n", function () { return "    B.temizle(c);\n    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n"; });
```

```yanlis
k.scripts["arena"] = k.scripts["arena"].replace("    // 1. Yeni oturum numarası, eski boss silinsin, don 10 tick sonra başlasın\n\n", function () { return "    var no = defter(c).add(\"arena_no\", 1);\n\n    B.temizle(c);\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 2. Boss doğsun, SAVAŞ yazısı çıksın\n\n", function () { return "    B.dogur(c);\n    U.duyur(c, \"§c§lSAVAŞ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 3. KAZANDINIZ yazısı çıksın\n\n", function () { return "    U.duyur(c, \"§6§lKAZANDINIZ\");\n"; });
k.scripts["arena"] = k.scripts["arena"].replace("    // 4. Boss silinsin, herkes oturumdan düşsün ve kapıya gitsin\n\n", function () { return "    B.temizle(c);\n    U.liste(c).forEach(function (p) { U.kapiya(p); });\n    defter(c).reset(\"arena_no\");\n"; });
```

```ipucu
`add` hem artırır hem yeni sayıyı döndürür. `don` bu sayıyı saklar; numara değişince eski döngü kendi kendine susar.
```

```ipucu
`don` neden hemen değil de 10 tick sonra? Kapı taşı önce hali değiştirir, sonra oyuncuyu üye yapar. Hemen baksaydı içeride kimseyi göremez ve arenayı açıldığı anda kapatırdı.
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function basla(d) { d.blokaTikla("sag", 0); d.kapi("Ece", 0); d.bekle(116); var h = hal(d); d.olsun(h === "savas", "Kapı taşına tıklandı ve geri sayım süresi geçti, hal savas olmalıydı, " + h + " oldu. " + ({ bekliyor: "Geri sayımı bitiren yok: bekliyor girişinde don başlamalı.", kapali: "Arena açılır açılmaz kapandı: don, oyuncu üye yapılmadan önce bakıyor. 10 tick sonra başlat.", odul: "Savaş başlar başlamaz bitti: eski oyunun \"boss öldü\" notu hâlâ geçerli. Her oyun yeni bir numara almalı." }[h] || "")); }
function boss(d) { return d.npc("gardiyan"); }
dene("Kapıdan ödüle kadar", function (d) { basla(d); d.olsun(d.npcler("gardiyan").length === 1, "Savaş başladı, arenada " + d.npcler("gardiyan").length + " boss var. 1 olmalı."); d.olsun(d.oyuncu._.z > 6, "Oyuncu içeride değil."); d.saldir(boss(d), 100, d.oyuncu, "player"); d.bekle(12); d.olsun(hal(d) === "odul", "Boss öldü ama hal " + hal(d) + "."); d.olsun(d.olay("baslik").length >= 4, "SAVAŞ ve KAZANDINIZ yazıları içerideki iki oyuncuya da çıkmalıydı."); d.bekle(130); d.olsun(hal(d) === "kapali", "Ödül süresi geçti ama hal " + hal(d) + "."); d.olsun(d.oyuncu._.z < 5 && d.kisi("Ece")._.z < 5, "Arena kapandı ama oyuncular içeride kaldı. Herkes U.kapiya ile dışarı çıkmalı."); }, { oyuncular: ["Ece"] });
dene("Terk edilen boss silinmiş", function (d) { basla(d); d.saldir(d.oyuncu, 100, null, "outOfWorld"); d.cikis("Ece"); d.bekle(12); d.olsun(hal(d) === "kapali", "İçeride kimse kalmadı ama hal " + hal(d) + "."); d.olsun(!boss(d), "Arena kapandı ama boss içeride duruyor. kapali girişinde B.temizle(c) olmalı."); }, { oyuncular: ["Ece"] });
dene("İkinci oyun bağımsız", function (d) { basla(d); d.olsun(boss(d), "Savaş başladı ama arenada boss yok. savas girişinde B.dogur(c) olmalı."); d.saldir(boss(d), 100, d.oyuncu, "player"); d.bekle(145); var no = d.durum("arena_no"); basla(d); d.olsun(d.durum("arena_no") > no, "İkinci oyunun numarası ilkiyle aynı (" + no + "). Her oyun yeni bir numara almalı; yoksa ilk oyunun \"boss öldü\" notu ikincide de geçerli olur."); d.bekle(40); d.olsun(hal(d) === "savas" && d.npcler("gardiyan").length === 1, "İkinci savaş 2 saniye sürmeden " + hal(d) + " oldu ya da boss sayısı 1 değil."); }, { oyuncular: ["Ece"] });
dene("Kapanıp açılan sunucuda tek boss", function (d) { basla(d); d.yenidenBaslat(5); basla(d); d.olsun(d.npcler("gardiyan").length === 1, "Sunucu savaşta kapandı; yeni savaşta " + d.npcler("gardiyan").length + " boss var. Eskisi bekliyor girişinde silinmeli."); }, { oyuncular: ["Ece"] });
```

## Zor hali: ikinci boss, tek satır
bolumler: scripts, npcs, logs
ac: scripts/arena/ayar
bravo: Yeni boss geldi ve kodun tek satırı bile değişmedi. Tablonun bütün amacı buydu.
ortam: {"dunya": "arena", "taze": true, "gercekHasar": true, "hasarSayisi": true, "elde": "diamond_sword", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "elde": "stone_sword", "savasci": {"npc": ["gardiyan", "buzcu"], "ara": 16}}], "kontrol": ["blok:0", ["kapi", "Ece", 0, "Ece de girsin"], ["dovus", ["gardiyan", "buzcu"], "Bossa vur"]]}

Panelde ikinci bir NPC hazır bekliyor: `buzcu`. Arena onu tanımıyor.

`arena/boss` içindeki `satir` fonksiyonuna bak: `AYAR.bosslar[(U.no(c) - 1) % AYAR.bosslar.length]`. Yani 1. oyunda ilk satır, 2. oyunda ikinci satır, 3. oyunda yine ilk satır. Tabloda kaç satır varsa o kadar boss sırayla gelir.

Tasarımının iyi olduğunu böyle anlarsın: yeni bir şey eklerken **yalnız tabloya** dokunuyorsan parçaları doğru yerden bölmüşsün. Üç dosyayı birden açman gerekiyorsa bir bilgi yanlış yerde duruyordur.

```kurulum
{"araclar":["ayar"],"betik":{"arena/hal":{"benzersiz":false},"arena/ayar":{"benzersiz":false},"arena/uye":{"benzersiz":false},"arena/boss":{"benzersiz":false}},"scripts":{"arena":"var H = require(\"arena/hal\"),\n    U = require(\"arena/uye\"),\n    B = require(\"arena/boss\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nH.giris.bekliyor = function (c)\n{\n    var no = defter(c).add(\"arena_no\", 1);\n\n    B.temizle(c);\n    c.scheduleScript(10, function (c2) { don(c2, no); });\n};\n\nH.giris.savas = function (c)\n{\n    B.dogur(c);\n    U.duyur(c, \"§c§lSAVAŞ\");\n};\n\nH.giris.odul = function (c)\n{\n    U.duyur(c, \"§6§lKAZANDINIZ\");\n};\n\nH.giris.kapali = function (c)\n{\n    B.temizle(c);\n    U.liste(c).forEach(function (p)\n    {\n        U.cikar(p);\n        U.kapiya(p);\n    });\n};\n\n// ---- Buradan aşağısı hazır ----\n\nfunction don(c, no)\n{\n    if (U.no(c) !== no || H.hal(c) === \"kapali\") return;\n\n    karar(c);\n    c.scheduleScript(9, function (c2) { don(c2, no); });\n}\n\nfunction karar(c)\n{\n    if (bossOldu(c) && H.olay(c, \"bossOldu\")) return;\n    if (U.liste(c).length === 0 && H.olay(c, \"bosaldi\")) return;\n    if (H.kalan(c) <= 0 && H.olay(c, \"sureDoldu\")) return;\n\n    goster(c, H.hal(c), B.bul(c));\n}\n\nfunction goster(c, h, boss)\n{\n    if (h === \"bekliyor\") U.yaz(c, \"§eSavaşa §f\" + H.kalan(c) + \" §esaniye\");\n    if (h === \"savas\" && boss) U.yaz(c, boss.getName() + \" §f\" + Math.ceil(boss.getHp()) + \" §7can\");\n    if (h === \"odul\") U.yaz(c, \"§6Arena §f\" + H.kalan(c) + \" §6saniye sonra kapanıyor\");\n}\n\nfunction bossOldu(c)\n{\n    return defter(c).getNumber(\"arena_oldu\") === U.no(c);\n}\n\n// Kapı taşı\nfunction gir(c)\n{\n    var p = c.getSubject();\n\n    if (H.hal(c) === \"savas\" || H.hal(c) === \"odul\") return p.sendActionBar(\"§cSavaş sürüyor, sıradakini bekle\");\n\n    H.olay(c, \"girildi\");\n    U.ekle(c, p);\n}\n\n// Bir varlık ölünce (entity_death)\nfunction oldu(c)\n{\n    if (B.benim(c, c.getSubject())) defter(c).setNumber(\"arena_oldu\", U.no(c));\n}\n\n// Oyuncu ölünce ya da çıkınca (player_death, player_logout)\nfunction dustu(c)\n{\n    U.cikar(c.getSubject());\n}\n\n// Sunucu açılınca (server_load)\nfunction acildi(c)\n{\n    defter(c).setString(\"arena\", \"kapali\");\n}\n","arena/hal":"var AYAR = require(\"arena/ayar\");\n\nvar GECIS =\n{\n    kapali: {girildi: \"bekliyor\"},\n    bekliyor: {sureDoldu: \"savas\", bosaldi: \"kapali\"},\n    savas: {bossOldu: \"odul\", bosaldi: \"kapali\", sureDoldu: \"kapali\"},\n    odul: {sureDoldu: \"kapali\"}\n};\n\n// Hale girince yapılacaklar. Ana script doldurur.\nvar GIRIS = {};\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\nfunction hal(c)\n{\n    var ad = defter(c).getString(\"arena\");\n\n    return GECIS[ad] ? ad : \"kapali\";\n}\n\nfunction kalan(c)\n{\n    return Math.ceil((defter(c).getNumber(\"arena_bitis\") - Date.now()) / 1000);\n}\n\nfunction gec(c, yeni)\n{\n    defter(c).setString(\"arena\", yeni);\n    defter(c).setNumber(\"arena_bitis\", Date.now() + (AYAR.sure[yeni] || 0) * 1000);\n\n    if (GIRIS[yeni]) GIRIS[yeni](c);\n}\n\nfunction olay(c, ad)\n{\n    var yeni = GECIS[hal(c)][ad];\n\n    if (!yeni) return false;\n\n    gec(c, yeni);\n\n    return true;\n}\n\nmodule.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};\n","arena/ayar":"// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.\nmodule.exports =\n{\n    kapi: {x: 0.5, y: 64, z: 2.5},\n    merkez: {x: 0.5, y: 64, z: 15.5},\n    yaricap: 9,\n\n    // saniye\n    sure: {bekliyor: 5, savas: 120, odul: 6},\n\n    // Sırayla gelirler\n    bosslar:\n    [\n        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n    ]\n};\n","arena/uye":"// Kim bu oturumda? Oyuncunun defterindeki \"arena\" satırı, oturum numarasıyla aynıysa içeridedir.\nvar AYAR = require(\"arena/ayar\");\n\nfunction no(c)\n{\n    return c.getServer().getStates().getNumber(\"arena_no\");\n}\n\nfunction ekle(c, p)\n{\n    p.getStates().setNumber(\"arena\", no(c));\n    p.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z - 6);\n}\n\nfunction cikar(p)\n{\n    p.getStates().reset(\"arena\");\n}\n\nfunction kapiya(p)\n{\n    p.setPosition(AYAR.kapi.x, AYAR.kapi.y, AYAR.kapi.z);\n}\n\nfunction icinde(c, p)\n{\n    return no(c) > 0 && p.getStates().getNumber(\"arena\") === no(c);\n}\n\nfunction liste(c)\n{\n    var l = c.getServer().getAllPlayers(),\n        iceride = [],\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (icinde(c, l.get(i))) iceride.push(l.get(i));\n    }\n\n    return iceride;\n}\n\nfunction uzak(v, n)\n{\n    var k = v.getPosition();\n\n    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));\n}\n\n// Büyük yazı\nfunction duyur(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendTitle(metin); });\n}\n\n// Can çubuğunun üstündeki yazı\nfunction yaz(c, metin)\n{\n    liste(c).forEach(function (p) { p.sendActionBar(metin); });\n}\n\nmodule.exports = {no: no, ekle: ekle, cikar: cikar, kapiya: kapiya, icinde: icinde, liste: liste, uzak: uzak, duyur: duyur, yaz: yaz};\n","arena/boss":"// Şimdilik yerinde duran bir boss. Aşamalar ve saldırılar sonraki derste.\nvar AYAR = require(\"arena/ayar\"),\n    U = require(\"arena/uye\");\n\nfunction defter(c)\n{\n    return c.getServer().getStates();\n}\n\n// Bu oturumun boss'u: tablodaki sıradaki satır\nfunction satir(c)\n{\n    return AYAR.bosslar[(U.no(c) - 1) % AYAR.bosslar.length];\n}\n\nfunction bul(c)\n{\n    var kimlik = defter(c).getString(\"arena_boss\");\n\n    return kimlik ? c.getServer().getEntity(kimlik) : null;\n}\n\nfunction benim(c, v)\n{\n    return v.getUniqueId() === defter(c).getString(\"arena_boss\");\n}\n\nfunction dogur(c)\n{\n    var s = satir(c),\n        boss = c.getWorld().spawnNpc(s.npc, AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z);\n\n    if (!boss)\n    {\n        mappet.getLogger().error(\"Arena: \" + s.npc + \" adında bir NPC yok\");\n        return;\n    }\n\n    boss.setName(\"§c\" + s.ad);\n    boss.setMaxHp(s.can);\n    boss.setHp(s.can);\n    defter(c).setString(\"arena_boss\", boss.getUniqueId());\n}\n\n// Arenada kalan bütün bossları siler, eski oturumdan kalanı da\nfunction temizle(c)\n{\n    var l = c.getWorld().getEntities(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z, 40),\n        bizim = AYAR.bosslar.map(function (s) { return s.npc; }),\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (l.get(i).isNPC() && bizim.indexOf(l.get(i).getNpcId()) >= 0) l.get(i).remove();\n    }\n\n    defter(c).reset(\"arena_boss\");\n}\n\nmodule.exports = {satir: satir, bul: bul, benim: benim, dogur: dogur, temizle: temizle};\n"},"settings":{"entity_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"oldu"}],"player_death":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}],"player_logout":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"dustu"}],"server_load":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"acildi"}]},"npcs":{"gardiyan":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Scale:1.5f,Skin:\"b.a:fred/skins/muhafiz.png\"}","enCokCan":40,"hiz":0,"hasar":0,"kipirdamaz":true,"bak":true}}},"buzcu":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Scale:1.6f,Skin:[{Path:\"b.a:fred/skins/tuccar.png\",Color:-8403713}]}","enCokCan":60,"hiz":0,"hasar":0,"kipirdamaz":true,"bak":true}}}},"blocks":[{"id":"trigger","x":2,"y":64,"z":3,"ad":"Kapı taşı","sagYazi":"Kapı taşına tıkla","sag":[{"tur":"script","siklik":1,"ad":"arena","fonksiyon":"gir"}]}]}
```

```gorev
**Buz Devi**'ni ekle: NPC adı `buzcu`, canı 60. Yalnız `arena/ayar` değişsin. 1. oyunda Gardiyan, 2. oyunda Buz Devi, 3. oyunda yine Gardiyan gelsin.
```

```adimlar
1. `bosslar` içindeki satırın sonuna virgül koy.
2. Altına ekle: `{npc: "buzcu", ad: "Buz Devi", can: 60}`
3. **Kaydet**. İki oyun oyna: ikincide mavi boss gelmeli.
```

```cozum
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n", function () { return "        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40},\n        {npc: \"buzcu\", ad: \"Buz Devi\", can: 60}\n"; });
```

```baska
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n", function () { return "        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40},\n        {\n            npc: \"buzcu\",\n            ad: \"Buz Devi\",\n            can: 60\n        },\n"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n", function () { return "        {npc: \"buzcu\", ad: \"Buz Devi\", can: 60}\n"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n", function () { return "        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40},\n        {npc: \"Buz Devi\", ad: \"Buz Devi\", can: 60}\n"; });
```

```yanlis
k.scripts["arena/ayar"] = k.scripts["arena/ayar"].replace("        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40}\n", function () { return "        {npc: \"gardiyan\", ad: \"Gardiyan\", can: 40},\n        {npc: \"buzcu\", ad: \"Buz Devi\", can: 40}\n"; });
```

```ipucu
`npc` alanı paneldeki NPC'nin **adıdır** (`buzcu`), `ad` ise başının üstünde yazandır. Yanlış ad yazarsan `spawnNpc` boş döner ve **Loglar** bölümünde bir satır belirir.
```

```denetim
function hal(d) { return d.durum("arena") || "kapali"; }
function oyna(d) { d.blokaTikla("sag", 0); d.bekle(116); var b = d.npc(); d.olsun(b, (d.durum("arena_no") || 0) + ". oyunda arenada boss yok. npc alanındaki ad paneldeki adla aynı mı? Loglar bölümüne bak."); var s = [b.getNpcId(), b.getMaxHp(), b.getName().replace(/§./g, "")]; d.saldir(b, 200, d.oyuncu, "player"); d.bekle(150); return s; }
dene("Sırayla geliyorlar", function (d) { var l = [oyna(d)[0], oyna(d)[0], oyna(d)[0]]; d.olsun(l.join() === "gardiyan,buzcu,gardiyan", "Beklenen sıra: gardiyan, buzcu, gardiyan. Olan: " + l.join(", ") + "."); }, { oyuncular: [] });
dene("Buz Devi'nin adı ve canı doğru", function (d) { oyna(d); var s = oyna(d); d.olsun(s[2] === "Buz Devi", "İkinci boss'un adı \"" + s[2] + "\", Buz Devi olmalı."); d.olsun(s[1] === 60, "İkinci boss'un canı " + s[1] + ", tabloda 60 olmalı."); }, { oyuncular: [] });
dene("Kodun geri kalanı değişmedi", function (d) { ["arena", "arena/boss", "arena/hal", "arena/uye"].forEach(function (a) { d.olsun(!/buzcu|Buz Devi/.test(d.k.scripts[a]), "\"" + a + "\" içinde Buz Devi'nin adı geçiyor. Bilgi yalnız ayar tablosunda durmalı."); }); });
```

## Kendi oyununda yap

Bu iskeleti kendi dünyana kur. Taş, yün, ne bulursan onunla kaba bir daire yeter; duvarı süslemek son iş.

```liste
- Kâğıda yedi cümleni yaz ve yanlarına hal adlarını koy :: Kendi arenan başka olabilir: iki boss, bayrak kapma, dalga dalga düşman. Haller yine birkaç tanedir.
- Beş scripti kendi dünyanda aç: `arena`, `arena/ayar`, `arena/hal`, `arena/uye`, `arena/boss` :: Klasör için listeye sağ tıkla, **Klasör ekle**. Modüllerde **Benzersiz** kapalı olsun.
- `arena/ayar` içindeki `kapi` ve `merkez` sayılarını kendi yerine göre yaz :: Koordinatları F3 ekranından oku. Başka hiçbir dosyada koordinat olmamalı.
- NPC'yi kaydet: adı `gardiyan`, bir görünüm seç :: Görünümü boş kalan NPC dünyada görünmez.
- Kapıya bir tetikleyici bloğu koy, sağ tıkına `arena` scriptini ve `gir` fonksiyonunu bağla :: Sunucu ayarlarına da dört satır: Varlık: öldü, Oyuncu: ölüm, Oyuncu: çıkış yaptı, Sunucu: yüklendi.
- Hayatta kalma modunda baştan sona bir kez dön :: Modül değiştirdikten sonra `/mp script reload arena` yaz; yoksa ana script eski modülle çalışmaya devam eder.
- Savaşın ortasında dünyadan çık, yeniden gir, kapı taşına tıkla :: Arena açılıyorsa iskeletin sağlam.
```

## Son
Arenanın kabası bitti. Aklında kalsın:

- Önce baştan sona dönen boş hal. Efekt en sona.
- Oyuncunun gördüğünü cümleyle yaz, cümleleri hallere böl.
- Sayılar ve adlar tek tabloda. Yeni boss, yeni satır demektir.
- Olaylar not bırakır, kararı tek yer hep aynı sırayla verir.
- Defterdeki hal kalır, kuyruktaki döngü gider. Açılışta hali sen düzelt.

Heykel sıkıldı. Sıradaki ders **Boss ve aşamaları**: gözlerini açıyor, kükrüyor ve sana ilk ateş topunu atıyor.
