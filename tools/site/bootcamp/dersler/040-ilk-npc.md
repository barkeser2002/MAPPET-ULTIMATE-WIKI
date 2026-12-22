# İlk NPC'n
slug: ilk-npc
seviye: orta
bolum: NPC ve konuşma
sure: 9
simge: mappet:npc_tool
ozet: Panelde bir demirci tasarla, NPC aracıyla köye koy, konuşunca selam versin.
hedef: Panelde bir NPC tasarlayacak, dünyaya koyacak, sağ tıklayınca iş yaptıracaksın.

Demirhane hazır, ocak yanıyor ama tezgâhın başında kimse yok. Oraya **Ayla**'yı koyacağız: sana bakacak, vurunca ölmeyecek, sağ tıklayınca selam verecek.

NPC, oyuncu olmayan karakter demektir. Mappet'te bir NPC iki yerde yaşar: önce panelde **tasarımı**, sonra dünyada **kendisi**. Bu ikisini ayırt etmek dersin en önemli kısmı.

## Demirciyi tasarla
bravo: Ayla'nın tasarımı hazır. Dünyada henüz yok; sıradaki adımda onu demirhaneye koyacaksın.
bolumler: npcs
ac: npcs
ortam: {"dunya":"demirci","kip":1,"kontrol":[]}

Panelin **NPC'ler** bölümünde her kayıt bir tasarımdır. Yeni kayıtta görünüm boştur. Görünümü olmayan NPC dünyada durur ama görünmez; yerde yalnız gölgesi kalır. İlk iş görünüm seçmektir.

Mappet görünüme **morph** der. Bir insan görünüşü de olabilir, bir tavuk ya da bir blok da.

Ayarlar sekmelere bölünmüştür. Bu adımda üçü yeter:

| Sekme | Ayar | Yaptığı |
| --- | --- | --- |
| Genel | NPC'nin morph'u | Nasıl göründüğü |
| Hasar | Yenilmez | Oyuncular ona zarar veremez |
| Davranış | Oyuncuya bak | Yakındaki oyuncuya döner |

```kurulum
{"npcs": {}}
```

```gorev
`ayla` adında bir NPC oluştur. Görünümü **Demirci** olsun, **yenilmez** olsun ve **oyuncuya baksın**.
```

```adimlar
1. **+** düğmesine bas, `ayla` yaz, **Tamam**.
2. **Genel** sekmesinde NPC'nin morph'u kutusundan **Demirci**'yi seç.
3. **Hasar** sekmesine geç, **Yenilmez** kutusunu işaretle.
4. **Davranış** sekmesine geç, **Oyuncuya bak** kutusunu işaretle.
```

```cozum
k.npcs = { ayla: { durumlar: { "default": { morph: "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", yenilmez: true, bak: true } } } };
```

```ipucu
Sekmeler dar ekranda yana kayar. **Hasar** dördüncü, **Davranış** altıncı sekmedir.
```

```denetim
dene("Panelde ayla adında bir NPC var", function (d) { var l = Object.keys(d.k.npcs || {}); d.olsun(d.k.npcs && d.k.npcs.ayla, l.length ? "Kayıt var ama adı \"" + l[0] + "\". Kimlik ayla olmalı: küçük harf, Türkçe harfsiz." : "Henüz kayıt yok. + düğmesiyle ayla adında bir NPC ekle."); });
dene("Demirci gibi görünüyor", function (d) { var h = d.npcHal("ayla"); d.olsun(h.morph, "Görünüm boş. Bu haliyle dünyada görünmez. Genel sekmesinden Demirci'yi seç."); d.olsun(/demirci/.test(h.morph), "Görünüm seçilmiş ama demirci değil."); });
dene("Yenilmez", function (d) { d.olsun(d.npcHal("ayla").yenilmez, "Hasar sekmesinde Yenilmez işaretli değil: ilk kızan oyuncu demircisiz bırakır."); });
dene("Oyuncuya bakıyor", function (d) { d.olsun(d.npcHal("ayla").bak, "Davranış sekmesinde Oyuncuya bak işaretli değil."); });
```

```yanlis
k.npcs = { Ayla: { durumlar: { "default": { morph: "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", yenilmez: true, bak: true } } } };
```

