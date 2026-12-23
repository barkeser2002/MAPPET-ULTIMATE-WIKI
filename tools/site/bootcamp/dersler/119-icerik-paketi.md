# İçerik paketi
slug: icerik-paketi
seviye: zor
bolum: Sunucuya çıkış
sure: 14
simge: shulker_box
ozet: Görevlerini, NPC'lerini ve scriptlerini tek zip yapıp başka dünyaya kur. Neyin taşınmadığını da önceden bil.
hedef: Demirci görev setini paketleyip boş bir dünyaya kuracak, eksik kalanı bulacak ve kurulumu bir scripte yaptıracaksın.

Taşınıyorsun. Kolilere tabakları, kitapları, giysileri koyarsın. Ama musluk ayarı, komşunun adı, kapının hangi tarafa açıldığı kolide değildir.

Mappet'in kolisi **içerik paketidir**: bir komut görevlerini, diyaloglarını, NPC'lerini, scriptlerini tek zip yapar. Kolide olmayanları bilen, yeni evde ilk gece karanlıkta kalmaz.

## Paketle
bravo: Tek komut, tek zip. İçinde yalnız seçtiğin türler var.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Paket sunucu konsolundan yapılır. Oyundaki sohbetten yazılmaz; op olsan da "yalnızca sunucu konsolunda çalışır" cevabını alırsın.

```text
mp pack export demirci                       bütün türler
mp pack export demirci quests dialogues      yalnız bu iki tür
```

Türler: `quests chains dialogues events functions npcs factions crafting data huds uis scripts`. Zip `world/mappet-packs/demirci.zip` olur.

Tuzak: seçim **tür** türündendir, tek tek dosya seçilmez. `quests` yazarsan bütün görevler girer, yarım kalmış denemelerin de. Paketten önce içeriği temizle ya da yalnız gereken türleri yaz.

Demirci setinde bir NPC, bir diyalog, bir görev, bir üretim masası ve bir script var. `factions` ve `events` klasörlerinde yarım kalmış denemeler duruyor.

```kurulum
{"scripts": {}, "sunucu": {"kaynak": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/mappet/quests/demir_getir.json": {"ic": {"baslik": "Demir getir", "oyku": "Demirciye demir topla.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "iron_sword", "n": 1}], "kabul": [], "red": [], "bitti": []}, "gun": "dün"}, "world/mappet/dialogues/demirci.json": {"ic": {"kapanir": true, "kapanis": [], "ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "Ne istersin?", "ses": "mp.sounds:ors"}], "bag": []}, "gun": "dün"}, "world/mappet/npcs/demirci.json": {"ic": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true, "etkilesim": [{"tur": "script", "siklik": 1, "ad": "demirci", "fonksiyon": "", "satirici": false, "kod": ""}]}}}, "gun": "dün"}, "world/mappet/crafting/ors.json": {"ic": {"baslik": "Örs", "eylem": "", "tarif": [{"baslik": "Kova", "girdi": [{"id": "iron_ingot", "n": 3}], "cikti": [{"id": "bucket", "n": 1}]}]}, "gun": "dün"}, "world/mappet/scripts/demirci.js": {"ic": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n", "gun": "dün"}, "world/mappet/scripts/demirci.json": {"ic": {"benzersiz": true}, "gun": "dün"}, "world/mappet/factions/eski_deneme.json": {"ic": {"baslik": "yarım kaldı"}, "gun": "dün"}, "world/mappet/events/eski_deneme.json": {"ic": {"ana": null, "dugum": [], "bag": []}, "gun": "dün"}, "world/mappet/states.json": {"ic": {"demirci_acik": 1, "demirci_puan": 84}, "gun": "dün"}, "world/mappet/settings.json": {"ic": {"player_login": "demirci_selam"}, "gun": "dün"}, "world/mappet/script_data/demirci.json": {"ic": {"son_siparis": "kova"}, "gun": "dün"}, "world/mappet/audio/ors.ogg": {"boy": 1, "gun": "dün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true}}}
```

