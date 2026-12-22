# Loglar, REPL ve editörün araçları
slug: loglar-ve-repl
seviye: zor
bolum: Hata ayıklama yöntemi
sure: 13
simge: command_block
ozet: Oyuncu "çalışmadı" der, sunucu ise nedenini yazmıştır. Loglar panelini, REPL konsolunu ve editörün araçlarını kullan.
hedef: Loglar panelinde bozuk scripti ve satırını bulacak, REPL ile çalışan sunucuya tek satırlık sorular soracaksın.

Sabah sunucuya girdin. Bir oyuncu yazmış: "Dün gece bir şey bozuldu." Hangi script? Hangi satır? Oyuncu bilmiyor, sen de uyuyordun. **Sunucu biliyor**, çünkü hepsini yazdı.

Bu derste dört araç var: **Loglar** paneli (geçmişi okur), `/mp script errors` (sayar), **REPL** (şu ana soru sorar) ve script editörünün kendi araçları.

## Kalabalığı süz
bravo: Yirmi satırdan dördü kaldı ve dördü de aynı scripti gösteriyor.
bolumler: logs, scripts
ac: logs

**Loglar** paneli `<dünya>/mappet/logs/latest.log` dosyasını gösterir. Her satırda saat, düzey ve mesaj vardır. Dört düzey var:

- **ERROR**: bir iş bozuldu. Script hataları buraya düşer, scriptin `error(...)` ile yazdıkları da.
- **WARNING**: iş sürdü ama bakman iyi olur.
- **INFO**: olağan bilgi.
- **DEBUG**: yalnız hata ararken işine yarayan ayrıntı.

Bir günlüğü baştan sona okuma. **Önce süz, sonra oku.** Soldaki kutular düzeyi, üstteki **Ara...** kutusu yazıyı süzer.

Tuzak: tek süzgeç yetmez. Yalnız `rekor` diye ararsan sağlam satırlar da gelir, çünkü script çalışırken de yazıyor. Yalnız **ERROR** bırakırsan başka scriptin hatası araya girer.

```kurulum
{"log": [{"saat": "2026_03_14 21:02:11", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 14"}, {"saat": "2026_03_14 21:04:40", "duzey": "INFO", "yazi": "gunluk: Can günlük ödülünü aldı"}, {"saat": "2026_03_14 21:09:03", "duzey": "DEBUG", "yazi": "kapi: zindan kapısı soruldu, kapi_acik = 1"}, {"saat": "2026_03_14 21:15:27", "duzey": "WARNING", "yazi": "market: stok azaldı, ekmek 6"}, {"saat": "2026_03_14 21:31:52", "duzey": "INFO", "yazi": "rekor: yeni rekor 120, Naz"}, {"saat": "2026_03_14 21:33:18", "duzey": "DEBUG", "yazi": "rekor: Ece bitirdi, puan 85"}, {"saat": "2026_03_14 21:36:20", "duzey": "ERROR", "yazi": "kapi: anahtar sandığı yerinde yok (120, 64, -8)"}, {"saat": "2026_03_14 21:40:06", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 9"}, {"saat": "2026_03_14 22:05:44", "duzey": "INFO", "yazi": "gunluk: Naz günlük ödülünü aldı"}, {"saat": "2026_03_14 22:18:30", "duzey": "WARNING", "yazi": "market: stok azaldı, ekmek 5"}, {"saat": "2026_03_14 22:47:12", "duzey": "DEBUG", "yazi": "rekor: Can bitirdi, puan 134"}, {"saat": "2026_03_14 22:47:12", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 22:49:35", "duzey": "DEBUG", "yazi": "rekor: Can bitirdi, puan 151"}, {"saat": "2026_03_14 22:49:35", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 22:58:01", "duzey": "INFO", "yazi": "market: Can ekmek aldı, kalan altın 21"}, {"saat": "2026_03_14 23:01:20", "duzey": "DEBUG", "yazi": "rekor: Ece bitirdi, puan 140"}, {"saat": "2026_03_14 23:01:20", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 23:12:49", "duzey": "WARNING", "yazi": "gunluk: Ece günlük ödülü iki kez istedi, verilmedi"}, {"saat": "2026_03_14 23:20:08", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed 6 more times since the last line; latest in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 23:41:55", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 4"}], "scripts": {}}
```

```gorev
Dün geceki hataları bul: listede **yalnız** `rekor` scriptinin ERROR satırları kalsın, dördü de görünsün.
```

```adimlar
1. Solda **INFO**, **WARNING** ve **DEBUG** kutularını kapat. Yalnız **ERROR** kalsın.
2. **Ara...** kutusuna `rekor` yaz.
3. Üstteki sayıya bak: `4 / 20 satır`.
```

```cozum
yap("logsuz:{\"duzey\": [\"ERROR\"], \"ara\": \"rekor\", \"harf\": true, \"regex\": false, \"mesaj\": false}");
```