```yanlis
k.npcs = { ayla: { durumlar: { "default": { yenilmez: true, bak: true } } } };
```

## NPC aracıyla dünyaya koy
bravo: Ayla tezgâhın başında. Çevresinde yürü, seni gözleriyle izliyor.
bolumler: npcs
ortam: {"dunya":"demirci","kip":1,"kontrol":["hava","yere","npc","egil"],"esyalar":["mappet:npc_tool"],"koy":[0.5,5.5]}

Elinde **NPC aracı** var. Yaratıcı modda envanterden alınır. Ne yapacağı nereye tıkladığına bağlıdır:

- **Havaya sağ tık:** hangi NPC'yi koyacağını sorar.
- **Yere sağ tık:** seçtiğin NPC'yi oraya koyar ve ayarlarını açar.
- **NPC'ye sağ tık:** dünyadaki o NPC'nin ayarlarını açar.
- **Eğilip NPC'ye sağ tık:** o NPC'yi siler. Sormaz, geri de almaz.

Seçim yapmadan yere tıklarsan araç sıradan bir insan koyar. Kimliği de yoktur, panelindeki Ayla ile ilgisi olmaz.

```kurulum
{"npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true}}}}}
```

```gorev
Aracı **ayla**'ya ayarla ve onu demirhaneye, örsün yanına koy.
```

```adimlar
1. **Havaya sağ tıkla**: NPC aracı yapılandırması açılır.
2. Soldaki listeden **ayla**'yı seç, **Kapat**.
3. Demirhanenin içinde yere sağ tıkla. Düğmesi de var: **Yere sağ tıkla**.
4. Açılan ekran dünyadaki Ayla'nın ayarları. Bir şey değiştirmeden **Kapat**.
```

```cozum
k.arac = { npc: "ayla", durum: "default" };
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }];
```

```baska
k.arac = { npc: "ayla", durum: "default" };
k.canlilar = [{ npc: "ayla", x: -1.5, z: 6.5 }];
```

```ipucu
Yanlış NPC koyduysan eğil ve araçla ona sağ tıkla: silinir. Sonra aracı ayarlayıp yeniden dene.
```

```denetim
dene("Ayla dünyada", function (d) { d.olsun((d.k.canlilar || []).length, "Dünyada henüz NPC yok. Aracı ayarla, sonra yere sağ tıkla."); d.olsun(d.npc("ayla"), "Koyduğun NPC'nin kimliği boş: aracı ayarlamadan yere tıkladın. Havaya sağ tıklayıp ayla'yı seç."); });
dene("Yalnız bir tane", function (d) { var n = d.npcler().length; d.olsun(n === 1, n > 1 ? "Dünyada " + n + " NPC var. Fazlasını eğilip araçla sağ tıklayarak sil." : "Dünyada NPC yok."); });
```

```yanlis
k.canlilar = [{ npc: "", x: 0.5, z: 5.5, hal: { morph: "{Name:\"blockbuster.fred\"}" } }];
```

```yanlis
k.arac = { npc: "ayla", durum: "default" };
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }, { npc: "ayla", x: 2.5, z: 5.5 }];
```

## Konuşunca selam versin
bravo: Sağ tık, selam, kol sallama. Ayla artık bir heykel değil.
bolumler: scripts, npcs
ac: scripts/ayla_selam
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc","el","yere","hava","egil"],"esyalar":["mappet:npc_tool",""],"koy":[0.5,5.5]}

NPC'ye boş elle sağ tıklanınca **NPC etkileşim tetikleyicisi** çalışır. Oraya bir script koyacağız.

Burada bir değişiklik var. Şimdiye kadar `c.getSubject()` hep oyuncuydu. NPC'nin tetikleyicisinde işin sahibi NPC'nin kendisidir:

- `c.getSubject()`: konuşulan NPC
- `c.getObject()`: ona sağ tıklayan oyuncu

İkisini karıştırırsan mesaj NPC'ye gider ve hiç kimse okumaz.

NPC'nin elinde oyuncudaki işlerin bir kısmı vardır: `getName()` adını verir, `swingArm()` kolunu sallar.