```gorev
`demirci` adında bir paket yap. Setin beş türü de girsin, yarım denemeler girmesin. Türler: `npcs dialogues quests crafting scripts`.
```

```adimlar
1. `world/mappet` klasörünü gez: hangi türler demirciye ait?
2. Konsola `mp pack export demirci` yaz, arkasına gereken türleri ekle.
3. `world/mappet-packs/demirci.zip` dosyasını aç ve içine bak.
```

```cozum
yap("sunucu:kaynak:konsol:mp pack export demirci npcs dialogues quests crafting scripts");
```

```ipucu
Klasörlerin adları türlerin adıdır. Üretim masaları `crafting` klasöründedir.
```

```denetim
function z(d) { var p = d.dosya("kaynak", "world/mappet-packs/demirci.zip"); d.olsun(p, "world/mappet-packs/demirci.zip yok. Konsola mp pack export demirci ... yaz."); return p.zip; }
dene("Set eksiksiz", function (d) { var p = z(d), e = [["npcs/demirci.json", "npcs"], ["dialogues/demirci.json", "dialogues"], ["quests/demir_getir.json", "quests"], ["crafting/ors.json", "crafting"], ["scripts/demirci.js", "scripts"]].filter(function (x) { return p[x[0]] === undefined; }).map(function (x) { return x[1]; }); d.olsun(!e.length, "Pakette eksik tür var: " + e.join(", ") + "."); });
dene("Yarım denemeler dışarıda", function (d) { var p = z(d), f = Object.keys(p).filter(function (y) { return /eski_deneme/.test(y); }); d.olsun(!f.length, "Pakete girmiş: " + f.join(", ") + ". Tür yazmazsan hepsi girer."); });
```

```baska
yap("sunucu:kaynak:sil:world/mappet/factions/eski_deneme.json");
yap("sunucu:kaynak:sil:world/mappet/events/eski_deneme.json");
yap("sunucu:kaynak:konsol:mp pack export demirci");
```

```yanlis
yap("sunucu:kaynak:konsol:mp pack export demirci");
```

```yanlis
yap("sunucu:kaynak:konsol:mp pack export demirci npcs dialogues quests");
```

```yanlis
yap("sunucu:kaynak:konsol:mp pack export demirci-seti npcs dialogues quests crafting scripts");
```

## Kolide ne yok?
bravo: Pakete girmeyen her satır, kurulum notunda bir satırdır.

Paket **içeriği** taşır, **geçmişi** ve **ayarları** taşımaz. Bu bilerek böyledir: başka birinin defterini kendi dünyana dökmek istemezsin.

Tuzak: "Bende çalışıyor, onda neden çalışmıyor?" sorusunun cevabı çoğu zaman bir state'tir. Senin dünyanda `demirci_acik` 1'dir çünkü geçen ay bir komutla sen yazdın. Yeni dünyada o satır yoktur.

```gorev
Pakete giren ve girmeyen parçaları ayır.
```

```tasi
- Diyalog => Pakete girer :: dialogues klasörü.
- demirci_acik = 1 => Pakete girmez :: State. Kurulumdan sonra yazılması gerekir.
- Script ve script ayarları => Pakete girer :: scripts klasöründeki .js ve .json dosyaları.
- Örs sesi ve dokular => Pakete girmez :: Ses ve doku dosyalarını ayrıca kopyalarsın.
- Üretim masası => Pakete girer :: crafting klasörü.
- Script deposu => Pakete girmez :: script_data klasörü bir içerik türü değildir.
- Sunucu ayarlarındaki giriş tetikleyicisi => Pakete girmez :: settings.json. Yeni dünyada elle bağlanır.
- Meydanda duran demirci => Pakete girmez :: NPC'nin kaydı girer, dünyadaki kendisi girmez. Bloklar ve bölgeler de dünyaya aittir.
```

## Görev: boş dünyaya kur
bravo: Kurulum tamam ama demirci suskun. Kaynak dünyanda bunu asla görmezdin, çünkü orada ocak zaten yanıyor.
bolumler: scripts, quests
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