```ipucu
Kutuyu kapatınca o düzeyin satırları gizlenir. Silinmez: kutuyu açınca geri gelir.
```

```denetim
dene("Listede yalnız hatalar var", function (d) { d.olsun(d.logSuz(), "Henüz süzmedin: panelde 20 satırın hepsi duruyor."); var l = d.logGorunen(), x = l.filter(function (y) { return y.duzey !== "ERROR"; }); d.olsun(l.length && !x.length, l.length ? "Listede hâlâ " + x.length + " tane hata olmayan satır var. İlki: " + (x[0] || {}).duzey : "Süzgecin hiçbir satır bırakmadı. Düzeyleri ve aradığın yazıyı gözden geçir."); });
dene("Hepsi rekor scriptinden", function (d) { var l = d.logGorunen(); d.olsun(l.length && l.every(function (y) { return /rekor/.test(y.yazi); }), "Listede rekor dışında satırlar da var ya da liste boş: " + l.length + " satır."); });
dene("Dördü de görünüyor", function (d) { var n = d.logGorunen().filter(function (y) { return y.duzey === "ERROR"; }).length; d.olsun(n === 4, "rekor için 4 hata satırı var, sende " + n + " tanesi görünüyor."); });
```

```baska
yap("logsuz:{\"duzey\": [\"ERROR\", \"WARNING\", \"INFO\", \"DEBUG\"], \"ara\": \"ERROR.*'rekor'\", \"harf\": true, \"regex\": true, \"mesaj\": false}");
```

```baska
yap("logsuz:{\"duzey\": [\"ERROR\"], \"ara\": \"Script\", \"harf\": true, \"regex\": false, \"mesaj\": false}");
```

```yanlis
yap("logsuz:{\"duzey\": [\"ERROR\", \"WARNING\", \"INFO\", \"DEBUG\"], \"ara\": \"rekor\", \"harf\": true, \"regex\": false, \"mesaj\": false}");
```

```yanlis
yap("logsuz:{\"duzey\": [\"ERROR\"], \"ara\": \"\", \"harf\": true, \"regex\": false, \"mesaj\": false}");
```

```yanlis
yap("logsuz:{\"duzey\": [\"WARNING\"], \"ara\": \"rekor\", \"harf\": true, \"regex\": false, \"mesaj\": false}");
```

```yanlis
yap("logsuz:{\"duzey\": [\"ERROR\"], \"ara\": \"more times\", \"harf\": true, \"regex\": false, \"mesaj\": true}");
```

## Satırı parçala

Satır İngilizce, ama kalıbı hep aynı. Bir kez parçalarına ayır, sonra hepsini aynı yolla okursun:

```text
[2026_03_14 22:47:12] [ERROR] [Mappet Script] 'rekor' failed in main() at line 10:
    TypeError: null has no such function "send"
```

Aynı hata çok tekrarlanırsa Mappet günlüğü doldurmaz. İlk üçünü tam yazar, sonra en sık on saniyede bir şu satırı atar: `'rekor' failed 6 more times since the last line`. Yani **satır sayısı hata sayısı değildir.** Dün gece rekor üç kez değil, dokuz kez bozuldu.

```gorev
Satırın her parçasını, cevapladığı soruya taşı.
```

```tasi
- 'rekor' => Hangi script? :: Tırnak içindeki ad, Scriptler listesindeki addır.
- main() => Hangi fonksiyon? :: Çalışırken patlayan fonksiyon. Fonksiyon adı boşsa Mappet main çalıştırır.
- line 10 => Nerede? :: Scriptin onuncu satırı. Editörde Ctrl+G ile oraya gidersin.
- null has no such function "send" => Neden? :: send emri boş bir şeyden istendi: noktanın solundaki kutu null gelmiş.
- 22:47:12 => Ne zaman? :: Hemen önceki satıra da bak: o anda kim ne yapıyordu?
- failed 6 more times => Kaç kez daha? :: Son satırdan beri altı kez daha oldu; Mappet onları tek satırda topladı.
```

## Görev: günlükten düzeltmeye
bravo: Günlük adresi verdi, sen gidip düzelttin. Eski rekortmen evindeyken de rekor kırılıyor.
bolumler: logs, scripts
ac: logs
ortam: {"ad": "Oyuncu", "kontrol": ["f6", "sohbet"], "defter": {"puan": 134, "altin": 12}, "sunucuDefter": {"rekor": 120, "rekor_sahibi": "Naz"}, "defterGoster": true}

Şimdi yolun tamamı. Günlük sana üç şey söyledi: script `rekor`, satır `10`, sebep `send` istenen kutunun **null** olması.

Bir ipucu da saatlerde: rekor 21:31'de Naz'ındı ve hata ilk kez 22:47'de çıktı. Naz 22:05'ten sonra günlükte hiç yok. `getPlayer`, **çevrimdışı oyuncu için `null` verir**.

Sohbete `/mp script errors rekor` yazarsan aynı bilgi oyunun içinde gelir: son 20 hata, her birinin satırıyla. Sunucu yeniden başlayınca o liste boşalır, log dosyası kalır.