```kurulum
{"scripts": {"ayla_selam": "function main(c)\n{\n    var npc = c.getSubject();\n    // p: sağ tıklayan oyuncu\n\n\n}"}, "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true}}}}, "arac": {"npc": "ayla", "durum": "default"}}
```

```gorev
`ayla_selam` scriptini tamamla: sağ tıklayan oyuncuya, içinde oyuncunun adı geçen bir **hoş geldin** mesajı gönder ve NPC'ye kolunu sallat. Scripti Ayla'nın etkileşim tetikleyicisine bağla, sonra Ayla'yı köye koyup konuş.
```

```adimlar
1. Scriptte oyuncuyu al: `var p = c.getObject();`
2. Altına: `p.send("Hoş geldin " + p.getName());` ve `npc.swingArm();`
3. **NPC'ler** bölümünde **ayla**'yı aç, **Davranış** sekmesine geç.
4. **NPC etkileşim tetikleyicisi**: bir **Script** bloğu ekle, script olarak **ayla_selam** seç.
5. **Kapat**, yere sağ tıkla, Ayla'nın ekranını kapat.
6. **Elinde** kutusundan **Boş**'u seç, sonra Ayla'ya sağ tıkla.
```

```cozum
k.scripts.ayla_selam = "function main(c)\n{\n    var npc = c.getSubject();\n    var p = c.getObject();\n    if (!p || !p.isPlayer()) return;\n\n    p.send(\"§e[\" + npc.getName() + \"] §fHoş geldin \" + p.getName() + \", kılıcın körelmiş.\");\n    npc.swingArm();\n}";
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "script", ad: "ayla_selam", fonksiyon: "" }];
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }];
yap("npc:konus:ayla");
```

```baska
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "script", satirici: true, kod: "c.getObject().send(\"Hoş geldin \" + c.getObject().getName()); c.getSubject().swingArm();" }];
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }];
yap("npc:konus:ayla");
```

```ipucu
Elinde NPC aracı varken sağ tık ayar ekranını açar, konuşmaz. Konuşmak için elini boşalt: **Elinde** kutusu ya da klavyede **2** tuşu.
```

```denetim
dene("Ayla'nın etkileşim tetikleyicisi dolu", function (d) { d.olsun(d.npcHal("ayla").etkilesim.length, "Panelde ayla kaydının Davranış sekmesinde NPC etkileşim tetikleyicisi boş."); });
dene("Oyuncu selamı alıyor", function (d) { d.tazeNpc("ayla"); d.konus("ayla"); d.olsun(d.sonMesaj(), "Konuşunca sohbete bir şey yazılmadı. Mesajı c.getObject() ile alınan oyuncuya gönder."); d.olsun(d.gordu("hoş geldin"), "Mesaj geldi ama içinde \"hoş geldin\" yok: " + d.sonMesaj()); d.olsun(d.gordu(d.oyuncu.getName()), "Mesajda oyuncunun adı geçmiyor. p.getName() ekle."); });
dene("Kolunu sallıyor", function (d) { d.tazeNpc("ayla"); d.konus("ayla"); d.olsun(d.cagri("swingArm"), "npc.swingArm() çağrılmadı."); });
dene("Dünyada konuştun", function (d) { d.olsun((d.k.canlilar || []).length, "Script hazır. Şimdi Ayla'yı araçla dünyaya koy."); d.olsun(d.yapti(/^npc:konus:ayla$/), "Ayla dünyada. Ona sağ tıkla ve cevabını dinle."); });
dene("Dünyadaki Ayla da cevap veriyor", function (d) { d.konus("ayla"); d.olsun(d.gordu("hoş geldin"), "Panel hazır ama dünyadaki Ayla susuyor: onu scripti bağlamadan önce koymuşsun, elinde eski kopya var. Eğil, araçla ona sağ tıkla ki silinsin, sonra yeniden koy ve konuş."); });
```

```yanlis
k.scripts.ayla_selam = "function main(c)\n{\n    var p = c.getSubject();\n    p.send(\"Hoş geldin \" + p.getName());\n    p.swingArm();\n}";
k.npcs.ayla.durumlar["default"].etkilesim = [{ tur: "script", ad: "ayla_selam", fonksiyon: "" }];
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }];
yap("npc:konus:ayla");
```