İki sunucun var: `yeni` boş, `kaynak` setin yapıldığı yer. Sıra şu:

1. Zip'i `yeni` sunucusunun `world/mappet-packs` klasörüne koy.
2. `yeni` konsolunda `mp pack import demirci` yaz.
3. Gelen scripti oku ve onayla: `mp security approve demirci`

İçe alınan script **onaysız** gelir; Mappet onu tanımaz. `log` kipinde çalışır ve uyarı yazar, `enforce` kipinde onaylanana kadar çalışmaz.

Paketi kurmak "bitti" demek değildir. Kurduktan sonra mutlaka **dene**.

```kurulum
{"scripts": {}, "quests": {}, "guvenlik": {"ben": "Kaptan", "opler": ["Kaptan"], "acik": false, "onay": {}}, "sunucu": {"yeni": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/mappet-packs": {"klasor": true}, "world/level.dat": {"boy": 1, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true}, "kaynak": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/mappet/quests/demir_getir.json": {"ic": {"baslik": "Demir getir", "oyku": "Demirciye demir topla.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "iron_sword", "n": 1}], "kabul": [], "red": [], "bitti": []}, "gun": "dün"}, "world/mappet/dialogues/demirci.json": {"ic": {"kapanir": true, "kapanis": [], "ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "Ne istersin?", "ses": "mp.sounds:ors"}], "bag": []}, "gun": "dün"}, "world/mappet/npcs/demirci.json": {"ic": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true, "etkilesim": [{"tur": "script", "siklik": 1, "ad": "demirci", "fonksiyon": "", "satirici": false, "kod": ""}]}}}, "gun": "dün"}, "world/mappet/crafting/ors.json": {"ic": {"baslik": "Örs", "eylem": "", "tarif": [{"baslik": "Kova", "girdi": [{"id": "iron_ingot", "n": 3}], "cikti": [{"id": "bucket", "n": 1}]}]}, "gun": "dün"}, "world/mappet/scripts/demirci.js": {"ic": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n", "gun": "dün"}, "world/mappet/scripts/demirci.json": {"ic": {"benzersiz": true}, "gun": "dün"}, "world/mappet/factions/eski_deneme.json": {"ic": {"baslik": "yarım kaldı"}, "gun": "dün"}, "world/mappet/events/eski_deneme.json": {"ic": {"ana": null, "dugum": [], "bag": []}, "gun": "dün"}, "world/mappet/states.json": {"ic": {"demirci_acik": 1, "demirci_puan": 84}, "gun": "dün"}, "world/mappet/settings.json": {"ic": {"player_login": "demirci_selam"}, "gun": "dün"}, "world/mappet/script_data/demirci.json": {"ic": {"son_siparis": "kova"}, "gun": "dün"}, "world/mappet/audio/ors.ogg": {"boy": 1, "gun": "dün"}, "world/mappet-packs/demirci.zip": {"zip": {"pack.json": {"format": 1, "types": ["npcs", "dialogues", "quests", "crafting", "scripts"]}, "npcs/demirci.json": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true, "etkilesim": [{"tur": "script", "siklik": 1, "ad": "demirci", "fonksiyon": "", "satirici": false, "kod": ""}]}}}, "dialogues/demirci.json": {"kapanir": true, "kapanis": [], "ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "Ne istersin?", "ses": "mp.sounds:ors"}], "bag": []}, "quests/demir_getir.json": {"baslik": "Demir getir", "oyku": "Demirciye demir topla.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "iron_sword", "n": 1}], "kabul": [], "red": [], "bitti": []}, "crafting/ors.json": {"baslik": "Örs", "eylem": "", "tarif": [{"baslik": "Kova", "girdi": [{"id": "iron_ingot", "n": 3}], "cikti": [{"id": "bucket", "n": 1}]}]}, "scripts/demirci.js": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n", "scripts/demirci.json": {"benzersiz": true}}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true}}}
```

