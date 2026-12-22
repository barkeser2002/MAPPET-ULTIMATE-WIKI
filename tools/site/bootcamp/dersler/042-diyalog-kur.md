# Diyalog: seçenekli konuşma
slug: diyalog-kur
seviye: orta
bolum: NPC ve konuşma
sure: 11
simge: book
ozet: Demirciyle gerçek bir konuşma: seçenekler, seçime bağlı ödül ve oyuncuyu hatırlayan bir karşılama.
hedef: Düğümleri birbirine bağlayarak dallanan bir konuşma kuracak, yanıtlara iş bağlayacaksın.

Ayla şimdiye kadar tek cümle söyledi ve sustu. Bu derste ona karşılık verebileceksin: ekranda seçenekler çıkacak, seçtiğine göre konuşma başka yere gidecek.

Bunu kodla da yapabilirdik. Mappet'in **diyalog düzenleyicisi** daha kolay: her cümle bir kutu, aralarındaki oklar konuşmanın yolu.

## İlk söz
bravo: Ekran karardı, Ayla konuştu. Bir diyaloğun en küçük hali bu: bir söz ve bir giriş işareti.
bolumler: dialogues
ac: dialogues
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc","sohbet"],"konum":[0.5,2.5]}

Diyalog **düğümlerden** oluşur. NPC'nin söylediği söz bir **Tepki** düğümüdür.

Mappet konuşmaya hangi düğümden başlayacağını kendisi bilemez. Birini **giriş düğümü** olarak işaretlersin. İşaret yoksa diyalog hiç açılmaz ve oyunda bir uyarı da çıkmaz. En sık yapılan hata budur.

Sözün içine `${player_name}` yazarsan oyunda oradaki oyuncunun adı çıkar.

Denemek için NPC gerekmez, komut yeter:

```text
/mp dialogue open @p demirci
```

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": []}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {}}
```

```gorev
`demirci` adında bir diyalog oluştur. İçine, oyuncuyu adıyla karşılayan bir **Tepki** düğümü koy, onu **giriş düğümü** yap. Sonra komutla aç.
```

```adimlar
1. **+** düğmesi, ad `demirci`, **Tamam**.
2. **Düğüm ekle...**, sonra **Tepki**.
3. İçerik: `Hoş geldin ${player_name}. Kılıcın körelmiş.`
4. **Giriş düğümü yap**. Kutunun başlığında (giriş) yazar.
5. **Kapat**, sohbete `/mp dialogue open @p demirci` yaz.
```

```cozum
k.dialogues = { demirci: { ana: 1, dugum: [{ no: 1, tur: "tepki", x: 40, y: 20, metin: "Hoş geldin ${player_name}. Kılıcın körelmiş." }], bag: [] } };
yap("komut:/mp dialogue open @p demirci");
```

```ipucu
Komut sessizce bitip ekran açılmıyorsa giriş işaretine bak. Panelde **Giriş düğümünü işaretlemelisiniz!** yazısı duruyorsa sebep odur.
```

```denetim
dene("demirci diyaloğunda bir Tepki var", function (d) { var x = (d.k.dialogues || {}).demirci; d.olsun(x, "demirci adında bir diyalog yok."); d.olsun(x.dugum.some(function (g) { return g.tur === "tepki" && g.metin; }), "Diyalogda sözü yazılmış bir Tepki düğümü yok."); });
dene("Diyalog açılıyor", function (d) { var x = (d.k.dialogues || {}).demirci; d.olsun(x, "Önce diyaloğu oluştur."); d.olsun(x.ana !== null, "Giriş düğümü işaretlenmemiş. Tepki'yi seç, Giriş düğümü yap'a bas."); d.olsun(d.diyalog("demirci"), "Diyalog açılmadı. Giriş düğümü bir Tepki olmalı."); });
dene("Oyuncuyu adıyla karşılıyor", function (d) { var g = (d.k.dialogues || {}).demirci && d.diyalog("demirci"); d.olsun(g, "Diyalog açılmadan söz okunmaz."); d.olsun(g.metin.indexOf(d.oyuncu.getName()) >= 0, "Ekranda görünen: \"" + g.metin + "\". Oyuncunun adı yok; ${player_name} yaz."); });
dene("Komutla açtın", function (d) { d.olsun(d.yapti(/^komut:\/?mp dialogue open @?\S+ demirci/), "Sohbete /mp dialogue open @p demirci yaz."); });
```

```yanlis
k.dialogues = { demirci: { ana: null, dugum: [{ no: 1, tur: "tepki", x: 40, y: 20, metin: "Hoş geldin ${player_name}. Kılıcın körelmiş." }], bag: [] } };
yap("komut:/mp dialogue open @p demirci");
```

```yanlis
k.dialogues = { demirci: { ana: 1, dugum: [{ no: 1, tur: "yanit", x: 40, y: 20, metin: "Hoş geldin ${player_name}. Kılıcın körelmiş." }], bag: [] } };
yap("komut:/mp dialogue open @p demirci");
```

## Ayla'ya bağla
bravo: Kod yok, komut yok. Ayla'ya sağ tıklayan herkes bu konuşmayı görecek.
bolumler: npcs, dialogues
ac: npcs/ayla
ortam: {"dunya":"demirci","kip":1,"kontrol":["cagir:ayla","npc"],"konum":[0.5,2.5]}

Oyuncular komut yazmayacak, Ayla'ya sağ tıklayacak. **NPC etkileşim tetikleyicisi**'ne script yerine **Diyalog** bloğu koyarsan iş biter.

Diyalog bloğu, tetikleyicideki oyuncuyu kendi bulur; hedef seçmene gerek yok.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": []}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Kılıcın körelmiş."}], "bag": []}}}
```