```kurulum
{"log": [{"saat": "2026_03_14 21:02:11", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 14"}, {"saat": "2026_03_14 21:04:40", "duzey": "INFO", "yazi": "gunluk: Can günlük ödülünü aldı"}, {"saat": "2026_03_14 21:09:03", "duzey": "DEBUG", "yazi": "kapi: zindan kapısı soruldu, kapi_acik = 1"}, {"saat": "2026_03_14 21:15:27", "duzey": "WARNING", "yazi": "market: stok azaldı, ekmek 6"}, {"saat": "2026_03_14 21:31:52", "duzey": "INFO", "yazi": "rekor: yeni rekor 120, Naz"}, {"saat": "2026_03_14 21:33:18", "duzey": "DEBUG", "yazi": "rekor: Ece bitirdi, puan 85"}, {"saat": "2026_03_14 21:36:20", "duzey": "ERROR", "yazi": "kapi: anahtar sandığı yerinde yok (120, 64, -8)"}, {"saat": "2026_03_14 21:40:06", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 9"}, {"saat": "2026_03_14 22:05:44", "duzey": "INFO", "yazi": "gunluk: Naz günlük ödülünü aldı"}, {"saat": "2026_03_14 22:18:30", "duzey": "WARNING", "yazi": "market: stok azaldı, ekmek 5"}, {"saat": "2026_03_14 22:47:12", "duzey": "DEBUG", "yazi": "rekor: Can bitirdi, puan 134"}, {"saat": "2026_03_14 22:47:12", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 22:49:35", "duzey": "DEBUG", "yazi": "rekor: Can bitirdi, puan 151"}, {"saat": "2026_03_14 22:49:35", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 22:58:01", "duzey": "INFO", "yazi": "market: Can ekmek aldı, kalan altın 21"}, {"saat": "2026_03_14 23:01:20", "duzey": "DEBUG", "yazi": "rekor: Ece bitirdi, puan 140"}, {"saat": "2026_03_14 23:01:20", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 23:12:49", "duzey": "WARNING", "yazi": "gunluk: Ece günlük ödülü iki kez istedi, verilmedi"}, {"saat": "2026_03_14 23:20:08", "duzey": "ERROR", "yazi": "[Mappet Script] 'rekor' failed 6 more times since the last line; latest in main() at line 10: TypeError: null has no such function \"send\""}, {"saat": "2026_03_14 23:41:55", "duzey": "INFO", "yazi": "market: Ece ekmek aldı, kalan altın 4"}], "scripts": {"market": "function main(c)\n{\n    var p = c.getSubject(),\n        altin = p.getStates().getNumber(\"altin\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cAltının yetmiyor.\");\n\n        return;\n    }\n\n    p.getStates().add(\"altin\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    mappet.getLogger().info(\"market: \" + p.getName() + \" ekmek aldı, kalan altın \" + (altin - 5));\n}\n", "rekor": "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(defter.getString(\"rekor_sahibi\"));\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    eski.send(\"§eRekorun kırıldı! Yeni rekor \" + puan + \".\");\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n"}, "araclar": ["bul"]}
```

```gorev
`rekor` scriptini düzelt. Eski rekortmen çevrimdışıyken de yeni rekor yazılsın; çevrimiçiyse mesajını yine alsın.
```

```adimlar
1. **Scriptler** panelinde `rekor` scriptini aç, **Çalıştır**. Hata aynı satırda çıkar.
2. Sohbete `/mp script errors rekor` yaz, satır numarasını oku.
3. **Ctrl+G**, `10`, **Git**.
4. Satırı şöyle değiştir:

        if (eski) eski.send("§eRekorun kırıldı! Yeni rekor " + puan + ".");

5. **Çalıştır**. Sohbette `Yeni rekor: 134` yazmalı.
```

```cozum
k.scripts["rekor"] = "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(defter.getString(\"rekor_sahibi\"));\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    if (eski) eski.send(\"§eRekorun kırıldı! Yeni rekor \" + puan + \".\");\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n";
yap("calistir:rekor");
```

```ipucu
`return` fonksiyonun **tamamını** bitirir. Mesaj atlanmalı ama altındaki kayıt satırları çalışmalı.
```

```ipucu
Tek satırlık şart yeter: `if (eski) eski.send(...);`
```