```yanlis
k.scripts.ayla_selam = "function main(c)\n{\n    var npc = c.getSubject();\n    var p = c.getObject();\n    if (!p || !p.isPlayer()) return;\n\n    p.send(\"§e[\" + npc.getName() + \"] §fHoş geldin \" + p.getName() + \", kılıcın körelmiş.\");\n    npc.swingArm();\n}";
k.canlilar = [{ npc: "ayla", x: 0.5, z: 5.5 }];
yap("npc:konus:ayla");
```

## Panel değişti, Ayla değişmedi
bravo: Kalıp başka, kalıptan çıkan başka. NPC'lerde en çok vakit yediren hatayı şimdiden atlattın.
bolumler: npcs
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc","el","egil","yere"],"esyalar":["mappet:npc_tool",""],"koy":[0.5,5.5],"konum":[0.5,1.5]}

Ayla'ya konuş: cevap yok. Paneli aç, `ayla` kaydına bak: tetikleyici orada, eksiksiz.

Panel bir **kurabiye kalıbı** gibidir. NPC dünyaya konurken kalıbın o anki hali kopyalanır. Kalıbı sonra değiştirirsen eski kurabiyeler aynı kalır.

Buradaki Ayla, tetikleyici eklenmeden önce konmuş. Düzeltmenin iki yolu var:

- **Eskisini sil, yenisini koy.** Yeni gelen kalıbın bugünkü haliyle gelir. Çoğu zaman doğrusu budur.
- **Dünyadakini düzenle.** Araçla ona sağ tıkla, açılan ekranda ayarı ekle. Yalnız o NPC değişir; panele geçmez.

```kurulum
{"scripts": {"ayla_selam": "function main(c)\n{\n    var npc = c.getSubject();\n    var p = c.getObject();\n    if (!p || !p.isPlayer()) return;\n\n    p.send(\"§e[\" + npc.getName() + \"] §fHoş geldin \" + p.getName() + \", kılıcın körelmiş.\");\n    npc.swingArm();\n}"}, "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "etkilesim": [{"tur": "script", "ad": "ayla_selam", "fonksiyon": ""}]}}}}, "arac": {"npc": "ayla", "durum": "default"}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5, "hal": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true}}]}
```

```gorev
Dünyadaki Ayla'yı konuşturana kadar uğraş. Köyde yalnız bir Ayla kalsın, paneldeki kayıt da bozulmasın.
```

```adimlar
1. Araç elindeyken **Eğil**, sonra Ayla'ya sağ tıkla: silinir.
2. Eğilmeyi bırak, yere sağ tıkla: yenisi gelir. Ekranını **Kapat**.
3. **Elinde** kutusundan **Boş**'u seç, Ayla'ya sağ tıkla.
```

```cozum
k.canlilar = [{ no: 2, npc: "ayla", x: 0.5, z: 5.5 }];
yap("arac:sil:ayla"); yap("npc:konus:ayla");
```

```baska
k.canlilar[0].hal.etkilesim = [{ tur: "script", ad: "ayla_selam", fonksiyon: "" }];
yap("arac:duzenle:ayla"); yap("npc:konus:ayla");
```

```ipucu
Silmeyi atlayıp yenisini koyarsan köyde iki Ayla olur. Eski olan hâlâ susar.
```

```denetim
dene("Köyde tek bir Ayla var", function (d) { var n = d.npcler("ayla").length; d.olsun(n, "Ayla silinmiş, yenisi konmamış. Yere sağ tıkla."); d.olsun(n === 1, "Köyde " + n + " Ayla var. Eskisini eğilip araçla sağ tıklayarak sil."); });
dene("Dünyadaki Ayla konuşuyor", function (d) { d.konus("ayla"); d.olsun(d.gordu("hoş geldin"), "Dünyadaki Ayla hâlâ susuyor. Onda tetikleyici yok; paneldeki kaydı değiştirmek onu etkilemez."); });
dene("Paneldeki kayıt yerinde", function (d) { d.olsun(d.npcHal("ayla").etkilesim.length, "Paneldeki kaydın tetikleyicisini silmişsin. Yeni konacak her Ayla susar."); });
dene("Konuşup denedin", function (d) { d.olsun(d.yapti(/^npc:konus:ayla$/), "Şimdi Ayla'ya sağ tıkla ve cevabını gör."); });
```