```gorev
Paketi `yeni` sunucusuna kur, scripti onayla, sonra oyunda `demirci` scriptini çalıştırıp ne dediğini oku.
```

```adimlar
1. `kaynak` sunucusunda `world/mappet-packs/demirci.zip` dosyasını seç, **Kopyala**.
2. `yeni` sunucusuna geç, `world/mappet-packs` içine **Buraya yapıştır**.
3. `yeni` konsoluna `mp pack import demirci`, sonra `mp security approve demirci` yaz.
4. Kapat, **Paneli aç ( = )**, **Scriptler**, `demirci`, **Çalıştır**. Paneli kapatıp sohbeti oku.
```

```cozum
yap("sunucu:kaynak:kopyala:world/mappet-packs/demirci.zip>yeni!world/mappet-packs/demirci.zip");
yap("sunucu:yeni:konsol:mp pack import demirci");
yap("sunucu:yeni:konsol:mp security approve demirci");
yap("calistir:demirci");
```

```ipucu
Konsolun başlığında hangi sunucuda olduğun yazar. İçe alma komutu paketi **kurulacak** sunucuda verilir.
```

```denetim
dene("İçerik yeni dünyada", function (d) { d.olsun(d.dosya("yeni", "world/mappet-packs/demirci.zip"), "Zip daha yeni sunucusunun world/mappet-packs klasöründe değil."); d.olsun((d.k.quests || {}).demir_getir && (d.k.scripts || {}).demirci, "Zip yerinde ama içeri alınmamış. yeni konsoluna: mp pack import demirci"); });
dene("Script onaylı", function (d) { d.olsun(d.butunluk("demirci") === "APPROVED", "demirci scripti onaysız. Okuduktan sonra konsola: mp security approve demirci"); });
dene("Denedin", function (d) { d.olsun(d.yapti(/^(calistir|f6|komut:.*script exec.*):?.*demirci/), "Kurulumu denemedin. Scriptler bölümünde demirci scriptini çalıştır ve ne dediğini oku."); });
```

```baska
yap("sunucu:kaynak:kopyala:world/mappet-packs/demirci.zip>yeni!world/mappet-packs/demirci.zip");
yap("sunucu:yeni:konsol:mp pack import demirci");
yap("sunucu:yeni:konsol:mp security approve all");
yap("komut:/mp script exec @p demirci");
```

```yanlis
yap("sunucu:kaynak:konsol:mp pack import demirci");
yap("sunucu:kaynak:konsol:mp security approve demirci");
```

```yanlis
yap("sunucu:kaynak:kopyala:world/mappet-packs/demirci.zip>yeni!world/mappet-packs/demirci.zip");
yap("sunucu:yeni:konsol:mp pack import demirci");
yap("calistir:demirci");
```

```yanlis
yap("sunucu:kaynak:kopyala:world/mappet-packs/demirci.zip>yeni!world/mappet-packs/demirci.zip");
yap("sunucu:yeni:konsol:mp security approve demirci");
yap("calistir:demirci");
```

## Bağımlılık listesi

Demirci "Ocak daha yanmıyor" dedi. Paket sağlam, eksik olan **bağımlılık**: paketin çalışmak için dışarıdan istediği şey. Pakete bir `OKU.txt` ekleyen kişi bunu bir kez yazar; yazmayan kişi her kuranın sorusuna ayrı ayrı cevap verir.

Aynı yazıya bir de **sürüm notu** koy: paketin sürümü, ne değişti, hangi dosyalar etkilendi, kuran ne yapmalı.

```gorev
Demirci paketinin her ihtiyacını doğru başlığın altına koy.
```