```denetim
dene("Eski rekortmen yokken rekor yazılıyor", function (d) { d._bak({ hata: d.scriptHatasi("rekor") }); d.olsun(d.puan("rekor", true) === 134 && d.durum("rekor_sahibi") === "Oyuncu", "Hata çıkmadı ama rekor yazılmadı: defterde rekor " + d.puan("rekor", true) + ", sahibi " + d.durum("rekor_sahibi") + ". Kapanan yalnız mesaj satırı olmalı."); d.olsun(d.gordu(/yeni rekor/), "Rekoru kıran oyuncu haberini almadı."); });
dene("Çevrimiçiyken eski rekortmen haber alıyor", function (d) { var naz = d.baskasi("Naz"); d._bak({ hata: d.scriptHatasi("rekor") }); d.olsun(d.sohbet(naz).some(function (y) { return /Rekorun kırıldı/.test(y); }), "Naz çevrimiçiydi ama \"Rekorun kırıldı\" mesajı ona gitmedi."); });
dene("Düşük puan rekoru değiştirmiyor", function (d) { d.oyuncu.getStates().setNumber("puan", 90); d._bak({ hata: d.scriptHatasi("rekor") }); d.olsun(d.puan("rekor", true) === 120, "90 puan 120 rekorunu geçmemeliydi, defterde " + d.puan("rekor", true) + " yazıyor."); });
```

```baska
k.scripts["rekor"] = "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(defter.getString(\"rekor_sahibi\"));\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    if (eski !== null)\n    {\n        eski.send(\"§eRekorun kırıldı! Yeni rekor \" + puan + \".\");\n    }\n\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n";
```

```yanlis
k.scripts["rekor"] = "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(defter.getString(\"rekor_sahibi\"));\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    if (!eski) return;\n    eski.send(\"§eRekorun kırıldı! Yeni rekor \" + puan + \".\");\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n";
```

```yanlis
k.scripts["rekor"] = "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(defter.getString(\"rekor_sahibi\"));\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n";
```

```yanlis
k.scripts["rekor"] = "function main(c)\n{\n    var p = c.getSubject(),\n        sunucu = c.getServer(),\n        defter = sunucu.getStates(),\n        puan = p.getStates().getNumber(\"puan\"),\n        eski = sunucu.getPlayer(\"Naz\");\n\n    if (puan <= defter.getNumber(\"rekor\")) return;\n    eski.send(\"§eRekorun kırıldı! Yeni rekor \" + puan + \".\");\n    defter.setNumber(\"rekor\", puan);\n    defter.setString(\"rekor_sahibi\", p.getName());\n    p.send(\"§6Yeni rekor: \" + puan);\n}\n";
```

## Çalışan sunucuya soru sor
bravo: Üç satır yazdın, üç cevap aldın. Hiçbir scripti açmadın, hiçbir şey değişmedi.
bolumler: scripts
ac: scripts/kapi
ortam: {"oyuncular": ["Ece", "Can"], "defter": {"altin": 12}, "sunucuDefter": {"kapi_acik": 7}, "kontrol": ["f6"]}

Bazen script bozuk değildir, **defterdeki değer** beklediğin gibi değildir. Onu görmek için script yazıp kaydetmene gerek yok.

**REPL** bir sohbet kutusudur, karşındaki de Mappet'tir. Bir satır yazarsın, sunucu onu hemen çalıştırıp cevabını altına yazar. Üç kutu hazırdır: `c` (olay), `s` (sen) ve `mappet`. **Enter** çalıştırır, **Shift+Enter** alt satıra iner, **Ctrl+Yukarı** önceki satırı geri getirir.

`print` yazarsan yazdırdıklarını, yazmazsan **son satırın değerini** gösterir.

Tuzak: REPL deneme odası değildir. Yazdığın satır **canlı sunucuda** çalışır. `getNumber` yalnız okur. `setNumber`, `reset`, `kill` ise o anda herkes için değiştirir. REPL'i açınca önce şunu sor: bu satır okuyor mu, yazıyor mu?

```kurulum
{"scripts": {"kapi": "function main(c)\n{\n    var p = c.getSubject(),\n        acik = c.getServer().getStates().getString(\"zindan_kapisi\");\n\n    if (acik === \"acik\")\n    {\n        p.send(\"§aKapı açık, geç.\");\n\n        return;\n    }\n\n    p.send(\"§cKapı kilitli.\");\n}\n"}, "araclar": ["repl"]}
```

```gorev
Üç şeyi REPL ile öğren: kaç oyuncu çevrimiçi (`getAllPlayers()` listesinin `size()` değeri), sunucu defterindeki `kapi_acik` kaç, senin `altin` kaç? Hiçbir değeri değiştirme.
```

```adimlar
1. **Scriptler** panelinde **REPL** düğmesine bas.
2. Yaz ve Enter: `c.getServer().getAllPlayers().size()`
3. Yaz ve Enter: `c.getServer().getStates().getNumber("kapi_acik")`
4. Yaz ve Enter: `s.getStates().getNumber("altin")`
```

```cozum
yap('repl:c.getServer().getAllPlayers().size()');
yap('repl:c.getServer().getStates().getNumber("kapi_acik")');
yap('repl:s.getStates().getNumber("altin")');
```

```ipucu
Kapı bütün sunucunun, o yüzden değeri `c.getServer().getStates()` içindedir. Altın senin, o yüzden `s.getStates()` içindedir.
```