```yanlis
k.npcs.ayla.durumlar["default"].bak = false;
yap("npc:konus:ayla");
```

```yanlis
k.canlilar.push({ no: 2, npc: "ayla", x: 2.5, z: 5.5 });
yap("npc:konus:ayla");
```

## Adını doğarken söylesin
bravo: Adı başının üstünde yazıyor. Yeni çağrılan her Ayla adıyla gelecek.
bolumler: npcs
ac: npcs/ayla
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc","sohbet"],"esyalar":[],"konum":[0.5,1.5]}

Ayla selam verirken kendine **Mappet NPC** diyor. `ayla` onun **kimliği**: komutların ve panelin kullandığı ad. Oyuncuya görünen ad ayrı bir şeydir ve panelde kutusu yoktur.

Adı doğarken veririz. **NPC başlatma tetikleyicisi** NPC dünyaya ilk kez geldiğinde bir kere çalışır. Kısa işler için script dosyası açmaya gerek yok: bloktaki **Satır içi** kutusunu işaretle, kodu oraya yaz.

```javascript
c.getSubject().setName("§6Demirci Ayla");
```

Yeni bir Ayla çağırmak için araç yerine komut da kullanabilirsin:

```text
/mp npc summon ayla
/mp npc summon ayla default 2 64 6
```

İlki yanına çağırır. İkincisi durum adını ve yeri de söyler: önce `default`, sonra x, y, z.

```kurulum
{"scripts": {"ayla_selam": "function main(c)\n{\n    var npc = c.getSubject();\n    var p = c.getObject();\n    if (!p || !p.isPlayer()) return;\n\n    p.send(\"§e[\" + npc.getName() + \"] §fHoş geldin \" + p.getName() + \", kılıcın körelmiş.\");\n    npc.swingArm();\n}"}, "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "etkilesim": [{"tur": "script", "ad": "ayla_selam", "fonksiyon": ""}]}}}}}
```

```gorev
Ayla'nın başlatma tetikleyicisine adını veren kodu koy. Sonra onu **komutla** çağır ve konuş.
```

```adimlar
1. **Davranış** sekmesinde **NPC başlatma tetikleyicisi**'ni aç, **Script** bloğu ekle.
2. **Satır içi** kutusunu işaretle, `c.getSubject().setName("§6Demirci Ayla");` yaz.
3. **Kapat**. Sohbete `/mp npc summon ayla default 2 64 6` yaz.
4. Başının üstündeki ada bak, sağ tıkla.
```

```cozum
k.npcs.ayla.durumlar["default"].baslatma = [{ tur: "script", satirici: true, kod: "c.getSubject().setName(\"§6Demirci Ayla\");" }];
yap("komut:/mp npc summon ayla default 2 64 6"); yap("npc:konus:ayla");
```

```ipucu
Komut önce çalıştırılıp ad sonra yazıldıysa eski Ayla adsız kalır. Komutu bir kez daha yaz: yeni gelen adıyla gelir.
```

```denetim
dene("Doğan Ayla'nın adı var", function (d) { d.tazeNpc("ayla"); var ad = d.npc("ayla").getName(); d.olsun(ad !== "Mappet NPC", "Yeni gelen Ayla'nın adı hâlâ Mappet NPC. Başlatma tetikleyicisinde setName çağır."); d.olsun(/ayla/i.test(ad), "Ad verilmiş ama içinde Ayla geçmiyor: " + ad); });
dene("Selamında da o ad var", function (d) { d.tazeNpc("ayla"); d.konus("ayla"); d.olsun(d.gordu("ayla") && d.gordu("hoş geldin"), "Selam bozulmuş. Etkileşim tetikleyicisinde ayla_selam kalmalı."); });
dene("Komutla çağırdın", function (d) { d.olsun(d.yapti(/^komut:\/?mp npc summon ayla\b/), "Sohbete /mp npc summon ayla yaz."); });
dene("Konuştun", function (d) { d.olsun(d.yapti(/^npc:konus:ayla$/), "Gelen Ayla'ya sağ tıkla."); });
```