```tasi
- Mappet, McLib, Metamorph => Önceden kurulu olmalı :: Paket yalnız içeriktir, mod taşımaz.
- ors.ogg ses dosyası => Elle kopyalanacak :: world/mappet/audio klasörüne. Yoksa örs sessiz çalışır ve kimse nedenini bilmez.
- demirci_acik ve demirci_istek => Kurulum scripti yazacak :: Başlangıç state'leri. Az sonra scriptini yazacaksın.
- Meydandaki demirci => Panelde elle kurulacak :: NPC aracıyla yerine konur. Yerin neresi olduğunu da yaz.
- "Sürüm 2: istek sayısı artık state'ten okunuyor" => Sürüm notu :: Kuran kişi eskiden kurduysa ne değişeceğini buradan bilir.
- Girişte çalışan tetikleyici => Panelde elle kurulacak :: Sunucu ayarları pakete girmez: hangi olay, hangi script, tek tek yaz.
```

## Ad çakışması
bravo: İkisi de yaşıyor: seninki kendi adıyla, paketinki kendi adıyla. Bundan sonra paketlerindeki her ada önek koy.
bolumler: quests, scripts
ortam: {"kontrol": ["sunucu"]}

Paketin 2. sürümü geldi, kurdun. Konsol "zaten olan 4 dosya **korundu**" diyor. Yani demirci scripti hâlâ eski sürüm.

- `overwrite` yazmazsan: var olan dosyaya dokunulmaz, yalnız yeniler gelir.
- `overwrite` yazarsan: aynı adlı her dosya **pakettekiyle değişir**. Birleştirme yoktur.

Senin dünyanda `hosgeldin` adında bir görev var: kasabaya hoş geldin görevi. Pakette de `hosgeldin` var, ama o demircininki. Üzerine yazarsan seninki gider.

Tuzak: çakışma sessizdir. Hiçbir komut "bu iki dosya farklı şeyler" demez. Bu yüzden paket yapan herkes adlarına önek koymalı: `demirci_hosgeldin`.

```kurulum
{"quests": {"hosgeldin": {"baslik": "Kasabaya hoş geldin", "oyku": "Belediyeye uğra, anahtarını al.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 1}], "oduller": [{"id": "bread", "n": 6}], "kabul": [], "red": [], "bitti": []}, "demir_getir": {"baslik": "Demir getir", "oyku": "Demirciye demir topla.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "iron_sword", "n": 1}], "kabul": [], "red": [], "bitti": []}}, "scripts": {"demirci": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n"}, "guvenlik": {"ben": "Kaptan", "opler": ["Kaptan"], "acik": false}, "sunucu": {"yeni": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/mappet-packs/demirci.zip": {"zip": {"pack.json": {"format": 1, "types": ["npcs", "dialogues", "quests", "crafting", "scripts"]}, "npcs/demirci.json": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true, "etkilesim": [{"tur": "script", "siklik": 1, "ad": "demirci", "fonksiyon": "", "satirici": false, "kod": ""}]}}}, "dialogues/demirci.json": {"kapanir": true, "kapanis": [], "ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "Ne istersin?", "ses": "mp.sounds:ors"}], "bag": []}, "quests/demir_getir.json": {"baslik": "Demir getir", "oyku": "Demirciye demir topla.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "iron_sword", "n": 1}], "kabul": [], "red": [], "bitti": []}, "crafting/ors.json": {"baslik": "Örs", "eylem": "", "tarif": [{"baslik": "Kova", "girdi": [{"id": "iron_ingot", "n": 3}], "cikti": [{"id": "bucket", "n": 1}]}]}, "scripts/demirci.js": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    p.send(\"§eDemirci: Bana \" + dunya.getNumber(\"demirci_istek\") + \" demir getir.\");\n}\n", "scripts/demirci.json": {"benzersiz": true}, "quests/hosgeldin.json": {"baslik": "Demirciye hoş geldin", "oyku": "Ocağın başına git.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 1}], "oduller": [{"id": "coal", "n": 4}], "kabul": [], "red": [], "bitti": []}}, "gun": "bugün"}, "world/mappet/npcs/demirci.json": {"ic": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true, "etkilesim": [{"tur": "script", "siklik": 1, "ad": "demirci", "fonksiyon": "", "satirici": false, "kod": ""}]}}}, "gun": "dün"}, "world/mappet/dialogues/demirci.json": {"ic": {"kapanir": true, "kapanis": [], "ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "Ne istersin?", "ses": "mp.sounds:ors"}], "bag": []}, "gun": "dün"}, "world/mappet/crafting/ors.json": {"ic": {"baslik": "Örs", "eylem": "", "tarif": [{"baslik": "Kova", "girdi": [{"id": "iron_ingot", "n": 3}], "cikti": [{"id": "bucket", "n": 1}]}]}, "gun": "dün"}, "world/mappet/scripts/demirci.json": {"ic": {"benzersiz": true}, "gun": "dün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "> mp pack import demirci", "3 dosya içe aktarıldı; zaten olan 4 dosya korundu, 0 reddedildi; 0 script onay bekliyor ve yeniden yüklendi."], "yedeksiz": true}}}
```