```denetim
dene("Çevrimiçi oyuncu sayısını gördün", function (d) { var l = d.repller(); d.olsun(l.length, "REPL'e henüz bir şey yazmadın. Scriptler panelindeki REPL düğmesini aç."); d.olsun(l.some(function (y) { return /(^|\D)3(\.0)?($|\D)/.test(y); }), "Cevapların arasında 3 yok. Son cevap: " + l[l.length - 1].slice(0, 80)); });
dene("kapi_acik değerini gördün", function (d) { var l = d.repller(); d.olsun(l.some(function (y) { return /(^|\D)7(\.0)?($|\D)/.test(y); }), "Sunucu defterindeki kapi_acik 7. Cevaplarında bu sayı yok; adın yazımına ve defterin sunucunun defteri olduğuna bak."); });
dene("altin değerini gördün", function (d) { var l = d.repller(); d.olsun(l.some(function (y) { return /(^|\D)12(\.0)?($|\D)/.test(y); }), "Senin defterinde 12 altın var. Cevaplarında bu sayı yok. s senin oyuncun: s.getStates()"); });
dene("Hiçbir değer değişmedi", function (d) { d.repller(); d.olsun(d.puan("kapi_acik", true) === 7 && d.puan("altin") === 12, "Bir satırın değer yazdı: kapi_acik " + d.puan("kapi_acik", true) + ", altin " + d.puan("altin") + " oldu. REPL gerçek dünyayı değiştirir. Adımı baştan alıp yalnız okuyan emirleri kullan."); });
```

```baska
yap('repl:var l = c.getServer().getAllPlayers(); print(l.size());');
yap('repl:var d = c.getServer().getStates(); d.getNumber("kapi_acik")');
yap('repl:print("altın: " + c.getSubject().getStates().getNumber("altin"))');
```

```yanlis
yap('repl:c.getServer().getAllPlayers().size()');
yap('repl:c.getServer().getStates().setNumber("kapi_acik", 1); c.getServer().getStates().getNumber("kapi_acik")');
yap('repl:s.getStates().getNumber("altin")');
```

```yanlis
yap('repl:c.getServer().getAllPlayers().size()');
yap('repl:s.getStates().getNumber("kapi_acik")');
yap('repl:s.getStates().getNumber("altin")');
```

```yanlis
yap('repl:c.getServer().getAllPlayers().size()');
yap('repl:c.getServer().getStates().getNumber("Kapi_Acik")');
yap('repl:s.getStates().getNumber("altin")');
```

## Ekranda ne yazar?

REPL'e bu iki satırı birlikte yazdın (Shift+Enter ile) ve çalıştırdın. İçinde `print` yok:

```javascript
var puan = s.getStates().getNumber("puan");
puan * 2
```

Defterde `puan` 134. Ne görürsün?

```secenek
- [x] `268` :: `print` yoksa REPL son satırın değerini yazar. İlk satır yalnız kutuyu doldurdu.
- [ ] Hiçbir şey :: Hiçbir şey yazmamak bir scriptin huyudur. REPL cevap vermek içindir: yazdırma yoksa son değeri gösterir.
- [ ] `134` ve altında `268` :: Her satırın değeri değil, yalnız sonuncununki yazılır. İkisini de görmek istersen `print` kullan.
- [ ] Hata: `print` yazılmamış :: `print` zorunlu değil. Yalnız, bir kez bile yazdırırsan son değer artık gösterilmez.
```

## Editörün iki tuşu
bravo: Beş yer aynı anda değişti, benzeyen üç yere dokunulmadı.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6"], "defter": {"para": 20}, "defterGoster": true}

Hatanın yerini buldun. Şimdi oraya hızlı gitmek ve her yerde birden değiştirmek için iki tuş:

- **Ctrl+G**, **Satıra git**: günlükteki satır numarasını yaz, imleç oraya gitsin.
- **Ctrl+F**, **Bul ve değiştir**: **Bul** sıradaki yeri gösterir, **Değiştir** yalnız onu, **Tümü** hepsini birden değiştirir. Kaç yer değiştiğini yazar.

Oyuncuların altını artık `altin` değil `para` satırında duruyor. Bu scriptte satırın adı beş yerde geçiyor.

Tuzak: `altin` diye arayıp **Tümü** dersen kutunun adı, oyuncuya yazan mesaj ve `altinci_gun` da değişir. Aradığın şey **tırnaklarıyla** birlikte `"altin"`. Ne kadar uzun ararsan o kadar az yanlış yer değişir.

```kurulum
{"scripts": {"market": "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        altin = d.getNumber(\"altin\"),\n        altinci = d.getNumber(\"altinci_gun\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + altin + \" altin var.\");\n\n        return;\n    }\n\n    d.add(\"altin\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (altinci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan altin: \" + p.getStates().getNumber(\"altin\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"altin\", 1);\n    p.send(\"§eAltıncı gün: 1 altin geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 20);\n    yazdir(p);\n}\n"}, "araclar": ["bul"]}
```