```gorev
Ayla'ya sağ tıklanınca `demirci` diyaloğu açılsın. Ayla'yı yeniden koy ve konuş.
```

```adimlar
1. **Davranış** sekmesi, **NPC etkileşim tetikleyicisi**.
2. **+** ile **Diyalog** bloğu ekle, listeden **demirci**'yi seç, **Tamam**.
3. **Kapat**, **ayla: yeniden koy**, sonra ona sağ tıkla.
```

```cozum
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "dialogue", ad: "demirci" }];
yap("cagir:ayla"); yap("npc:konus:ayla");
```

```ipucu
Kaydı düzelttin ama Ayla susuyorsa dünyadaki Ayla eskidir: yeniden koy.
```

```denetim
dene("Kayıtta Diyalog bloğu var", function (d) { var l = d.npcHal("ayla").etkilesim; d.olsun(l.length, "Etkileşim tetikleyicisi boş."); d.olsun(l.some(function (t) { return t.tur === "dialogue" && t.ad === "demirci"; }), "Tetikleyicide demirci'yi açan bir Diyalog bloğu yok."); });
dene("Dünyadaki Ayla konuşmayı açıyor", function (d) { d.konus("ayla"); d.olsun(d.konusma(), "Dünyadaki Ayla konuşmayı açmadı. ayla: yeniden koy düğmesine bas."); });
dene("Konuştun", function (d) { d.olsun(d.yapti(/^npc:konus:ayla$/), "Ayla'ya sağ tıkla."); });
```

```yanlis
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "dialogue", ad: "" }];
yap("cagir:ayla"); yap("npc:konus:ayla");
```

```yanlis
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "dialogue", ad: "demirci" }];
yap("npc:konus:ayla");
```

## İki yanıt
bravo: İlk dalın hazır. Bütün konuşmalar bunun büyüğüdür: söz, seçenekler, her seçeneğin altında yeni söz.
bolumler: dialogues
ac: dialogues/demirci
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc"],"konum":[0.5,2.5]}

Oyuncunun seçebileceği cümle bir **Yanıt** düğümüdür. Tepki'nin altına bağlanan her Yanıt ekranda bir satır olur; oyuncu tıklar ya da **1** ile **9** arasındaki tuşa basar.

Bağlamanın iki yolu var:

- Kutunun altındaki yuvarlağa bas, sonra bağlanacak kutuya bas. Sürükleyip bırakmak da olur.
- Alttakileri seç, **Shift** ile üsttekini **en son** seç, **F** tuşuna bas.

Bir Yanıt'ın altında ne varsa seçilince o çalışır. Altında hiçbir şey yoksa konuşma kapanır. Vedalaşma satırı tam olarak budur.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": [{"tur": "dialogue", "ad": "demirci"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Kılıcın körelmiş."}], "bag": []}}}
```

```gorev
Oyuncuya iki yanıt ver. Biri **Kılıcım yok ki.** olsun ve Ayla'nın yeni bir sözüne gitsin. Öbürü konuşmayı kapatsın.
```

```adimlar
1. Tepki'yi seç, **Düğüm ekle...**, **Yanıt**. İçerik: `Kılıcım yok ki.`
2. Tepki'nin alt yuvarlağına bas, sonra yeni Yanıt'a bas.
3. Aynı yolla ikinci Yanıt: `Sonra gelirim.` Altı boş kalsın.
4. İlk Yanıt'ı seç, bir **Tepki** ekle: `Al, bununla başla.` Yanıt'tan ona bağla.
5. **Kapat**, Ayla ile konuş, iki yanıtı da dene.
```

```cozum
var g = k.dialogues.demirci;
g.dugum.push({ no: 2, tur: "yanit", x: 20, y: 110, metin: "Kılıcım yok ki." }, { no: 3, tur: "yanit", x: 360, y: 110, metin: "Sonra gelirim." }, { no: 4, tur: "tepki", x: 20, y: 210, metin: "Al, bununla başla." });
g.bag.push([1, 2], [1, 3], [2, 4]);
yap("npc:konus:ayla"); yap("yanit:demirci:2");
```

```ipucu
Yanıt ekranda çıkmıyorsa oku yoktur. Okun yönü de önemli: yuvarlak **üstteki** kutunun altındadır, ok oradan aşağı iner.
```

```denetim
dene("Ekranda iki yanıt çıkıyor", function (d) { d.konus("ayla"); var g = d.konusma(); d.olsun(g, "Diyalog açılmadı. Giriş düğümü hâlâ ilk Tepki mi?"); d.olsun(g.yanitlar.length, "Ekranda yanıt yok. Yanıt düğümlerini Tepki'ye bağla."); d.olsun(g.yanitlar.length >= 2, "Ekranda tek yanıt var: \"" + g.yanitlar[0] + "\"."); });
dene("Kılıcım yok ki. yeni bir söze gidiyor", function (d) { d.konus("ayla"); var a = d.konusma(), g; d.olsun(a && a.yanitlar.some(function (y) { return sade(y).indexOf("kilicim yok") >= 0; }), "Yanıtlar arasında \"Kılıcım yok ki.\" yok."); g = d.yanitla("Kılıcım yok"); d.olsun(g, "Bu yanıt konuşmayı kapatıyor. Altına bir Tepki bağla."); d.olsun(g.metin && g.metin !== a.metin, "Yanıt aynı söze dönüyor."); });
dene("Bir yanıt konuşmayı kapatıyor", function (d) { d.konus("ayla"); var a = d.konusma(), kapandi = false; d.olsun(a, "Diyalog açılmadı."); a.yanitlar.forEach(function (y, i) { d.konus("ayla"); if (!d.yanitla(i)) kapandi = true; }); d.olsun(kapandi, "Hiçbir yanıt konuşmayı kapatmıyor. Birinin altını boş bırak."); });
dene("Bir yanıt seçtin", function (d) { d.olsun(d.yapti(/^yanit:demirci:/), "Şimdi Ayla ile konuş ve bir yanıt seç."); });
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 2, tur: "yanit", x: 20, y: 110, metin: "Kılıcım yok ki." }, { no: 3, tur: "yanit", x: 360, y: 110, metin: "Sonra gelirim." }, { no: 4, tur: "tepki", x: 20, y: 210, metin: "Al, bununla başla." });
g.bag.push([2, 4]);
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 2, tur: "yanit", x: 20, y: 110, metin: "Kılıcım yok ki." }, { no: 3, tur: "yanit", x: 360, y: 110, metin: "Sonra gelirim." });
g.bag.push([1, 2], [1, 3]);
```

## Söz değil, iş
bravo: Yanıt seçildi, kılıç geldi. Konuşma artık oyunda bir şeyi değiştiriyor.
bolumler: dialogues
ac: dialogues/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["npc"],"konum":[0.5,2.5]}

Ayla "Al, bununla başla" diyor ama elinde bir şey yok. Yanıt'ın altına bir **Tetikleyici** düğümü koyacağız. İçinde bildiğin tetikleyici listesi var: eşya, durum, ses, komut, script.

Yanıt'ın altına birden çok düğüm bağlanabilir. Hepsi soldan sağa sırayla çalışır: önce kılıç verilir, sonra söz söylenir.

**Dikkat:** bu konuşmayı bir NPC açtı. **Özne** Ayla'dır, oyuncu değil. Eşya bloğunun hedefi **Özne** kalırsa Mappet kılıcı Ayla'ya vermeye çalışır, veremez ve hiçbir şey söylemez. Hedef olarak **Oyuncu**'yu seç: özne ya da nesne, hangisi oyuncuysa onu bulur.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": [{"tur": "dialogue", "ad": "demirci"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Kılıcın körelmiş."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Kılıcım yok ki."}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Sonra gelirim."}, {"no": 4, "tur": "tepki", "x": 20, "y": 210, "metin": "Al, bununla başla. Parasını sonra getirirsin."}], "bag": [[1, 2], [1, 3], [2, 4]]}}}
```