```gorev
Kendi görevini `kasaba_hosgeldin` adıyla sakla, sonra paketi üzerine yazarak kur (`import` komutunun sonuna `overwrite`) ve değişen scripti onayla.
```

```adimlar
1. Panelde **Görevler** bölümünde `hosgeldin` görevini aç: bu senin kasaba görevin.
2. **Yeniden adlandır**: `kasaba_hosgeldin`. Paneli kapat.
3. **Sunucu bilgisayarı**, konsola `mp pack import demirci overwrite` yaz.
4. Değişen scripti onayla. Panelde iki göreve de bak.
```

```cozum
k.quests.kasaba_hosgeldin = k.quests.hosgeldin;
delete k.quests.hosgeldin;
yap("sunucu:yeni:konsol:mp pack import demirci overwrite");
yap("sunucu:yeni:konsol:mp security approve demirci");
```

```ipucu
Önce ad, sonra içe alma. Tersini yaptıysan **Baştan kur**; gerçek hayatta ise bir önceki derste öğrendiğin yedeğe dönerdin.
```

```denetim
dene("Kasaba görevin duruyor", function (d) { var q = d.k.quests || {}, l = Object.keys(q).filter(function (a) { return q[a].baslik === "Kasabaya hoş geldin"; }); d.olsun(l.length, "Kasabaya hoş geldin görevi hiçbir adla kalmamış. Üzerine yazmadan önce adını değiştir."); d.olsun(l[0] === "kasaba_hosgeldin", "Görevin adı " + l[0] + "; istenen ad kasaba_hosgeldin."); });
dene("Paketin görevi geldi", function (d) { var q = (d.k.quests || {}).hosgeldin; d.olsun(q && q.baslik === "Demirciye hoş geldin", "hosgeldin adında paketin görevi yok. İçe almayı ad değiştikten sonra yap."); });
dene("Script 2. sürüm ve onaylı", function (d) { d.olsun(/demirci_istek/.test(d.k.scripts.demirci || ""), "demirci scripti hâlâ 1. sürüm. overwrite yazılmazsa var olan dosya korunur."); d.olsun(d.butunluk("demirci") === "APPROVED", "demirci değişti ama onaylanmadı. Konsola: mp security approve demirci"); });
```

```baska
yap("sunucu:yeni:adlandir:world/mappet/quests/hosgeldin.json>world/mappet/quests/kasaba_hosgeldin.json");
yap("sunucu:yeni:konsol:mp pack import demirci overwrite");
yap("sunucu:yeni:konsol:mp security approve demirci");
```

```yanlis
yap("sunucu:yeni:konsol:mp pack import demirci overwrite");
yap("sunucu:yeni:konsol:mp security approve demirci");
```

```yanlis
k.quests.kasaba_hosgeldin = k.quests.hosgeldin;
delete k.quests.hosgeldin;
yap("sunucu:yeni:konsol:mp pack import demirci");
```

```yanlis
k.quests.kasaba_hosgeldin = k.quests.hosgeldin;
delete k.quests.hosgeldin;
yap("sunucu:yeni:konsol:mp pack import demirci overwrite");
```

## Kim kurabilir?

Bir arkadaşın sana `demirci.zip` yolladı. Sunucunda op yetkin var ama sunucu bilgisayarına ve konsola erişimin yok.