```gorev
`market` scriptindeki bütün `"altin"` satır adlarını `"para"` yap. Mesajlar ve `altinci_gun` aynı kalsın.
```

```adimlar
1. `market` açıkken **Bul ve değiştir (Ctrl+F)**.
2. **Bul** kutusuna `"altin"` yaz, tırnaklar dahil. Yanında `5 eşleşme` yazar.
3. **Şununla değiştir** kutusuna `"para"` yaz, yine tırnaklı.
4. **Tümü**. `5 yer değiştirildi` yazar. **Çalıştır** ile dene.
```

```cozum
k.scripts["market"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        altin = d.getNumber(\"para\"),\n        altinci = d.getNumber(\"altinci_gun\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + altin + \" altin var.\");\n\n        return;\n    }\n\n    d.add(\"para\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (altinci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan altin: \" + p.getStates().getNumber(\"para\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"para\", 1);\n    p.send(\"§eAltıncı gün: 1 altin geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"para\", 20);\n    yazdir(p);\n}\n";
```

```ipucu
**Tümü**nün sonucunu beğenmediysen editörde Ctrl+Z geri alır.
```

```denetim
dene("Ekmek para satırından ödeniyor", function (d) { d.script("market"); d.olsun(d.puan("para") === 15, "20 paradan 5 düşmeliydi, defterde " + d.puan("para") + " var."); d.olsun(d.gordu(/kalan altin: 15/), "Kalan para yanlış okunuyor. Ekranda: " + d.sonMesaj()); }, { defter: { para: 20 } });
dene("Altıncı gün indirimi duruyor", function (d) { d.script("market"); d.olsun(d.puan("para") === 16, "altinci_gun 1 iken bir altın geri verilmeliydi. Defterde " + d.puan("para") + " var, 16 bekleniyordu. altinci_gun adı da değişmiş olabilir."); }, { defter: { para: 20, altinci_gun: 1 } });
dene("Eski satır artık kullanılmıyor", function (d) { d.script("market"); d.script("market", "sat"); d.olsun(d.durum("altin", false) === null, "Bir yer hâlâ \"altin\" satırına yazıyor. O satır oluştu: " + d.durum("altin", false)); d.olsun(d.puan("para") === 35, "Satıştan sonra 35 olmalıydı, defterde " + d.puan("para") + " var."); }, { defter: { para: 20 } });
dene("Mesajlar aynı", function (d) { d.script("market"); d.olsun(d.gordu(/kesende 2 altin var/), "Oyuncuya yazan cümle değişmiş: " + d.sonMesaj()); }, { defter: { para: 2 } });
```

```baska
k.scripts["market"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        PARA = \"para\",\n        altin = d.getNumber(PARA),\n        altinci = d.getNumber(\"altinci_gun\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + altin + \" altin var.\");\n\n        return;\n    }\n\n    d.add(PARA, -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (altinci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan altin: \" + p.getStates().getNumber(\"para\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"para\", 1);\n    p.send(\"§eAltıncı gün: 1 altin geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"para\", 20);\n    yazdir(p);\n}\n";
```

```yanlis
k.scripts["market"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        para = d.getNumber(\"para\"),\n        paraci = d.getNumber(\"paraci_gun\");\n\n    if (para < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + para + \" para var.\");\n\n        return;\n    }\n\n    d.add(\"para\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (paraci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan para: \" + p.getStates().getNumber(\"para\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"para\", 1);\n    p.send(\"§eAltıncı gün: 1 para geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"para\", 20);\n    yazdir(p);\n}\n";
```

```yanlis
k.scripts["market"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        altin = d.getNumber(\"para\"),\n        altinci = d.getNumber(\"altinci_gun\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + altin + \" altin var.\");\n\n        return;\n    }\n\n    d.add(\"para\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (altinci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan altin: \" + p.getStates().getNumber(\"para\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"altin\", 1);\n    p.send(\"§eAltıncı gün: 1 altin geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 20);\n    yazdir(p);\n}\n";
```

```yanlis
k.scripts["market"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates(),\n        altin = d.getNumber(\"para\"),\n        altinci = d.getNumber(\"paraci_gun\");\n\n    if (altin < 5)\n    {\n        p.send(\"§cYetmiyor. Kesende \" + altin + \" altin var.\");\n\n        return;\n    }\n\n    d.add(\"para\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    yazdir(p);\n\n    if (altinci === 1) indirim(p);\n}\n\nfunction yazdir(p)\n{\n    p.send(\"§aKalan altin: \" + p.getStates().getNumber(\"para\"));\n}\n\nfunction indirim(p)\n{\n    // Altıncı gün gelenlere bir altın geri\n    p.getStates().add(\"para\", 1);\n    p.send(\"§eAltıncı gün: 1 altin geri verildi.\");\n}\n\nfunction sat(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"para\", 20);\n    yazdir(p);\n}\n";
```