```yanlis
yap("komut:/mp npc summon ayla"); yap("npc:konus:ayla");
```

```yanlis
k.npcs.ayla.durumlar["default"].baslatma = [{ tur: "script", satirici: true, kod: "c.getObject().setName(\"Ayla\");" }];
yap("komut:/mp npc summon ayla"); yap("npc:konus:ayla");
```

## Hangisi panelde, hangisi dünyada?

Bir NPC'yi değiştirmenin yolu, neyi değiştirmek istediğine bağlı. Her işi doğru yere koy.

```gorev
Her işi yapılacağı yere taşı.
```

```tasi
- Bundan sonra gelecek bütün demirciler daha güçlü olsun => Paneldeki kayıt :: Yeni gelen her NPC kalıbın son halini alır.
- Meydandaki tek muhafız başka tarafa baksın => Dünyadaki NPC :: Yalnız o değişecek; araçla ona sağ tıkla.
- Köydeki eski Ayla susuyor, paneldeki kayıt doğru => Dünyadaki NPC :: Sil ve yeniden koy ya da onu düzenle.
- /mp npc summon ile gelenlerin adı yanlış => Paneldeki kayıt :: Komut da kalıptan kopyalar. Adı başlatma tetikleyicisi verir.
```

## Eğil ve sağ tıkla

Elinde NPC aracı var. Eğilip (Shift) Ayla'ya sağ tıklarsan ne olur?

```secenek
- [ ] Ayarları açılır :: Bu, eğilmeden sağ tıklayınca olur.
- [x] Ayla silinir :: Evet. Sorulmaz ve geri alınmaz; kaydı panelde durur, yenisini koyabilirsin.
- [ ] Ayla'nın kopyası çıkar :: Kopya için yere sağ tıklanır.
```

## Kim kime sağ tıkladı?

Ayla'nın etkileşim tetikleyicisinde bir script çalışıyor. Bu scriptte `c.getSubject()` kimdir?

```secenek
- [x] Konuşulan NPC :: Evet. Tetikleyici NPC'nindir, işin sahibi de odur.
- [ ] Sağ tıklayan oyuncu :: Oyuncu burada c.getObject() ile alınır.
- [ ] En yakındaki oyuncu :: Hayır. Mappet yakınlığa bakmaz; tıklayan bellidir.
```

## Zor hali: gece uyuyan Ayla
bravo: Aynı Ayla, iki hal. Aynı yöntemle hasta, kızgın ya da bayramlık bir Ayla da yaparsın.
bolumler: npcs
ac: npcs/ayla
ortam: {"dunya":"demirci","kip":1,"kontrol":["npc","sohbet","gece","gun"],"konum":[0.5,1.5]}

Bir NPC'nin birden çok **durumu** olabilir. Her durum başlı başına bir ayar takımıdır: görünüm, can, davranış, tetikleyiciler. Şimdiye kadar hep `default` durumunu doldurdun.

Üstteki **Durum: default** düğmesi durum listesini açar. **Bu durumu kopyala** ile başlamak kolaydır: dolu gelir, yalnız farkı değiştirirsin.

Dünyadaki NPC'yi başka duruma geçiren komut:

```text
/mp npc state @e[type=mappet:npc,mpid=ayla,c=1] gece
```

Köşeli parantezin içi kimi istediğini anlatır: türü NPC, kimliği `ayla`, en yakındaki **1** tane.

```kurulum
{"scripts": {"ayla_selam": "function main(c)\n{\n    var npc = c.getSubject();\n    var p = c.getObject();\n    if (!p || !p.isPlayer()) return;\n\n    p.send(\"§e[\" + npc.getName() + \"] §fHoş geldin \" + p.getName() + \", kılıcın körelmiş.\");\n    npc.swingArm();\n}"}, "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "etkilesim": [{"tur": "script", "ad": "ayla_selam", "fonksiyon": ""}], "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}]}
```