Paketi kurabilir misin?

```secenek
- [x] Hayır. Paketi yalnız sunucu konsoluna erişen kişi kurar. :: Paket kod taşır. Kod koyma kararı, sunucunun bilgisayarını yöneten kişinindir. Zip'i klasöre koymak da zaten o bilgisayara erişim ister.
- [ ] Evet, op olmak yeter. :: Oyundan yazınca "Bu komut yalnızca sunucu konsolunda çalışır" cevabı gelir.
- [ ] Evet, güvenlik panelinde Scriptler iznim varsa. :: Panel izinleri paneldeki bölümler içindir. Paket komutu konsola bağlıdır.
```

## Zor hali: kurulum scripti
bravo: İlk kurulumda her şeyi yazıyor, ikinci kez çalışınca hiçbir şeyi bozmuyor.
ortam: {"taze": "kod", "scriptAd": "demirci_kur", "defterGoster": true, "sunucuDefter": {"demirci_istek": 8, "demirci_surum": 1}}

Bağımlılık listesindeki state'leri kuran kişiye elle yazdırma. Pakete bir **kurulum scripti** koy, kuran kişi konsoldan bir kez çalıştırsın:

```text
mp script exec ~ demirci_kur
```

Bu sayfada aynı işi **Çalıştır** yapar. `~` sunucu demektir: ortada oyuncu yoktur, **`c.getSubject()` null gelir**. Haber vermek için `mappet.getLogger().info(...)` kullan.

Script birden çok kez çalışabilmeli. Sunucu sahibi `demirci_istek` değerini 8 yapmışsa, paketin yeni sürümünü kurunca 5'e dönmemeli. Kural: **yoksa yaz, varsa dokunma**. Yalnız sürüm satırı her seferinde güncellenir.

Tuzak: `if (!defter.getNumber("demirci_acik"))` diye sorma. Sahibi ocağı bilerek 0 yapmış olabilir; 0 da bir değerdir. `has` ile sor.

```gorev
`demirci_acik` yoksa 1, `demirci_istek` yoksa 5 yaz. `demirci_surum` her zaman 2 olsun. Script oyuncusuz çalışsın ve günlüğe `Demirci kuruldu, sürüm 2` yazsın.
```

```baslangic
function main(c)
{
    var defter = c.getServer().getStates();

    // başlangıç değerleri
}
```

```cozum
var ILK = { demirci_acik: 1, demirci_istek: 5 },
    SURUM = 2;

function main(c)
{
    var defter = c.getServer().getStates();

    for (var ad in ILK)
    {
        if (!defter.has(ad)) defter.setNumber(ad, ILK[ad]);
    }

    defter.setNumber("demirci_surum", SURUM);
    mappet.getLogger().info("Demirci kuruldu, sürüm " + SURUM);
}
```

```ipucu
`defter.has("demirci_acik")` satır varsa true verir, değeri 0 olsa bile.
```

```ipucu
Birden çok satır varsa bir nesnede topla: `{ demirci_acik: 1, demirci_istek: 5 }`, sonra `for (var ad in ILK)` ile gez.
```

```denetim
dene("Boş dünyayı kuruyor", function (d) { d.konsol(); d.olsun(d.puan("demirci_acik", true) === 1 && d.puan("demirci_istek", true) === 5, "Boş dünyada demirci_acik = " + d.puan("demirci_acik", true) + ", demirci_istek = " + d.puan("demirci_istek", true) + "; 1 ve 5 olmalı."); }, { sunucuDefter: {} });
dene("Sahibin ayarını bozmuyor", function (d) { d.konsol(); d.konsol(); d.olsun(d.puan("demirci_istek", true) === 8, "Sunucu sahibi demirci_istek değerini 8 yapmıştı, kurulum onu " + d.puan("demirci_istek", true) + " yaptı."); d.olsun(d.puan("demirci_acik", true) === 0, "Sahibi ocağı bilerek kapatmıştı (0), kurulum yeniden açtı. 0 da bir değerdir; has ile sor."); }, { sunucuDefter: { demirci_acik: 0, demirci_istek: 8, demirci_surum: 1 } });
dene("Sürüm yazılıyor", function (d) { d.konsol(); d.olsun(d.puan("demirci_surum", true) === 2, "demirci_surum " + d.puan("demirci_surum", true) + " kaldı, 2 olmalı."); }, { sunucuDefter: { demirci_acik: 1, demirci_istek: 5, demirci_surum: 1 } });
dene("Günlüğe haber veriyor", function (d) { d.konsol(); d.olsun(d.kayit("info").some(function (y) { return /Demirci kuruldu, sürüm 2/.test(y); }), "Günlükte 'Demirci kuruldu, sürüm 2' satırı yok."); });
```