## Adını bilmediğin emir
bravo: Emrin adını ezberden değil belgeden buldun. Ders bitince de hep böyle yapacaksın.
bolumler: scripts
ac: scripts/zafer
ortam: {"kontrol": ["f6"], "defter": {"puan": 134}}

Bir emrin adını hatırlamıyorsun. Üç yerden bulursun:

- **Otomatik tamamlama**: `p.` yazıp bekle, liste açılır. Birkaç harf daha yazınca kısalır. **Sekme** seçileni yazar.
- **Script belgeleri**: editörün üstündeki düğme. **Ara...** kutusu emrin adında ve açıklamasında arar. Gerçek pencerede açıklamalar İngilizcedir, o yüzden `title`, `sound`, `item` gibi kelimelerle ara.
- **Sağ tık**: gerçek editörde bir emrin üstüne sağ tıklayınca **Belgeleri aç** çıkar.

Belgede önce parantezin içine bak: `sendSubtitle(String title)` bir yazı ister. Sonra solundaki başlığa: `IScriptPlayer`, yani bu emir **oyuncudan** istenir.

```kurulum
{"scripts": {"zafer": "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    // başlığın altına küçük harflerle puanı yaz\n}\n"}, "araclar": ["belge", "bul"]}
```

```gorev
Büyük başlığın altına küçük harflerle `Puanın: 134` yazdır. Emrin adını belgelerde bul.
```

```adimlar
1. **Script belgeleri** düğmesine bas, `title` ara. Başlığın altındaki satır için olan emri bul.
2. Pencereyi kapat, yorum satırının yerine yaz:

        p.sendSubtitle("§7Puanın: " + puan);

3. **Çalıştır** ve oyun ekranına bak.
```

```cozum
k.scripts["zafer"] = "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
yap("calistir:zafer");
```

```ipucu
Altyazı, başlığın üstüne yazan ikinci bir başlık değildir. Kendi emri var: adında `subtitle` geçiyor.
```

```denetim
dene("Altyazıda puan var", function (d) { d.script("zafer"); var y = d.altbaslik(); d.olsun(y.length, d.aksiyon().length ? "Yazı envanter çubuğunun üstünde çıktı. Başlığın altındaki satırın kendi emri var." : d.baslik().length > 1 ? "İkinci sendTitle büyük başlığın yerine geçti. Altındaki satırın kendi emri var." : "Başlığın altına bir şey yazılmadı."); d.olsun(/134/.test(y[y.length - 1]), "Altyazı geldi ama içinde 134 yok: " + y[y.length - 1]); });
dene("Büyük başlık da duruyor", function (d) { d.script("zafer"); d.olsun(d.baslik().length, "Büyük başlık gitmiş. Altyazı tek başına görünmez, sendTitle da çağrılmalı."); });
```

```baska
k.scripts["zafer"] = "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n    p.sendTitle(\"§6Kazandın!\");\n}\n";
```

```yanlis
k.scripts["zafer"] = "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendTitle(\"§7Puanın: \" + puan);\n}\n";
```

```yanlis
k.scripts["zafer"] = "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
```

```yanlis
k.scripts["zafer"] = "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendActionBar(\"§7Puanın: \" + puan);\n}\n";
```

## Zor hali: dışarıdaki editör
bravo: Dosya hazır, ilk satır yerinde. VS Code artık c. yazınca Mappet'in emirlerini sayar.
bolumler: scripts
ac: scripts/zafer
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"puan": 134}}

Scriptin 300 satır oldu, oyunun içindeki editör dar geliyor. Script bir dosyadır: `<dünya>/mappet/scripts/zafer.js`. Onu bilgisayarındaki VS Code ile de açabilirsin.

Ama VS Code Mappet'i tanımaz. Tanışma mektubu **`mappet.d.ts`** dosyasıdır: bütün emirlerin adı, ne istediği, ne verdiği. Mappet onu senin için yazar:

```text
/mp script dts
```

Dosya `config/mappet/mappet.d.ts` olarak çıkar. Onu scriptin **yanına** kopyalarsın ve scriptin **ilk satırına** şunu yazarsın:

```javascript
/// <reference path="mappet.d.ts" />
```

Üç bölü çizgisi vardır ve üstünde kod olamaz. İki çizgi olursa sıradan bir yorumdur, VS Code okumaz. Mappet için bu satır zaten yorumdur, scripti bozmaz.

Bir satır daha işe yarar. `c` kutusunun ne olduğunu VS Code bilemez, sen söylersin:

```javascript
/** @param {IScriptEvent} c */
```

Bu, `function main(c)` satırının hemen üstünde durur.

```kurulum
{"scripts": {"zafer": "function main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n"}, "araclar": ["bul"]}
```

```gorev
Tür dosyasını yazdır. Sonra `zafer` scriptini VS Code için hazırla: ilk satırda `reference`, `main` üstünde `@param` satırı olsun, script yine çalışsın.
```