```gorev
Oyuncu **Kılıcım yok ki.** yanıtını seçince ona **1** adet `iron_sword` verilsin. Ayla'nın sözü de yerinde kalsın.
```

```adimlar
1. **Kılıcım yok ki.** kutusunu seç, **Düğüm ekle...**, **Tetikleyici**.
2. Yanıt'ın yuvarlağına bas, sonra Tetikleyici kutusuna bas.
3. Tetikleyici seçiliyken **Tetikleyicileri düzenle...**, bir **Eşya** bloğu ekle.
4. İşlem **Ver**, eşya `iron_sword`, adet 1, hedef **Oyuncu**. **Tamam**.
5. **Kapat**, konuş, yanıtı seç, eline bak.
```

```cozum
var g = k.dialogues.demirci;
g.dugum.push({ no: 5, tur: "tetik", x: 190, y: 210, tetik: [{ tur: "item", mod: "ver", esya: { id: "iron_sword", n: 1 }, hedef: "player" }] });
g.bag.push([2, 5]);
yap("npc:konus:ayla"); yap("yanit:demirci:2");
```

```baska
var g = k.dialogues.demirci;
g.dugum.push({ no: 5, tur: "tetik", x: 190, y: 310, tetik: [{ tur: "item", mod: "ver", esya: { id: "minecraft:iron_sword", n: 1 }, hedef: "object" }] });
g.bag.push([4, 5]);
yap("npc:konus:ayla"); yap("yanit:demirci:2");
```

```ipucu
Yeni Eşya bloğu **Al** işlemi ve **Özne** hedefiyle gelir. İkisini de değiştirmen gerekir.
```