```baska
function yoksa(defter, ad, deger)
{
    if (defter.has(ad)) return;

    defter.setNumber(ad, deger);
}

function main(c)
{
    var d = c.getServer().getStates();

    yoksa(d, "demirci_acik", 1);
    yoksa(d, "demirci_istek", 5);
    d.setNumber("demirci_surum", 2);
    mappet.getLogger().info("Demirci kuruldu, sürüm 2");
}
```

```yanlis
function main(c)
{
    var defter = c.getServer().getStates();

    defter.setNumber("demirci_acik", 1);
    defter.setNumber("demirci_istek", 5);
    defter.setNumber("demirci_surum", 2);
    mappet.getLogger().info("Demirci kuruldu, sürüm 2");
}
```

```yanlis
function main(c)
{
    var defter = c.getServer().getStates();

    if (!defter.getNumber("demirci_acik")) defter.setNumber("demirci_acik", 1);
    if (!defter.getNumber("demirci_istek")) defter.setNumber("demirci_istek", 5);

    defter.setNumber("demirci_surum", 2);
    mappet.getLogger().info("Demirci kuruldu, sürüm 2");
}
```

```yanlis
function main(c)
{
    var defter = c.getServer().getStates();

    if (!defter.has("demirci_acik")) defter.setNumber("demirci_acik", 1);
    if (!defter.has("demirci_istek")) defter.setNumber("demirci_istek", 5);

    defter.setNumber("demirci_surum", 2);
    c.getSubject().send("Demirci kuruldu, sürüm 2");
}
```

## Kendi oyununda yap

Kendi görev setinle dene. İki dünya yeter: biri setin yapıldığı dünya, biri bomboş yeni bir dünya. Komutlar sunucu konsolundan yazılır; bunun için deneme sunucun yoksa bir sonraki ders onu kuruyor.

```liste
- Setindeki her adın başına önek koy: `koy_bekci`, `koy_hosgeldin`. :: Script adlarının önüne de. Scriptlerin içindeki görev ve state adlarını değiştirmeyi unutma.
- `mp pack export <ad> <türler>` yaz ve zip'in içini aç. :: Aradığın dosya yoksa o türü yazmamışsındır.
- Boş dünyaya kur, script onayla, kurulum scriptini çalıştır. :: `mp script exec ~ <ad>_kur`
- Setini baştan sona **yeni bir oyuncu** gibi oyna. Takıldığın her yeri bağımlılık listesine yaz. :: Eksik ses, boş doku ve konmamış NPC ancak böyle görünür.
- Sürüm notunu yaz: sürüm, ne değişti, kuran ne yapmalı. :: Üç satır yeter.
```

## Son
- `/mp pack` içeriği taşır; state, depo, ayar, ses, doku ve dünyadaki NPC'ler taşınmaz.
- `overwrite` yazılmazsa eskisi kalır, yazılırsa aynı adlı her şey değişir. Önek kullan.
- Gelen script onaysızdır: oku, onayla.
- Başlangıç değerlerini kurulum scripti yazsın: yoksa yaz, varsa dokunma.

Sıradaki ders **Gerçek sunucuya kur**: paketi koyacağın sunucuyu boş bir klasörden açacaksın.