```adimlar
1. Sohbete `/mp script dts` yaz.
2. `zafer` scriptinin en başına iki satır ekle:

        /// <reference path="mappet.d.ts" />
        /** @param {IScriptEvent} c */
        function main(c)

3. **Çalıştır**: oyunda hiçbir şey değişmemeli.
```

```cozum
yap("komut:/mp script dts");
k.scripts["zafer"] = "/// <reference path=\"mappet.d.ts\" />\n/** @param {IScriptEvent} c */\nfunction main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
```

```ipucu
Dışarıda kaydettiğin dosyayı Mappet kendiliğinden okumayabilir. `/mp script reload zafer` diskteki halini yükler.
```

```ipucu
İlk satır eklenince hatadaki satır numaraları da birer artar. Numarayı her zaman açık olan dosyada ara.
```

```denetim
dene("Tür dosyası yazıldı", function (d) { d.olsun(d.yapti(/^komut:\/?mp script dts\s*$/), "Önce Mappet'e dosyayı yazdır: sohbete /mp script dts"); });
dene("İlk satır dosyayı gösteriyor", function (d) { var ilk = (d.k.scripts.zafer || "").replace(/^\s+/, "").split("\n")[0]; d.olsun(/^\/\/\/\s*<reference\s+path\s*=\s*(["'])(\.\/)?mappet\.d\.ts\1\s*\/>/.test(ilk), "Scriptin ilk satırı şu: " + ilk + " Beklenen: /// <reference path=\"mappet.d.ts\" /> (üç bölü çizgisi, en üstte)."); });
dene("main fonksiyonunun c kutusu tanıtılmış", function (d) { d.olsun(/\/\*\*[^*]*(\*(?!\/)[^*]*)*@param\s*\{\s*IScriptEvent\s*\}\s*c\b[\s\S]*?\*\/\s*function\s+main\s*\(\s*c\s*\)/.test(d.k.scripts.zafer || ""), "main satırının hemen üstünde /** @param {IScriptEvent} c */ yok. Yorum iki yıldızla başlar."); });
dene("Script hâlâ çalışıyor", function (d) { d.script("zafer"); d.olsun(/134/.test(d.altbaslik().join(" ")), "Eklediğin satırlar yorum olmalıydı ama script artık puanı göstermiyor."); });
```

```baska
yap("komut:mp script dts");
k.scripts["zafer"] = "///<reference path='./mappet.d.ts'/>\n\n/**\n * Kazanan oyuncuya puanını gösterir.\n * @param {IScriptEvent} c\n */\nfunction main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
```

```yanlis
yap("komut:/mp script dts");
k.scripts["zafer"] = "// <reference path=\"mappet.d.ts\" />\n/** @param {IScriptEvent} c */\nfunction main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
```

```yanlis
yap("komut:/mp script dts");
k.scripts["zafer"] = "/** @param {IScriptEvent} c */\nfunction main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n/// <reference path=\"mappet.d.ts\" />\n";
```

```yanlis
k.scripts["zafer"] = "/// <reference path=\"mappet.d.ts\" />\n/** @param {IScriptEvent} c */\nfunction main(c)\n{\n    var p = c.getSubject(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    p.sendTitle(\"§6Kazandın!\");\n    p.sendSubtitle(\"§7Puanın: \" + puan);\n}\n";
```

## Kendi oyununda yap

Kendi deneme dünyanda, dört aracı da birer kez kullan.

```liste
- **Loglar** panelini aç, yalnız **ERROR** bırak. :: Panelin SUNUCU grubundadır. Yeni satırlar için **Güncelle** düğmesine bas. Bir satırın üstünde sağ tık, **Mesajı kopyala** verir.
- `/mp script errors` yaz. :: Adı yazmazsan hatası olan scriptleri sayar. Bir adla yazarsan o scriptin son hatalarını satırlarıyla verir.
- REPL'e `mappet.dump(c.getSubject())` yaz. :: Oyuncunun bütün emirleri dökülür. Ekranı boşaltmak için `clear()` yaz. REPL için Scriptler iznin olmalı ve yazdıkların denetim kaydına girer.
- VS Code'da `mappet.` yaz. :: `/mp script dts` ile çıkan dosyayı `scripts` klasörüne kopyala, scriptinin ilk satırına `reference` satırını koy. Liste açılıyorsa olmuştur. Bu dosyayı elle değiştirme, komut onu yeniden yazar.
```

## Son
- Önce süz, sonra oku: düzey **ERROR**, arama kutusunda scriptin adı.
- Hata satırı beş soruyu cevaplar: ne zaman, hangi script, hangi fonksiyon, kaçıncı satır, neden.
- `failed 6 more times` tek satırda altı hatadır.
- REPL canlı sunucuda çalışır. Okuyan satır güvenli, yazan satır gerçektir.
- `print` yoksa REPL son satırın değerini gösterir.
- **Tümü** demeden önce aradığını tırnağıyla, noktasıyla uzat.

Hatayı günlükten bulabiliyorsun. Sıradaki konu veriyi kaybetmemek, ders **JSON ile sakla**.