```denetim
dene("Yanıt seçilince kılıç geliyor", function (d) { d.konus("ayla"); d.olsun(d.konusma(), "Diyalog açılmadı."); d.yanitla("Kılıcım yok"); var n = d.oyuncudaki("iron_sword"); d.olsun(n, "Yanıt seçildi ama oyuncuya kılıç gelmedi. Bloğun hedefi Oyuncu mu, işlemi Ver mi, düğüm bağlı mı?"); d.olsun(n === 1, n + " kılıç geldi, bir olmalı."); }, { kip: 0 });
dene("Ayla'nın sözü yerinde", function (d) { d.konus("ayla"); var g = d.yanitla("Kılıcım yok"); d.olsun(g && g.metin, "Yanıttan sonra Ayla bir şey demiyor. Tepki'nin bağını koparmışsın."); }, { kip: 0 });
dene("Öbür yanıt kılıç vermiyor", function (d) { d.konus("ayla"); d.yanitla("Sonra gelirim"); d.olsun(!d.oyuncudaki("iron_sword"), "Sonra gelirim diyen de kılıç alıyor. Tetikleyici'yi ilk söze değil, Kılıcım yok ki. yanıtına bağla."); }, { kip: 0 });
dene("Dünyada denedin", function (d) { d.olsun(d.yapti(/^yanit:demirci:2$/), "Ayla ile konuş ve Kılıcım yok ki. yanıtını seç."); });
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 5, tur: "tetik", x: 190, y: 210, tetik: [{ tur: "item", mod: "ver", esya: { id: "iron_sword", n: 1 }, hedef: "subject" }] });
g.bag.push([2, 5]);
yap("npc:konus:ayla"); yap("yanit:demirci:2");
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 5, tur: "tetik", x: 190, y: 210, tetik: [{ tur: "item", mod: "ver", esya: { id: "iron_sword", n: 1 }, hedef: "player" }] });
g.bag.push([1, 5]);
yap("npc:konus:ayla"); yap("yanit:demirci:2");
```

## Ayla seni hatırlasın
bravo: İlk gelişte bir karşılama, ikincide başka. Kılıç da artık bir kere alınıyor.
bolumler: dialogues
ac: dialogues/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["npc"],"defterGoster":true,"konum":[0.5,2.5]}

Şu an her gelen sonsuz kılıç alıyor. Ayla'nın ilk konuşmayı hatırlaması lazım.

Tepki'de **Okundu olarak işaretle** kutusu var. İşaretliyse o söz gösterilince oyuncunun defterine `dialogue.demirci` satırı yazılır.

Satır, söz göründüğü an yazılır. Hiç yanıt seçmeden çıkan oyuncu da okumuş sayılır.

Bunu soran düğüm **Koşul**'dur. **İkili** işaretliyken iki yola ayrılır:

- Koşul tutuyorsa **1.** çocuğa gider.
- Tutmuyorsa **2.** çocuğa gider.

Hangi okun kaçıncı olduğu çizginin ucunda yazar. Sıra, bağladığın sıradır. Karıştıysa Koşul'u seç, **Sırala**'ya bas: soldaki 1 olur.