```gorev
Ayla'ya `gece` adında ikinci bir durum ekle. Bu durumda oyuncuya **bakmasın** ve konuşunca **"Zzz"** yazsın. Sonra dünyadaki Ayla'yı komutla geceye geçir.
```

```adimlar
1. **Durum: default** düğmesine bas, **Bu durumu kopyala**, ad olarak `gece` yaz.
2. **Davranış** sekmesinde **Oyuncuya bak** işaretini kaldır.
3. Etkileşim tetikleyicisindeki bloğu satır içi yap: `c.getObject().send("§7Zzz...");`
4. **Kapat**, sohbete `/mp npc state @e[type=mappet:npc,mpid=ayla,c=1] gece` yaz.
5. Ayla'ya sağ tıkla.
```

```cozum
k.npcs.ayla.durumlar.gece = { morph: "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", yenilmez: true, bak: false, etkilesim: [{ tur: "script", satirici: true, kod: "c.getObject().send(\"§7Zzz...\");" }] };
yap("komut:/mp npc state @e[type=mappet:npc,mpid=ayla,c=1] gece"); yap("npc:konus:ayla");
```

```ipucu
Durum değişince adı kaybolmaz: ad NPC'nin kendisinde durur. Can da kaybolmaz; ne kadar doluysa yeni durumda o kadar dolu kalır.
```

```denetim
dene("gece durumu var ve default yerinde", function (d) { var l = d.k.npcs.ayla.durumlar; d.olsun(l.gece, "ayla kaydında gece adlı bir durum yok. Durum düğmesini aç."); d.olsun(l["default"], "default durumu kaldırılmış. Araç ve komut onu arar."); d.olsun(l["default"].bak, "default durumunu değiştirmişsin. Gündüz Ayla yine oyuncuya bakmalı."); });
dene("Gece bakmıyor ve görünüyor", function (d) { var h = d.npcHal("ayla", "gece"); d.olsun(!h.bak, "gece durumunda Oyuncuya bak hâlâ işaretli."); d.olsun(h.morph, "gece durumunun görünümü boş: Ayla geceleri yok olur. Kopyalayarak başlarsan görünüm de gelir."); });
dene("Komut Ayla'yı geceye geçiriyor", function (d) { d.komutlar(); d.olsun(d.npc("ayla"), "Dünyada Ayla kalmamış."); d.olsun(d.npc("ayla").getNpcState() === "gece", "Dünyadaki Ayla hâlâ " + d.npc("ayla").getNpcState() + " durumunda. /mp npc state komutunu yaz."); d.konus("ayla"); d.olsun(d.gordu("zzz"), "Geceye geçti ama konuşunca Zzz yazmıyor."); });
```

```yanlis
k.npcs.ayla.durumlar.gece = {};
yap("komut:/mp npc state @e[type=mappet:npc,mpid=ayla,c=1] gece");
```

```yanlis
k.npcs.ayla.durumlar["default"].bak = false;
```

## Kendi oyununda yap

Buradaki panel Mappet'in küçük bir kopyası. Şimdi aynısını kendi dünyanda kur.

```liste
- `=` tuşuyla paneli aç, NPC'ler bölümüne gir, `ayla` kaydını oluştur :: Görünüm seçicide Blockbuster'ın insan modelleri de çıkar; istediğin modeli seç.
- Yaratıcı envanterinden NPC aracını al, havaya sağ tıklayıp ayla'yı seç, yere koy :: Yerde yalnız gölge görüyorsan görünüm boştur.
- Etkileşim tetikleyicisine selam scriptini bağla, Ayla'yı silip yeniden koy, konuş :: Eski Ayla eski ayarıyla kalır; bunu bir kez gözünle gör.
- `/mp npc summon ayla` ile ikincisini çağır, sonra `/mp npc despawn @e[type=mappet:npc,c=1]` ile en yakındakini kaldır :: Komut sana en yakın NPC'yi seçer; yanında başka NPC varken dikkat et.
```

## Son

Ayla demirhanede. Kalıbı panelde, kendisi dünyada; adını doğarken alıyor, konuşunca seni tanıyor.

Sıradaki derste yerinde durmayan bir NPC var: devriye gezen, düşmanı görünce koşan bir muhafız.