Koşul için **Diyalog** bloğunu kullan: "bu oyuncu şu diyaloğu okumuş mu?" Hedefi yine **Oyuncu**.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": [{"tur": "dialogue", "ad": "demirci"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 120, "metin": "Hoş geldin ${player_name}. Kılıcın körelmiş."}, {"no": 2, "tur": "yanit", "x": 20, "y": 220, "metin": "Kılıcım yok ki."}, {"no": 3, "tur": "yanit", "x": 360, "y": 220, "metin": "Sonra gelirim."}, {"no": 4, "tur": "tepki", "x": 20, "y": 320, "metin": "Al, bununla başla. Parasını sonra getirirsin."}, {"no": 5, "tur": "tetik", "x": 190, "y": 320, "tetik": [{"tur": "item", "mod": "ver", "esya": {"id": "iron_sword", "n": 1}, "hedef": "player"}]}, {"no": 6, "tur": "tepki", "x": 20, "y": 120, "metin": "Yine mi sen? Kılıca iyi bak."}], "bag": [[1, 2], [1, 3], [2, 5], [2, 4]]}}}
```

```gorev
İlk karşılamayı **okundu** olarak işaretle. En başa bir **Koşul** düğümü koy: diyaloğu daha önce okuyan **Yine mi sen?** sözünü, ilk kez gelen eski karşılamayı görsün.
```

```adimlar
1. **Hoş geldin** kutusunu seç, **Okundu olarak işaretle**.
2. Yeni bir **Koşul** düğümü ekle, **İkili** işaretle.
3. Koşulu düzenle: **Diyalog** bloğu, diyalog kimliği `demirci`, hedef **Oyuncu**.
4. Koşul'dan önce **Yine mi sen?** kutusuna, sonra **Hoş geldin** kutusuna bağla.
5. Koşul seçiliyken **Giriş düğümü yap**.
6. Ayla ile iki kez konuş.
```

```cozum
var g = k.dialogues.demirci;
g.dugum[0].okundu = true;
g.dugum.push({ no: 7, tur: "kosul", x: 190, y: 10, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "dialogue", degil: false, veya: false, id: "demirci", isaret: "", hedef: "player" }] } });
g.bag.push([7, 6], [7, 1]); g.ana = 7;
yap("npc:konus:ayla"); yap("konusma:kapandi:demirci");
```

```baska
var g = k.dialogues.demirci;
g.dugum[0].okundu = true;
g.dugum.push({ no: 7, tur: "kosul", x: 190, y: 10, ikili: true, kosul: { kip: "ifade", bloklar: [], ifade: "dialogue_read(\"demirci\", \"@p\")" } });
g.bag.push([7, 6], [7, 1]); g.ana = 7;
yap("npc:konus:ayla"); yap("konusma:kapandi:demirci");
```

```ipucu
İlk gelişte **Yine mi sen?** çıkıyorsa oklar ters: Koşul tutunca 1. yola gidilir. Koşul'dan çıkan bağları **Bağı kaldır** ile silip doğru sırayla bağla.
```

```denetim
dene("İlk gelişte hoş geldin diyor", function (d) { d.konus("ayla"); var g = d.konusma(); d.olsun(g, "Diyalog açılmadı. Giriş düğümü Koşul olmalı, altına iki Tepki bağlanmalı."); d.olsun(sade(g.metin).indexOf("hos geldin") >= 0, "İlk kez gelen oyuncu şunu gördü: \"" + g.metin + "\". Okları ters bağlamış olabilirsin."); }, { kip: 0 });
dene("Karşılama okundu yazılıyor", function (d) { d.konus("ayla"); d.olsun(d.puan("dialogue.demirci") > 0, "İlk karşılama gösterildi ama defterde dialogue.demirci yok. O Tepki'de Okundu olarak işaretle kutusunu işaretle."); }, { kip: 0 });
dene("İkinci gelişte tanıyor", function (d) { d.konus("ayla"); d.is({ tur: "konusma", kapat: true }); d.konus("ayla"); var g = d.konusma(); d.olsun(g, "İkinci konuşma açılmadı. Koşul'un iki çocuğu da var mı?"); d.olsun(sade(g.metin).indexOf("yine mi sen") >= 0, "İkinci gelişte de \"" + g.metin + "\" çıktı. Koşulun hedefi Oyuncu mu?"); d.olsun(!g.yanitlar.some(function (y) { return sade(y).indexOf("kilicim yok") >= 0; }), "İkinci gelişte de kılıç istenebiliyor."); }, { kip: 0 });
dene("Dünyada denedin", function (d) { d.olsun(d.yapti(/^npc:konus:ayla$/) && d.yapti(/^konusma:kapandi:demirci$/), "Ayla ile konuş, konuşmayı bitir, bir daha konuş."); });
```

```yanlis
var g = k.dialogues.demirci;
g.dugum[0].okundu = true;
g.dugum.push({ no: 7, tur: "kosul", x: 190, y: 10, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "dialogue", degil: false, veya: false, id: "demirci", isaret: "", hedef: "player" }] } });
g.bag.push([7, 1], [7, 6]); g.ana = 7;
```

```yanlis
var g = k.dialogues.demirci;
g.dugum[0].okundu = true;
g.dugum.push({ no: 7, tur: "kosul", x: 190, y: 10, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "dialogue", degil: false, veya: false, id: "demirci", isaret: "", hedef: "subject" }] } });
g.bag.push([7, 6], [7, 1]); g.ana = 7;
```

## Neden açılmıyor?

Bir arkadaşın NPC'sine sağ tıklıyor. Ekran açılmıyor, sohbete hata düşmüyor. Etkileşim tetikleyicisinde Diyalog bloğu var, seçili diyalog panelde duruyor, içinde üç düğüm var. İlk neye bakarsın?

```secenek
- [x] Giriş düğümü işaretli mi :: Evet. Girişi olmayan diyalog sessizce açılmaz. Panel uyarır, oyun uyarmaz.
- [ ] Yanıt düğümleri numaralı mı :: Numaraları Mappet kendi verir.
- [ ] Oyuncu yaratıcı modda mı :: Diyalog her modda açılır. O kural dövüş içindi.
```

## Hangi düğüm?

Ayla'nın konuşmasını büyütüyorsun. Her isteği doğru düğüme taşı.

```gorev
İstekleri düğümlere taşı.
```

```tasi
- Ayla "Hava karardı" desin => Tepki :: NPC'nin ağzından çıkan her şey Tepki'dir.
- Oyuncu "Bana iş var mı?" diyebilsin => Yanıt :: Oyuncunun seçtiği satır.
- Parası olanla olmayan başka yere gitsin => Koşul :: İkili işaretliyken tutarsa 1., tutmazsa 2. yol.
- Seçilince defterdeki satır artsın => Tetikleyici :: Durum bloğu burada çalışır. Hedefi Oyuncu.
```

## Zor hali: gizli yanıt
bravo: Anahtarı olmayan bu satırın varlığını bile bilmiyor. Oyuncular buna bayılır.
bolumler: dialogues
ac: dialogues/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["npc","el"],"esyalar":["",{"id":"tripwire_hook","n":1,"ad":"§6Bodrum Anahtarı"}],"konum":[0.5,2.5]}

Bazı yanıtlar herkese görünmesin. Anahtarı olan oyuncu **Bodrumu aç.** satırını görsün, olmayan hiç görmesin.

Koşul düğümü, **İkili** kapalıyken bir kapı gibidir: tutarsa altındakiler çalışır, tutmazsa oradan geçilmez. Tepki'nin altına Yanıt yerine böyle bir Koşul koyarsan yanıt yalnız kapı açıkken ekrana çıkar.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": [{"tur": "dialogue", "ad": "demirci"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Bodrumdan sesler geliyor."}, {"no": 3, "tur": "yanit", "x": 20, "y": 110, "metin": "Sonra gelirim."}], "bag": [[1, 3]]}}}
```

```gorev
**Bodrumu aç.** adlı bir yanıt ekle; seçilince Ayla bir şey desin. Bu yanıt yalnız **envanterinde** `tripwire_hook` olana görünsün. **Sonra gelirim.** herkese görünmeye devam etsin.
```

```adimlar
1. Yeni **Koşul** düğümü ekle, İkili kapalı kalsın. Tepki'den ona bağla.
2. Koşula **Eşya** bloğu: eşya `tripwire_hook`, nerede **Envanter**, hedef **Oyuncu**.
3. Koşul'un altına **Yanıt**: `Bodrumu aç.`
4. Yanıt'ın altına bir **Tepki**: `Sen önden git.`
5. **Kapat**. Envanterinde anahtar var: konuş ve satırı gör.
```

```cozum
var g = k.dialogues.demirci;
g.dugum.push({ no: 4, tur: "kosul", x: 360, y: 110, ikili: false, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "item", degil: false, veya: false, esya: { id: "tripwire_hook", n: 1 }, yer: "inventory", hedef: "player" }] } }, { no: 5, tur: "yanit", x: 360, y: 210, metin: "Bodrumu aç." }, { no: 6, tur: "tepki", x: 360, y: 310, metin: "Sen önden git." });
g.bag.push([1, 4], [4, 5], [5, 6]);
yap("npc:konus:ayla"); yap("yanit:demirci:5");
```

```ipucu
Koşul bloğunda **Elde** seçiliyse anahtar çantadayken satır görünmez. **Envanter** ikisini de sayar.
```

```denetim
dene("Anahtarı olan satırı görüyor", function (d) { d.ver("tripwire_hook"); d.konus("ayla"); var g = d.konusma(); d.olsun(g, "Diyalog açılmadı."); d.olsun(g.yanitlar.some(function (y) { return sade(y).indexOf("bodrumu ac") >= 0; }), "Anahtarı olan oyuncu Bodrumu aç. satırını görmüyor. Koşulun hedefi Oyuncu, yeri Envanter olmalı."); d.olsun(d.yanitla("Bodrumu aç"), "Bodrumu aç. seçilince konuşma kapanıyor. Altına bir Tepki bağla."); }, { kip: 0, esyalar: [] });
dene("Anahtarı olmayan görmüyor", function (d) { d.konus("ayla"); var g = d.konusma(); d.olsun(g, "Diyalog açılmadı."); d.olsun(!g.yanitlar.some(function (y) { return sade(y).indexOf("bodrumu ac") >= 0; }), "Anahtarı olmayan da Bodrumu aç. satırını görüyor. Yanıt'ı Tepki'ye değil, Koşul'a bağla."); }, { kip: 0, esyalar: [] });
dene("Sonra gelirim herkese açık", function (d) { d.konus("ayla"); var g = d.konusma(); d.olsun(g && g.yanitlar.some(function (y) { return sade(y).indexOf("sonra gelirim") >= 0; }), "Anahtarı olmayan oyuncunun hiç yanıtı kalmadı. Sonra gelirim. doğrudan Tepki'ye bağlı kalmalı."); }, { kip: 0, esyalar: [] });
dene("Satırı seçtin", function (d) { var x = d.k.dialogues.demirci.dugum.filter(function (g) { return g.tur === "yanit" && sade(g.metin).indexOf("bodrumu ac") >= 0; })[0]; d.olsun(x && d.yapti(new RegExp("^yanit:demirci:" + x.no + "$")), "Ayla ile konuş ve Bodrumu aç. satırını seç."); }, { kip: 0 });
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 5, tur: "yanit", x: 360, y: 210, metin: "Bodrumu aç." }, { no: 6, tur: "tepki", x: 360, y: 310, metin: "Sen önden git." });
g.bag.push([1, 5], [5, 6]);
yap("npc:konus:ayla"); yap("yanit:demirci:5");
```

```yanlis
var g = k.dialogues.demirci;
g.dugum.push({ no: 4, tur: "kosul", x: 360, y: 110, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "item", degil: true, veya: false, esya: { id: "tripwire_hook", n: 1 }, yer: "inventory", hedef: "player" }] } }, { no: 5, tur: "yanit", x: 360, y: 210, metin: "Bodrumu aç." }, { no: 6, tur: "tepki", x: 360, y: 310, metin: "Sen önden git." });
g.bag.push([1, 4], [4, 5], [5, 6]);
yap("npc:konus:ayla"); yap("yanit:demirci:5");
```

## Kendi oyununda yap

Düğüm düzenleyicisi gerçek Mappet'te daha büyük, ama tuşları aynı.

```liste
- `demirci` diyaloğunu kur: bir Tepki, iki Yanıt :: Boş yere sağ tık düğüm ekler. F bağlar, U çözer, M giriş yapar.
- Ayla'nın etkileşimine Diyalog bloğunu koy, Ayla'yı yeniden koy ve konuş :: 1 ve 2 tuşlarıyla da seçebilirsin.
- Girişi başka düğüme taşı, ne değiştiğine bak, sonra geri al :: Girişi kaldırırsan ekranın hiç açılmadığını da gör.
- `/mp state print @p` yaz, `dialogue.demirci` satırını bul :: Baştan denemek için `/mp state clear @p dialogue.demirci` ile silebilirsin.
```

## Son

Ayla konuşuyor, soruyor, veriyor, hatırlıyor. Hepsi kutular ve oklar.

Sıradaki derste kod geri dönüyor: düdük çalınca gelen, peşinden yürüyen, ikinci düdükte giden bir yol arkadaşı.
