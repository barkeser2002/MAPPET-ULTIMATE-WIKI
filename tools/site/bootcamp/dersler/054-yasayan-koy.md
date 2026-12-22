# Seviye projesi: yaşayan köy
slug: yasayan-koy
seviye: orta
bolum: Seviye projesi: günlük görev ve yaşayan köy
sure: 15
simge: emerald_block
ozet: Bölge, NPC, diyalog, görev, itibar, tezgâh ve günlük iş aynı köyde buluşuyor. Sonunda köyü baştan sona oynuyorsun.
hedef: Orta seviyede öğrendiğin bütün parçaları birbirine bağlayıp yaşayan küçük bir köy kuracaksın.

Çınar Köyü'nün muhtarını, demircisi Ayla'yı ve haydutları tanıyorsun. Her birini ayrı bir derste kurdun. Şimdi hepsi aynı meydanda yaşayacak ve birbirinden haberi olacak.

Oyuncunun yaşayacağı tur şu: köye girer, karşılanır. Muhtar ondan üç haydudu göndermesini ister. İşi bitirince köyün mührünü alır, itibarı artar, Ayla ona yalnız dostlara sattığı kılıcı döver. Mührü olan her gün `!gorev` yazıp yeni iş alır.

Bu derste yeni bir şey yok. Yeni olan, parçaların **birbirine bağlanması**.

## Kâğıtta plan
bravo: Plan hazır. Hangi parçayı panelde, hangisini kodla kuracağını artık başlamadan biliyorsun.

Usta bir köyü panelde değil, kâğıtta kurmaya başlar. Bir parça, bir ad, bir de "neye bağlı" yeter:

| Parça | Adı | Neye bağlı |
| --- | --- | --- |
| Köyün kapısı | bölge, `koy_kapi` | hiçbir şeye |
| Üç NPC | `koy_muhtar`, `koy_ayla`, `koy_haydut` | hiçbir şeye |
| Konuşmalar | `koy_muhtar`, `koy_ayla` | NPC'lere |
| Haydut görevi | `koy_av` | muhtarın konuşmasına |
| İtibar | `koy_halk` | haydudun ölümüne |
| Tezgâh | `koy_tezgah` | itibara |
| Günlük iş | `koy_gunluk` | mühre ve haydutlara |

Kurma sırası tablonun sırasıdır: önce hiçbir şeye bağlı olmayan, sonra ona bağlanan. Bölge, NPC, konuşma, görev. İkinci bir görev eklersen onları bağlayan **görev zinciri** en sona kalır.

**Tuzak:** her şeyi kurup sonra denemek. On parça aynı anda bozuksa hangisinin bozduğunu bulamazsın. Her parçadan sonra köye bir kez gir ve oyna.

```gorev
Her parçayı yerine koy: hazır panel yetiyor mu, yoksa **script** mi gerekiyor?
```

```tasi
- Muhtarın konuşması ve yanıtları => Panel yeter :: Diyalog paneli tam bunun için var.
- "Üç haydut yen" görevi => Panel yeter :: Öldürme hedefi ve Eşleşen NBT kutusu işi görür.
- Haydut ölünce itibarın artması => Panel yeter :: Ölüm tetikleyicisinde tek bir komut: /mp faction add
- Ayla'nın tezgâhı ve tarifleri => Panel yeter :: Üretim masası, üstüne bir Görünür koşulu.
- İlk gelene başka, tanıdığa başka karşılama => Script ister :: Başlığı script basar, kimin ilk kez geldiğini de deftere bakarak bilir.
- Sohbete yazılan !gorev komutu => Script ister :: Yazılanı okuyup sohbetten gizleyen koddur.
- Gizli etiketli köy mührü => Script ister :: Adı herkes örste yazabilir. Etiketi createItem ile sen koyarsın.
- Günde bir kez verilen ödül => Script ister :: Takvime bakmak ve önce işaretlemek kodun işidir.
```

## Neden hepsi koy_ ile başlıyor?
bravo: Adlandırma kuralın var. Altı ay sonra bu köyü başka dünyaya taşırken kendine teşekkür edeceksin.

Tablodaki her ad `koy_` ile başlıyor: görev, NPC, script, hatta oyuncunun defterindeki satırlar. Bunu yapmak hiçbir şeyi hızlandırmaz. Neden uğraşıyoruz?

```secenek
- [x] Başka içerikle karışmasın, sonra tek seferde bulunup taşınabilsin. :: Doğru. Panelde koy_ yazınca köyün bütün parçaları karşına gelir. Zindanın da bir gün "av" adlı görevi olursa ikisi çakışmaz.
- [ ] Mappet koy_ ile başlayan kayıtları birbirine kendisi bağlar. :: Hayır. Mappet için ad yalnız bir addır. Bağları tek tek sen kurarsın.
- [ ] Türkçe harf kullanmamak için. :: Türkçe harften kaçmak da iyi bir alışkanlık ama öneki açıklamaz. "av" da Türkçe harfsiz yazılır.
```

## Köyün kapısı
bravo: Köy seni tanıyor. Müzik de yalnız içerideyken çalıyor.
bolumler: scripts, regions
ac: scripts/koy_kapi
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,0.5],"kontrol":["yuru"],"yerler":[["Köye gir",0.5,4.8],["Köyden çık",0.5,0.5]],"defterGoster":true}

İlk parça hiçbir şeye bağlı olmayan: köyün kapısı. `koy_kapi` scripti başlığı basıyor, müziği açıyor, çıkışta kısıyor. Müziğin kumandası `koy_muzik` satırında durduğu için iki müzik üst üste binmiyor. İki eksiği var:

- Herkese "yabancı" diyor. Tanıdık olana adıyla seslenmeli.
- Bölge henüz bu scripti tanımıyor.

"Daha önce geldi mi?" sorusunun cevabı bir değişkende duramaz: script biter, değişken silinir. **Defterde** durur.

**Tuzak:** önce işaretleyip sonra sorarsan herkes tanıdık çıkar. Önce sor, sonra yaz.

```kurulum
{"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    // İlk gelen \"Hoş geldin, yabancı\" görsün, tanıdık olan kendi adını\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(\"§7Hoş geldin, yabancı\");\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n"},"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[],"cikis":[],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}]}
```

```gorev
Alt başlık ilk gelene `Hoş geldin, yabancı`, sonraki gelişlerde `Yine hoş geldin` ve oyuncunun adını yazsın. Hatırlamak için deftere `koy_tanidik` satırını koy. Sonra bölgenin girişini `giris`, çıkışını `cikis` fonksiyonuna bağla.
```

```adimlar
1. `koy_kapi` içinde yorum satırının yerine: `var selam = defter.has("koy_tanidik") ? "§7Yine hoş geldin " + p.getName() : "§7Hoş geldin, yabancı";`
2. Altına `defter.setNumber("koy_tanidik", 1);`
3. `sendSubtitle` satırı artık `selam` kutusunu göstersin: `p.sendSubtitle(selam);` **Kaydet**.
4. **Bölgeler**, **Köy**. **Oyuncu/varlık giriş tetikleyicisi**, **+ Ekle**, **Script**: `koy_kapi`, fonksiyon `giris`. **Tamam**.
5. **Oyuncu/varlık çıkış tetikleyicisi**, **+ Ekle**, **Script**: `koy_kapi`, fonksiyon `cikis`. **Tamam**, **Kapat**.
6. **Köye gir**, **Köyden çık**, yine **Köye gir**.
```

```cozum
k.scripts.koy_kapi = "function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n";
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}];
k.blocks[0].cikis = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}];
```

```baska
k.scripts.koy_kapi = "function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = \"§7Hoş geldin, yabancı\";\n\n    if (defter.getNumber(\"koy_tanidik\") > 0)\n    {\n        selam = \"§7Yine hoş geldin, §f\" + p.getName();\n    }\n\n    defter.add(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n";
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}];
k.blocks[0].cikis = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}];
```

```ipucu
`defter.has("koy_tanidik")` satır varsa `true` verir. Satırı bu sorudan **sonra** yaz.
```

```ipucu
Köye girince hiçbir şey olmuyorsa bölgenin tetikleyicisine bak: script adı `koy_kapi`, fonksiyon `giris`. Yanlış adda Mappet susar.
```

```denetim
function alt(d) { var l = d.altbaslik(); return l.length ? sade(l[l.length - 1]) : ""; }
dene("İlk gelen yabancı", function (d) { d.isinla(0.5, 4.8); d.olsun(d.baslik().length, "Köye girildi ama ekranda başlık çıkmadı. Bölgenin giriş tetikleyicisi koy_kapi / giris olmalı."); d.olsun(alt(d).indexOf("yabanci") >= 0, "Köye ilk kez giren oyuncunun gördüğü alt başlık: \"" + alt(d) + "\". Önce sor, sonra deftere yaz."); });
dene("Tanıdık adıyla karşılanıyor", function (d) { d.isinla(0.5, 4.8); d.isinla(0.5, 0.5); d.bekle(60); d.isinla(0.5, 4.8); d.olsun(alt(d).indexOf(sade(d.oyuncu.getName())) >= 0 && alt(d).indexOf("yine") >= 0, "İkinci gelişte alt başlık \"" + alt(d) + "\" oldu. Yine hoş geldin ve oyuncunun adı beklenirdi."); d.olsun(d.durum("koy_tanidik", false), "Defterde koy_tanidik satırı yok. Oyundan çıkıp giren oyuncu yine yabancı olur."); });
dene("Müzik üst üste binmiyor", function (d) { for (var i = 0; i < 3; i++) { d.isinla(0.5, 4.8); d.bekle(10); d.isinla(0.5, 0.5); d.bekle(60); } d.olsun(!d.calan().length, "Köyden çıkıldı ama müzik sürüyor. Çıkış tetikleyicisi koy_kapi / cikis olmalı."); d.isinla(0.5, 4.8); d.bekle(5); d.olsun(d.calan().length === 1, "Dördüncü girişte " + d.calan().length + " müzik birden çalıyor."); });
dene("Çıkan sessizce çıkıyor", function (d) { d.isinla(0.5, 4.8); d.bekle(10); d.temizle(); d.isinla(0.5, 0.5); d.bekle(60); d.olsun(!d.baslik().length, "Köyden çıkarken de karşılama başlığı çıktı. Çıkış tetikleyicisi giris değil, cikis fonksiyonunu çağırmalı."); d.olsun(!d.calan().length, "Köyden çıkalı üç saniye oldu, müzik sürüyor. Çıkış tetikleyicisi koy_kapi / cikis olmalı."); });
```

```yanlis
k.scripts.koy_kapi = "function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n";
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_kapi = "function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    defter.setNumber(\"koy_tanidik\", 1);\n\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n";
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}];
k.blocks[0].cikis = [{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_kapi = "function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n";
```

## Muhtarın derdi
bravo: Konuşma göreve, görev haydutlara, teslim mühre bağlandı. Zincirin ilk yarısı çalışıyor.
bolumler: quests, dialogues
ac: quests/koy_av
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,1.5],"kontrol":["npc","npcVur","gunluk"],"gorus":0}

Kapı çalışıyor. Sıradaki parça muhtar. Görev panelde duruyor ama üç bağı eksik:

- **Kimi sayacak?** Hedef şu an bütün NPC'leri sayıyor. Ayla da, muhtar da bir NPC'dir.
- **Bitince ne olacak?** Köyün mührünü `koy_muhur` scripti yapıyor: adı, açıklaması ve gizli `muhur` etiketi olan bir altın parçası. Görev bitince o çalışmalı. Zümrüt ödülü zaten duruyor.
- **Görevi kim verecek?** Muhtarın "Yapabileceğim bir iş var mı?" yanıtının altı boş.

Mührü ödül listesine de koyabilirdin. Ama orada yalnız adı aynı olan bir altın parçası çıkardı, etiketi olmazdı.

```kurulum
{"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n","koy_muhur":"function main(c)\n{\n    var e = mappet.createItem(\"minecraft:gold_nugget\", 1);\n    var nbt = e.getData();\n\n    nbt.setString(\"muhur\", \"koy\");\n    e.setData(nbt);\n    e.setDisplayName(\"§6Köy Mührü\");\n    e.addLore(\"§7Muhtarın güvendiği kişiye verilir.\");\n\n    c.getSubject().giveItem(e);\n}\n"},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}],"items":{"0":{"id":"stone_sword","ad":"","lore":[]}},"npcs":{"koy_muhtar":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Muhtar\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_muhtar"}]}}},"koy_ayla":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Demirci Ayla\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_ayla"}]}}},"koy_haydut":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yol":8,"enCokCan":14,"hasar":1,"hasarGecikme":20,"dogar":true,"dogGecikme":100,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§cHaydut\");"}]}}}},"canlilar":[{"npc":"koy_muhtar","x":-3.5,"z":5.5},{"npc":"koy_ayla","x":4.5,"z":5.5},{"npc":"koy_haydut","x":-4.5,"z":13.5},{"npc":"koy_haydut","x":0.5,"z":14.5},{"npc":"koy_haydut","x":4.5,"z":13.5}],"dialogues":{"koy_muhtar":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."}],"bag":[[1,2],[1,3]]},"koy_ayla":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"koy_tezgah"}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"koy_av":{"baslik":"§6Meydandaki Haydutlar","oyku":"Üç haydut meydana çöktü. Muhtar onları gönderecek birini arıyor.","hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":3,"nbt":"","mesaj":"Haydutları gönder ${count}/${total}"}],"oduller":[{"id":"emerald","n":3}],"bitti":[]}}}
```

```gorev
`koy_av` yalnız `koy_haydut` kimlikli NPC'leri saysın (Eşleşen NBT: `{State:{Id:"koy_haydut"}}`) ve tamamlanınca `koy_muhur` scriptini çalıştırsın. Muhtarın iş yanıtı bu görevi versin. Sonra görevi al, haydutları gönder, ödülü muhtardan iste.
```

```adimlar
1. Hedefin **Eşleşen NBT** kutusu: `{State:{Id:"koy_haydut"}}`
2. **Tetikleyiciler**, **Tamamlandığında**, **+ Ekle**, **Script**: `koy_muhur`. Fonksiyon boş kalsın. **Tamam**.
3. **Diyaloglar**, `koy_muhtar`. "Yapabileceğim bir iş var mı?" kutusunu seç, **Düğüm ekle...**, **Görev**: `koy_av`.
4. Yanıtın altındaki yuvarlağa bas, sonra yeni kutuya bas. **Kapat**.
5. Muhtara sağ tıkla, işi sor, görevi kabul et.
6. Üç hayduda vur. Muhtara dön, aynı yanıtı seç, görevi tamamla.
```

```cozum
k.quests.koy_av.hedefler[0].nbt = "{State:{Id:\"koy_haydut\"}}";
k.quests.koy_av.bitti = [{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}];
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("npc:konus:koy_muhtar"); yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av");
```

```baska
k.quests.koy_av.hedefler[0].nbt = "{State:{Id:\"koy_haydut\"}}";
k.quests.koy_av.bitti = [{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}];
k.quests.koy_av.hedefler[0].nbt = '{State:{Id:"koy_haydut"} }';
k.dialogues.koy_muhtar.dugum.push({ no: 9, tur: "gorev", x: 60, y: 260, gorev: "koy_av", atla: true }); k.dialogues.koy_muhtar.bag.push([2, 9]);
yap("npc:konus:koy_muhtar"); yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av");
```

```ipucu
Büyük küçük harf önemli: `State` ve `Id` büyük harfle başlar. Kimlik paneldeki gibi: `koy_haydut`.
```

```ipucu
Görev düğümü **yanıtın** altına bağlanır. Tepkinin altına bağlarsan yanıtlar kaybolur.
```

```denetim
function al(d) { d.konus("koy_muhtar"); var g = d.konusma(); d.olsun(g, "Muhtara sağ tıklandı ama konuşma açılmadı."); g = d.yanitla("bir iş var"); d.olsun(g && g.gorevler && g.gorevler.length, "Muhtara iş soruldu, görev gelmedi. Yanıtın altına Görev düğümünü bağla, kimliği koy_av olsun."); d.gorevDugme("koy_av"); }
function muhur(d) { return d.ben.env._.y.some(function (e) { return e && e.getData().getString("muhur") === "koy"; }); }
dene("Muhtar görevi veriyor", function (d) { al(d); d.olsun(d.gorev("koy_av"), "Kabul et düğmesine basıldı ama koy_av görevi günlükte yok."); });
dene("Yalnız haydutlar sayılıyor", function (d) { d.gorevAl("koy_av"); d.oldurt("mappet:npc", 1, "koy_ayla"); d.olsun(d.gorev("koy_av").hedefler[0].n === 0, "Ayla ölünce görev onu haydut saydı. Eşleşen NBT kutusunu doldur."); d.oldurt("mappet:npc", 3, "koy_haydut"); var g = d.gorev("koy_av"); d.olsun(g, "Üçüncü hayduttan sonra görev kendiliğinden bitti. Anında kutusunu kapat, ödülü muhtar versin."); d.olsun(g.tamam, "Üç haydut öldü, görev " + g.hedefler[0].n + " saydı. NBT'yi harfi harfine yaz: {State:{Id:\"koy_haydut\"}}"); });
dene("Teslimde zümrüt ve mühür geliyor", function (d) { d.bosalt(); al(d); d.oldurt("mappet:npc", 3, "koy_haydut"); al(d); d.olsun(!d.gorev("koy_av"), "Haydutlar gitti ama muhtar görevi teslim almadı."); d.olsun(d.oyuncudaki("emerald") === 3, "Teslimden sonra " + d.oyuncudaki("emerald") + " zümrüt var, 3 olmalı."); d.olsun(muhur(d), "Görev bitti ama köy mührü gelmedi. Görevin Tamamlandığında tetikleyicisi koy_muhur scriptini çalıştırmalı."); });
dene("Baştan sona oynadın", function (d) { d.olsun(d.yapti(/^gorev:alindi:koy_av$/), "Muhtardan görevi al."); d.olsun(d.yapti(/^gorev:bitti:koy_av$/), "Haydutları gönder, sonra muhtara dönüp görevi tamamla."); });
dene("Mühür işin sonunda geliyor", function (d) { d.bosalt(); al(d); d.olsun(!muhur(d), "Görev alınır alınmaz köy mührü geldi. koy_muhur, Tamamlandığında tetikleyicisinde durmalı."); d.oldurt("mappet:npc", 3, "koy_haydut"); d.olsun(!muhur(d), "Mühür muhtara dönmeden geldi. Görev muhtarın önünde bitmeli."); });
```

```yanlis
k.quests.koy_av.bitti = [{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}];
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av");
```

```yanlis
k.quests.koy_av.hedefler[0].nbt = "{State:{Id:\"koy_haydut\"}}";
k.quests.koy_av.oduller.push({ id: "gold_nugget", n: 1, ad: "§6Köy Mührü" });
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av");
```

```yanlis
k.quests.koy_av.hedefler[0].nbt = "{State:{Id:\"koy_haydut\"}}";
k.quests.koy_av.bitti = [{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}];
k.dialogues.koy_muhtar.dugum.push({ no: 4, tur: "gorev", x: 20, y: 220, gorev: "koy_av", atla: false });
yap("gorev:alindi:koy_av");
```

## İtibar kılıcı açsın
bravo: Haydut, itibar ve tezgâh birbirini tanımıyor ama aynı puana bakıyor. Bağ dediğin bu.
bolumler: npcs, crafting, factions
ac: npcs/koy_haydut
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,2.5],"kontrol":["npc","npcVur","cagir:koy_haydut","gunluk"],"koy":{"koy_haydut":[0.5,11.5]},"defterGoster":true}

İki fraksiyon hazır: `koy_halk` köyün kendisi, `koy_haydut` düşmanları. Köyün puanı 50'den başlar, **80** ve üstü dosttur.

Haydutlar henüz hiçbir taraftan değil, o yüzden meydanda uslu uslu duruyorlar. Onları kendi taraflarına al, ölümlerini de puana çevir.

Ayla'nın tezgâhında iki tarif var. **Köy Kılıcı**'nı yalnız dostlar görmeli.

Haydut ölünce puanı kimin alacağını hatırla: `@p` en yakındakidir, öldüren `${object_name}` ile bulunur.

```kurulum
{"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n","koy_muhur":"function main(c)\n{\n    var e = mappet.createItem(\"minecraft:gold_nugget\", 1);\n    var nbt = e.getData();\n\n    nbt.setString(\"muhur\", \"koy\");\n    e.setData(nbt);\n    e.setDisplayName(\"§6Köy Mührü\");\n    e.addLore(\"§7Muhtarın güvendiği kişiye verilir.\");\n\n    c.getSubject().giveItem(e);\n}\n"},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}],"items":{"0":{"id":"stone_sword","ad":"","lore":[]},"1":{"id":"iron_ingot","n":4},"2":{"id":"stick","n":2}},"npcs":{"koy_muhtar":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Muhtar\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_muhtar"}]}}},"koy_ayla":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Demirci Ayla\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_ayla"}]}}},"koy_haydut":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yol":8,"enCokCan":14,"hasar":1,"hasarGecikme":20,"dogar":true,"dogGecikme":100,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§cHaydut\");"}]}}}},"canlilar":[{"npc":"koy_muhtar","x":-3.5,"z":5.5},{"npc":"koy_ayla","x":4.5,"z":5.5},{"npc":"koy_haydut","x":-4.5,"z":13.5},{"npc":"koy_haydut","x":0.5,"z":14.5},{"npc":"koy_haydut","x":4.5,"z":13.5}],"dialogues":{"koy_muhtar":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]},"koy_ayla":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"koy_tezgah"}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"koy_av":{"baslik":"§6Meydandaki Haydutlar","oyku":"Üç haydut meydana çöktü. Muhtar onları gönderecek birini arıyor.","hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":3,"nbt":"{State:{Id:\"koy_haydut\"}}","mesaj":"Haydutları gönder ${count}/${total}"}],"oduller":[{"id":"emerald","n":3}],"bitti":[{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}]}},"factions":{"koy_halk":{"baslik":"§aÇınar Köyü","renk":"#7fae5a","puan":50,"iliski":{"koy_haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":80,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]},"koy_haydut":{"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koy_halk":"aggressive"},"oyuncu":"aggressive"}},"crafting":{"koy_tezgah":{"baslik":"§6Ayla'nın Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Köy Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1,"ad":"§6Köy Kılıcı"}],"gorunur":{"kip":"kosul","bloklar":[],"ifade":""}}]}}}
```

```gorev
`koy_haydut` NPC'si `koy_haydut` fraksiyonundan olsun, onu öldüren oyuncu `koy_halk` fraksiyonunda **10** puan kazansın: `/mp faction add ${object_name} koy_halk 10`. `koy_tezgah` içindeki `Köy Kılıcı` tarifi puanı **80 ve üstü** olana görünsün. Sonra üç haydut gönder ve kılıcı döv.
```

```adimlar
1. `koy_haydut` kaydında **Fraksiyon**: `koy_haydut`.
2. **NPC ölüm tetikleyicisi**, **+ Ekle**, **Komut**: `/mp faction add ${object_name} koy_halk 10`. **Tamam**.
3. **Üretim masaları**, `koy_tezgah`, `Köy Kılıcı` tarifi. **Görünür** koşulu, **Fraksiyon** bloğu: `koy_halk`, **Puan**, `>=`, `80`, hedef **Özne**.
4. **Kapat**. **koy_haydut: yeniden koy** düğmesine bas: dünyadakiler eski kaydın kopyasıydı.
5. Haydudu gönder, yeniden koy. Üç kez. Puanı **Günlük (J)** içinde izle.
6. Ayla'ya tezgâhı sor, **Köy Kılıcı**'nı üret.
```

```cozum
var h = k.npcs.koy_haydut.durumlar["default"];
h.fraksiyon = "koy_haydut";
h.oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}];
k.crafting.koy_tezgah.tarif[1].gorunur = {"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">=","deger":80,"hedef":"subject"}]};
yap("cagir:koy_haydut"); yap("uretildi:koy_tezgah:Köy Kılıcı");
```

```baska
var h = k.npcs.koy_haydut.durumlar["default"];
h.fraksiyon = "koy_haydut";
h.oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}];
k.crafting.koy_tezgah.tarif[1].gorunur = {"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"friendly","hedef":"subject"}]};
yap("cagir:koy_haydut"); yap("uretildi:koy_tezgah:Köy Kılıcı");
```

```ipucu
Üç haydut 30 puan eder: 50 üstüne 30, tam 80. "Büyüktür" seçersen 80 yetmez, `>=` seç.
```

```ipucu
Tarif görünmüyorsa masayı kapatıp yeniden aç. Koşula yalnız masa açılırken bakılır.
```

```denetim
dene("Haydut kendi tarafında", function (d) { var f = d.npcHal("koy_haydut").fraksiyon; d.olsun(f === "koy_haydut", "koy_haydut NPC'sinin fraksiyonu \"" + (f || "boş") + "\". koy_haydut olmalı."); });
dene("Öldüren 10 puan alıyor", function (d) { d.ortam.hasar(d.tazeNpc("koy_haydut"), 999, d.oyuncu); d.bekle(2); d.olsun(d.tarafPuani("koy_halk") === 60, d.tarafPuani("koy_halk") === null ? "Haydut öldü, koy_halk puanı gelmedi. Ölüm tetikleyicisindeki komuta bak." : "Bir hayduttan sonra puan " + d.tarafPuani("koy_halk") + ". 50 üstüne 10, yani 60 olmalı."); });
dene("NPC öldürürse puan yok", function (d) { var v = d.tazeNpc("koy_haydut"); d.ortam.hasar(v, 999, d.npc("koy_ayla")); d.bekle(2); d.olsun(d.tarafPuani("koy_halk") === null, "Haydudu bir NPC öldürdü, puanı yakındaki oyuncu aldı. @p yerine ${object_name} yaz."); });
dene("Kılıcı yalnız dost görüyor", function (d) { function var_() { return d.masa("koy_tezgah").tarif.some(function (t) { return sade(t.baslik) === "koy kilici"; }); } d.olsun(!var_(), "Hiç puanı olmayan oyuncu Köy Kılıcı tarifini görüyor."); d.oyuncu.getStates().setNumber("factions.koy_halk", 79); d.olsun(!var_(), "79 puanla tarif açıldı, sınır 80."); d.oyuncu.getStates().setNumber("factions.koy_halk", 80); d.olsun(var_(), "80 puanlı oyuncu tarifi görmüyor. 80 de dahil: >="); });
dene("Kılıcı dövdün", function (d) { d.olsun(d.yapti(/^cagir:koy_haydut$/), "Haydudu yeniden koy: dünyadakiler eski kaydın kopyası."); d.olsun(d.yapti(/^uretildi:koy_tezgah:Köy Kılıcı$/), "Üç haydut gönder, sonra Ayla'nın tezgâhında Köy Kılıcı'nı üret."); });
```

```yanlis
var h = k.npcs.koy_haydut.durumlar["default"];
h.fraksiyon = "koy_haydut";
h.oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add @p koy_halk 10"}];
k.crafting.koy_tezgah.tarif[1].gorunur = {"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">=","deger":80,"hedef":"subject"}]};
yap("cagir:koy_haydut"); yap("uretildi:koy_tezgah:Köy Kılıcı");
```

```yanlis
var h = k.npcs.koy_haydut.durumlar["default"];
h.fraksiyon = "koy_haydut";
h.oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}];
k.crafting.koy_tezgah.tarif[1].gorunur = {"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">","deger":80,"hedef":"subject"}]};
yap("cagir:koy_haydut"); yap("uretildi:koy_tezgah:Köy Kılıcı");
```

```yanlis
var h = k.npcs.koy_haydut.durumlar["default"];
h.fraksiyon = "koy_haydut";
h.oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}];
k.crafting.koy_tezgah.tarif[1].gorunur = {"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">=","deger":80,"hedef":"subject"}]};
yap("uretildi:koy_tezgah:Köy Kılıcı");
```

## Her gün yeni iş
bravo: Oyuncunun yarın da gelmesi için bir sebebi var. Sahte mühürle gelen de iş alamıyor.
bolumler: scripts, settings
ac: scripts/koy_gunluk
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,0.5],"kontrol":["npcVur","sohbet","gun"],"esyalar":["stone_sword",{"id":"gold_nugget","ad":"§6Köy Mührü","lore":["§7Muhtarın güvendiği kişiye verilir."],"etiket":{"muhur":"koy"}}],"defterGoster":true}

Mührü olan oyuncu sohbete `!gorev` yazınca günün işini alacak: iki haydut. Script tek dosya, iki giriş kapısı var:

- `sohbet`: yazılanı okur, mühre bakar, kaç haydut kaldığını söyler.
- `olum`: haydut ölünce öldürenin defterine bir yazar. O gün yendiğin her haydut sayılır.

Mühre adıyla değil **etiketiyle** bakıyor. Örste adı "Köy Mührü" yapılan altın parçası işe yaramaz.

İki eksik var: ödeme satırları ve scripti olaylara bağlamak.

**Tuzak:** önce ödeyip sonra işaretlemek. Araya bir hata girerse oyuncu ödülü tekrar tekrar alır.

```kurulum
{"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n","koy_muhur":"function main(c)\n{\n    var e = mappet.createItem(\"minecraft:gold_nugget\", 1);\n    var nbt = e.getData();\n\n    nbt.setString(\"muhur\", \"koy\");\n    e.setData(nbt);\n    e.setDisplayName(\"§6Köy Mührü\");\n    e.addLore(\"§7Muhtarın güvendiği kişiye verilir.\");\n\n    c.getSubject().giveItem(e);\n}\n","koy_gunluk":"var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    // Sayı doldu: işaretle, 2 altın külçe ver, haber ver\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n"},"settings":{},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}],"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"npcs":{"koy_muhtar":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Muhtar\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_muhtar"}]}}},"koy_ayla":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Demirci Ayla\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_ayla"}]}}},"koy_haydut":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yol":8,"enCokCan":14,"hasar":1,"hasarGecikme":20,"dogar":true,"dogGecikme":100,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§cHaydut\");"}],"fraksiyon":"koy_haydut","oldu":[{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}]}}}},"canlilar":[{"npc":"koy_muhtar","x":-3.5,"z":5.5},{"npc":"koy_ayla","x":4.5,"z":5.5},{"npc":"koy_haydut","x":-4.5,"z":13.5},{"npc":"koy_haydut","x":0.5,"z":14.5},{"npc":"koy_haydut","x":4.5,"z":13.5}],"dialogues":{"koy_muhtar":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]},"koy_ayla":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"koy_tezgah"}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"koy_av":{"baslik":"§6Meydandaki Haydutlar","oyku":"Üç haydut meydana çöktü. Muhtar onları gönderecek birini arıyor.","hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":3,"nbt":"{State:{Id:\"koy_haydut\"}}","mesaj":"Haydutları gönder ${count}/${total}"}],"oduller":[{"id":"emerald","n":3}],"bitti":[{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}]}},"factions":{"koy_halk":{"baslik":"§aÇınar Köyü","renk":"#7fae5a","puan":50,"iliski":{"koy_haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":80,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]},"koy_haydut":{"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koy_halk":"aggressive"},"oyuncu":"aggressive"}},"crafting":{"koy_tezgah":{"baslik":"§6Ayla'nın Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Köy Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1,"ad":"§6Köy Kılıcı"}],"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">=","deger":80,"hedef":"subject"}]}}]}}}
```

```gorev
`sohbet` fonksiyonunun sonunu tamamla: `koy_odul` satırını 1 yap, **2 altın külçe** ver, haber ver. Sonra `sohbet` ve `olum` fonksiyonlarını doğru sunucu olaylarına bağla. İki haydut gönder ve ödülünü al.
```

```adimlar
1. Yorum satırının yerine sırayla: `defter.setNumber("koy_odul", 1);`
2. `p.giveItem(mappet.createItem("minecraft:gold_ingot", 2));`
3. `p.send("§aBugünün işi tamam. İki altın senin.");` **Kaydet**.
4. **Sunucu ayarları**, **Oyuncu: sohbet mesajı**, **+ Ekle**, **Script**: `koy_gunluk`, fonksiyon `sohbet`. **Tamam**.
5. **Varlık: öldü**, **+ Ekle**, **Script**: `koy_gunluk`, fonksiyon `olum`. **Tamam**, **Kapat**.
6. Sohbete `!gorev` yaz. İki haydut gönder, bir daha yaz. **Ertesi güne geç** düğmesiyle yeni işi gör.
```

```cozum
k.scripts.koy_gunluk = "var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    defter.setNumber(\"koy_odul\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 2));\n    p.send(\"§aBugünün işi tamam. İki altın senin.\");\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n";
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}];
k.settings.entity_death = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"olum","satirici":false,"kod":""}];
yap("sohbet:!gorev");
```

```baska
k.scripts.koy_gunluk = "var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    ode(p);\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n\nfunction ode(p)\n{\n    p.getStates().add(\"koy_odul\", 1);\n\n    var e = mappet.createItem(\"minecraft:gold_ingot\", 2);\n    p.giveItem(e);\n    p.sendActionBar(\"§aGünün işi bitti!\");\n}\n";
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}];
k.settings.entity_death = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"olum","satirici":false,"kod":""}];
yap("sohbet:!gorev");
```

```ipucu
Sıra: işaretle, ver, haber ver. Üç satır da `sohbet` fonksiyonunun kapanan süslü parantezinden önce durur.
```

```ipucu
Haydut ölüyor ama sayı değişmiyorsa **Varlık: öldü** olayı boştur ya da fonksiyon adı `olum` değildir.
```

```denetim
function yaz(d) { return d.is({ tur: "sohbet", yazi: "!gorev" }); }
function vur(d, n) { d.oldurt("mappet:npc", n, "koy_haydut"); }
dene("Komut işi anlatıyor", function (d) { yaz(d); d.olsun(d.gordu("2 haydut"), "!gorev yazıldı, cevap: \"" + d.sonMesaj() + "\". Oyuncu: sohbet mesajı olayı koy_gunluk / sohbet olmalı."); });
dene("Haydutlar sayılıyor, ödül geliyor", function (d) { yaz(d); vur(d, 2); d.olsun(d.puan("koy_sayi") === 2, "İki haydut öldü, defterdeki koy_sayi " + d.puan("koy_sayi") + ". Varlık: öldü olayı koy_gunluk / olum olmalı."); yaz(d); d.olsun(d.oyuncudaki("gold_ingot") === 2, "İş bitti, " + d.oyuncudaki("gold_ingot") + " altın külçe geldi, 2 olmalı."); });
dene("Günde bir kez", function (d) { yaz(d); vur(d, 2); yaz(d); yaz(d); yaz(d); d.olsun(d.oyuncudaki("gold_ingot") === 2, "Üç kez !gorev yazan oyuncuda " + d.oyuncudaki("gold_ingot") + " altın var. koy_odul satırı işaretlenmiyor."); d.gunAtla(1); yaz(d); d.olsun(d.puan("koy_odul") === 0 && d.puan("koy_sayi") === 0, "Ertesi gün iş yenilenmedi."); });
dene("Mühürsüze iş yok", function (d) { d.bosalt(); d.verAdli("gold_nugget", "§6Köy Mührü", 1); vur(d, 2); yaz(d); d.olsun(!d.oyuncudaki("gold_ingot"), "Örste adı değiştirilmiş altın parçasıyla ödül alındı."); });
dene("Ödülden önce işaret", function (d) { var s = d.k.scripts.koy_gunluk, a = s.search(/(setNumber|add)\(\s*["']koy_odul["']\s*,\s*1/), b = s.indexOf("giveItem"); d.olsun(a >= 0 && b >= 0 && a < b, "koy_odul satırı 1 yapılmadan önce eşya veriliyor. Önce işaretle, sonra ver."); });
dene("Vurmak yetmiyor", function (d) { yaz(d); d.ortam.hasar(d.tazeNpc("koy_haydut"), 1, d.oyuncu); d.bekle(2); d.olsun(d.puan("koy_sayi") === 0, "Haydut yalnızca yaralandı, defter onu ölmüş saydı. olum fonksiyonu Varlık: öldü olayına bağlanmalı."); });
```

```yanlis
k.scripts.koy_gunluk = "var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 2));\n    p.send(\"§aBugünün işi tamam. İki altın senin.\");\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n";
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}];
k.settings.entity_death = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"olum","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_gunluk = "var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    defter.setNumber(\"koy_odul\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 2));\n    p.send(\"§aBugünün işi tamam. İki altın senin.\");\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n";
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}];
k.settings.entity_death = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"main","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_gunluk = "var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 2));\n    defter.setNumber(\"koy_odul\", 1);\n    p.send(\"§aBugünün işi tamam. İki altın senin.\");\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n";
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}];
k.settings.entity_death = [{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"olum","satirici":false,"kod":""}];
```

## Baştan sona bir tur
bravo: Kapıdan günlük işe kadar hiçbir yerde takılmadın. Yaşayan bir köyün var.
bolumler: dialogues, quests, crafting, npcs, factions, scripts, regions, settings
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,0.5],"kontrol":["yuru","npc","npcVur","sohbet","gunluk"],"yerler":[["Köye gir",0.5,4.8],["Köyden çık",0.5,0.5]],"defterGoster":true}

Bütün parçalar yerinde. Şimdi yapımcı şapkanı çıkar, **ilk kez gelen bir arkadaş** ol. O panele bakmaz, yalnız oynar.

Bir şey daha var: dün akşam görevin adını kısalttın. `koy_avi` oldu `koy_av`. O günden beri köyde bir yer çalışmıyor.

**Tuzak:** Mappet bir kaydın adını değiştirince ona bağlı yerleri senin yerine düzeltmez, eksik bağı da söylemez. Ad değiştirdiysen eski adın geçtiği her yeri kendin bul.

```kurulum
{"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n","koy_muhur":"function main(c)\n{\n    var e = mappet.createItem(\"minecraft:gold_nugget\", 1);\n    var nbt = e.getData();\n\n    nbt.setString(\"muhur\", \"koy\");\n    e.setData(nbt);\n    e.setDisplayName(\"§6Köy Mührü\");\n    e.addLore(\"§7Muhtarın güvendiği kişiye verilir.\");\n\n    c.getSubject().giveItem(e);\n}\n","koy_gunluk":"var ADET = 2;\n\nfunction bugun()\n{\n    var t = new Date();\n\n    return t.getFullYear() + \"-\" + (t.getMonth() + 1) + \"-\" + t.getDate();\n}\n\nfunction muhurVar(p)\n{\n    var canta = p.getInventory();\n\n    for (var i = 0; i < canta.size(); i++)\n    {\n        if (canta.getStack(i).getData().getString(\"muhur\") === \"koy\") return true;\n    }\n\n    return false;\n}\n\nfunction yenile(p)\n{\n    var defter = p.getStates();\n\n    if (defter.getString(\"koy_gun\") === bugun()) return;\n\n    defter.setString(\"koy_gun\", bugun());\n    defter.setNumber(\"koy_sayi\", 0);\n    defter.setNumber(\"koy_odul\", 0);\n}\n\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!gorev\") return;\n\n    c.cancel();\n\n    if (!muhurVar(p))\n    {\n        p.send(\"§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.\");\n        return;\n    }\n\n    yenile(p);\n\n    var kalan = ADET - defter.getNumber(\"koy_sayi\");\n\n    if (defter.getNumber(\"koy_odul\") === 1)\n    {\n        p.send(\"§7Bugünlük bu kadar. Yarın yine gel.\");\n        return;\n    }\n\n    if (kalan > 0)\n    {\n        p.send(\"§6Bugünün işi: §f\" + kalan + \" haydut daha yen.\");\n        return;\n    }\n\n    defter.setNumber(\"koy_odul\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 2));\n    p.send(\"§aBugünün işi tamam. İki altın senin.\");\n}\n\nfunction olum(c)\n{\n    var olen = c.getSubject();\n    var p = c.getObject();\n\n    if (!p || !p.isPlayer() || !olen.isNPC()) return;\n    if (olen.getNpcId() !== \"koy_haydut\") return;\n\n    yenile(p);\n    p.getStates().add(\"koy_sayi\", 1);\n}\n"},"settings":{"player_chat":[{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"sohbet","satirici":false,"kod":""}],"entity_death":[{"tur":"script","siklik":1,"ad":"koy_gunluk","fonksiyon":"olum","satirici":false,"kod":""}]},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}],"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"items":{"0":{"id":"stone_sword","ad":"","lore":[]},"1":{"id":"iron_ingot","n":2},"2":{"id":"stick","n":1}},"npcs":{"koy_muhtar":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Muhtar\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_muhtar"}]}}},"koy_ayla":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Demirci Ayla\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_ayla"}]}}},"koy_haydut":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yol":8,"enCokCan":14,"hasar":1,"hasarGecikme":20,"dogar":true,"dogGecikme":100,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§cHaydut\");"}],"fraksiyon":"koy_haydut","oldu":[{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}]}}}},"canlilar":[{"npc":"koy_muhtar","x":-3.5,"z":5.5},{"npc":"koy_ayla","x":4.5,"z":5.5},{"npc":"koy_haydut","x":-4.5,"z":13.5},{"npc":"koy_haydut","x":0.5,"z":14.5},{"npc":"koy_haydut","x":4.5,"z":13.5}],"dialogues":{"koy_muhtar":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_avi","atla":false}],"bag":[[1,2],[1,3],[2,4]]},"koy_ayla":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"koy_tezgah"}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"koy_av":{"baslik":"§6Meydandaki Haydutlar","oyku":"Üç haydut meydana çöktü. Muhtar onları gönderecek birini arıyor.","hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":3,"nbt":"{State:{Id:\"koy_haydut\"}}","mesaj":"Haydutları gönder ${count}/${total}"}],"oduller":[{"id":"emerald","n":3}],"bitti":[{"tur":"script","siklik":1,"ad":"koy_muhur","fonksiyon":"","satirici":false,"kod":""}]}},"factions":{"koy_halk":{"baslik":"§aÇınar Köyü","renk":"#7fae5a","puan":50,"iliski":{"koy_haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":80,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]},"koy_haydut":{"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koy_halk":"aggressive"},"oyuncu":"aggressive"}},"crafting":{"koy_tezgah":{"baslik":"§6Ayla'nın Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Köy Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1,"ad":"§6Köy Kılıcı"}],"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"faction","degil":false,"veya":false,"id":"koy_halk","durum":"score","kiyas":">=","deger":80,"hedef":"subject"}]}}]}}}
```

```gorev
Köyü baştan sona oyna: gir, muhtarla konuş, haydutları gönder, ödülünü al, `Köy Kılıcı`nı döv, `!gorev` yaz. Takıldığın yerdeki kopuk bağı bul ve panelden düzelt.
```

```adimlar
1. **Köye gir**. Yazı çıktı mı, müzik başladı mı?
2. Muhtara sağ tıkla, "Yapabileceğim bir iş var mı?" yanıtını seç. Görev gelmiyor: kopuk bağ burada.
3. Paneli aç, **Diyaloglar**, `koy_muhtar`. Görev kutusunu seç, **Görev**: `koy_av`. **Kapat**.
4. Muhtarla yeniden konuş, görevi kabul et. Üç hayduda ikişer kez vur.
5. Muhtara dön, görevi tamamla. Üç zümrüt ve mühür gelir.
6. Ayla'ya tezgâhı sor, **Köy Kılıcı**'nı üret.
7. Sohbete `!gorev` yaz. Bugün üç haydut yendiğin için iki altının hazır.
```

```cozum
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("bolge:gir:0"); yap("npc:konus:koy_muhtar"); yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av"); yap("uretildi:koy_tezgah:Köy Kılıcı"); yap("sohbet:!gorev");
```

```baska
k.quests.koy_avi = k.quests.koy_av;
delete k.quests.koy_av;
yap("bolge:gir:0"); yap("npc:konus:koy_muhtar"); yap("gorev:alindi:koy_avi"); yap("gorev:bitti:koy_avi"); yap("uretildi:koy_tezgah:Köy Kılıcı"); yap("sohbet:!gorev");
```

```ipucu
Muhtar konuşuyor ama iş yanıtı boş dönüyor. O yanıtın altındaki **Görev** düğümü hangi kimliği arıyor, **Görevler** listesinde hangisi var?
```

```ipucu
Köy Kılıcı görünmüyorsa puanın 80 olmamıştır. Günlükteki Çınar Köyü çubuğuna bak ve bir haydut daha gönder.
```

```denetim
function av(d) { return Object.keys(d.k.quests)[0]; }
function sor(d, id) { d.konus("koy_muhtar"); var g = d.yanitla("bir iş var"); d.olsun(g && g.gorevler && g.gorevler.length, "Muhtara iş soruldu, görev gelmedi. Konuşmadaki Görev düğümü ile Görevler listesindeki ad aynı olmalı."); d.gorevDugme(id); }
dene("Köy karşılıyor", function (d) { d.isinla(0.5, 4.8); d.olsun(d.baslik().length && d.calan().length === 1, "Köye girince başlık ve müzik gelmedi."); });
dene("Kapıdan ödüle tek nefeste", function (d) {
  var id = av(d); d.isinla(0.5, 4.8); sor(d, id); d.olsun(d.gorev(id), "Görev kabul edildi ama günlükte yok."); d.oldurt("mappet:npc", 3, "koy_haydut"); sor(d, id);
  d.olsun(d.oyuncudaki("emerald") === 3, "Teslimden sonra " + d.oyuncudaki("emerald") + " zümrüt var, 3 olmalı."); d.olsun(d.oyuncudaki("gold_nugget"), "Köy mührü gelmedi.");
  d.olsun(d.tarafPuani("koy_halk") >= 80, "Üç hayduttan sonra köy puanı " + d.tarafPuani("koy_halk") + ", en az 80 olmalı."); d.konus("koy_ayla"); d.yanitla("kullanabilir miyim"); d.olsun(d.uret("Köy Kılıcı"), "Ayla'nın tezgâhında Köy Kılıcı üretilemedi.");
  d.is({ tur: "sohbet", yazi: "!gorev" }); d.olsun(d.oyuncudaki("gold_ingot") === 2, "Mühürlü oyuncu !gorev yazdı, iki altın gelmedi. Cevap: \"" + d.sonMesaj() + "\""); d.is({ tur: "sohbet", yazi: "!gorev" }); d.olsun(d.oyuncudaki("gold_ingot") === 2, "Günlük ödül ikinci kez verildi.");
});
dene("Turu kendin oynadın", function (d) { [[/^bolge:gir:0$/, "Köye gir düğmesiyle kapıdan geç."], [/^gorev:alindi:/, "Muhtardan görevi al."], [/^gorev:bitti:/, "Haydutları gönder, ödülü muhtardan al."], [/^uretildi:koy_tezgah:Köy Kılıcı$/, "Ayla'nın tezgâhında Köy Kılıcı'nı üret."], [/^sohbet:\s*!gorev/i, "Sohbete !gorev yaz."]].forEach(function (x) { d.olsun(d.yapti(x[0]), "Turda sıradaki durak: " + x[1]); }); });
```

```yanlis
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
```

```yanlis
yap("bolge:gir:0"); yap("npc:konus:koy_muhtar"); yap("sohbet:!gorev");
```

```yanlis
k.dialogues.koy_muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koy_av","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
k.settings.entity_death = [];
yap("bolge:gir:0"); yap("npc:konus:koy_muhtar"); yap("gorev:alindi:koy_av"); yap("gorev:bitti:koy_av"); yap("uretildi:koy_tezgah:Köy Kılıcı"); yap("sohbet:!gorev");
```

## Zor hali: gece saldırısı
bravo: Gündüz alışveriş, gece savunma. Baskının bir kere olduğunu da köyün defteri biliyor.
bolumler: scripts, regions
ac: scripts/koy_gece
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,0.5],"kontrol":["yuru","gece","npcVur"],"yerler":[["Köye gir",0.5,4.8],["Köyden çık",0.5,0.5]],"defterGoster":true}

Haydutlar artık yalnız **gece** gelsin. Gündüz köy sakin, hava kararınca üç haydut iner, sabah kalanlar dağılır.

Bölgenin bir üçüncü kapısı var: **tik**. İçeride biri oldukça çalışır, köy boşken hiç çalışmaz. Buradaki bölge saniyede bir kez bakıyor. `dagit(c)` ve `baskin(c)` hazır, karar satırları eksik.

`getTime() % 24000` günün saatidir: 13000 ile 23000 arası gecedir.

**Tuzak:** "köyde haydut kalmadıysa yolla" dersen baskın hiç bitmez. Oyuncu üçünü yener, bir saniye sonra üç tane daha gelir. Bu gece baskın **oldu mu**, onu bilmen gerekir. Bu köyün bilgisi, oyuncunun değil: **sunucunun** defterinde durur.

```kurulum
{"scripts":{"koy_kapi":"function sustur(c)\n{\n    var defter = c.getSubject().getStates();\n    var tutamac = defter.getString(\"koy_muzik\");\n\n    if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);\n\n    defter.reset(\"koy_muzik\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var selam = defter.has(\"koy_tanidik\") ? \"§7Yine hoş geldin \" + p.getName() : \"§7Hoş geldin, yabancı\";\n\n    defter.setNumber(\"koy_tanidik\", 1);\n    p.sendTitleDurations(10, 40, 10);\n    p.sendTitle(\"§6Çınar Köyü\");\n    p.sendSubtitle(selam);\n\n    sustur(c);\n    defter.setString(\"koy_muzik\", p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0) || \"\");\n}\n\nfunction cikis(c)\n{\n    sustur(c);\n}\n","koy_gece":"var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var saat = c.getWorld().getTime() % 24000;\n\n    // Gündüzse: dagit(c), koy_baskin 0 olsun, bitir\n    // Bu gece baskın olduysa: bitir\n    // Yoksa: koy_baskin 1 olsun, baskin(c)\n}\n"},"blocks":[{"id":"region","ad":"Köy","x":0,"y":64,"z":12,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":20,"giris":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[{"tur":"script","siklik":1,"ad":"koy_kapi","fonksiyon":"cikis","satirici":false,"kod":""}],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":9,"by":4,"bz":9}]}],"sounds":{"koy_muzigi":{"dosya":"Köy Müziği.mp3","mb":4.2,"sn":96}},"items":{"0":{"id":"stone_sword","ad":"","lore":[]}},"npcs":{"koy_muhtar":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Muhtar\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_muhtar"}]}}},"koy_ayla":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Demirci Ayla\");"}],"etkilesim":[{"tur":"dialogue","ad":"koy_ayla"}]}}},"koy_haydut":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yol":8,"enCokCan":14,"hasar":1,"hasarGecikme":20,"dogar":false,"dogGecikme":0,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§cHaydut\");"}],"fraksiyon":"koy_haydut","oldu":[{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koy_halk 10"}]}}}},"canlilar":[{"npc":"koy_muhtar","x":-3.5,"z":5.5},{"npc":"koy_ayla","x":4.5,"z":5.5}],"factions":{"koy_halk":{"baslik":"§aÇınar Köyü","renk":"#7fae5a","puan":50,"iliski":{"koy_haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":80,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]},"koy_haydut":{"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koy_halk":"aggressive"},"oyuncu":"aggressive"}}}
```

```gorev
`main` gündüz haydutları dağıtsın ve sunucu defterinde `koy_baskin` satırını 0 yapsın. Gece, o gece daha önce baskın olmadıysa `koy_baskin` 1 olsun ve baskın başlasın. Scripti bölgenin tik tetikleyicisine bağla.
```

```adimlar
1. Gündüz bekçisi: `if (saat < 13000 || saat > 23000)`. İçinde `dagit(c);`, `koy.setNumber("koy_baskin", 0);`, `return;`
2. Gece bekçisi: `if (koy.getNumber("koy_baskin") === 1) return;`
3. Sonra `koy.setNumber("koy_baskin", 1);` ve `baskin(c);` **Kaydet**.
4. **Bölgeler**, **Köy**, **Oyuncu/varlık tik tetikleyicisi**, **+ Ekle**, **Script**: `koy_gece`. Fonksiyon boş kalsın. **Tamam**, **Kapat**.
5. **Köye gir**, **Gece** kutusunu aç, haydutları gönder. Yenileri geliyor mu?
```

```cozum
k.scripts.koy_gece = "var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var saat = c.getWorld().getTime() % 24000;\n\n    if (saat < 13000 || saat > 23000)\n    {\n        dagit(c);\n        koy.setNumber(\"koy_baskin\", 0);\n        return;\n    }\n\n    if (koy.getNumber(\"koy_baskin\") === 1) return;\n\n    koy.setNumber(\"koy_baskin\", 1);\n    baskin(c);\n}\n";
k.blocks[0].tik = [{"tur":"script","siklik":1,"ad":"koy_gece","fonksiyon":"","satirici":false,"kod":""}];
```

```baska
k.scripts.koy_gece = "var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction geceMi(c)\n{\n    var saat = c.getWorld().getTime() % 24000;\n\n    return saat >= 13000 && saat <= 23000;\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var gece = geceMi(c);\n\n    if (gece && !koy.has(\"koy_baskin\"))\n    {\n        koy.setNumber(\"koy_baskin\", 1);\n        baskin(c);\n    }\n    else if (!gece && koy.has(\"koy_baskin\"))\n    {\n        koy.reset(\"koy_baskin\");\n        dagit(c);\n    }\n}\n";
k.blocks[0].tik = [{"tur":"script","siklik":1,"ad":"koy_gece","fonksiyon":"","satirici":false,"kod":""}];
```

```ipucu
Üç karar, yukarıdan aşağıya: gündüz mü, bu gece oldu mu, yoksa başlat. İlk ikisi `return` ile biter.
```

```ipucu
Gece oldu ama kimse gelmiyorsa önce bölgenin içinde olduğuna, sonra tik tetikleyicisine bak.
```

```denetim
function say(d) { var h = d.olay("scripthatasi")[0]; d.olsun(!h, h ? "koy_gece hata verdi: " + h.hata.mesaj : ""); return d.npcler("koy_haydut").length; }
dene("Gündüz köy sakin", function (d) { d.gece(false); d.isinla(0.5, 4.8); d.bekle(60); d.olsun(say(d) === 0, "Gündüz vakti köyde " + say(d) + " haydut var."); });
dene("Gece üç haydut iniyor", function (d) { d.gece(); d.isinla(0.5, 4.8); d.bekle(40); d.olsun(say(d) === 3, "Gece köyde " + say(d) + " haydut var, 3 olmalı. Tik tetikleyicisi koy_gece scriptine bağlı mı?"); });
dene("Bir gecede tek baskın", function (d) { d.gece(); d.isinla(0.5, 4.8); d.bekle(40); d.npcler("koy_haydut").forEach(function (v) { d.ortam.hasar(v, 999, d.oyuncu); }); d.bekle(100); d.olsun(say(d) === 0, "Üç haydut yenildi, beş saniye sonra köyde yine " + say(d) + " haydut var. Baskının olduğunu sunucu defterine yaz."); });
dene("Sabah dağılıyor, ertesi gece yine geliyor", function (d) { d.gece(); d.isinla(0.5, 4.8); d.bekle(40); d.olsun(say(d) === 3, "İlk gece " + say(d) + " haydut geldi, 3 olmalı."); d.gece(false); d.bekle(40); d.olsun(say(d) === 0, "Sabah oldu, köyde hâlâ " + say(d) + " haydut var."); d.gece(); d.bekle(40); d.olsun(say(d) === 3, "İkinci gece " + say(d) + " haydut geldi. Gündüz koy_baskin satırı 0 olmalı."); });
dene("Baskını sunucu hatırlıyor", function (d) { d.gece(); d.isinla(0.5, 4.8); d.bekle(40); d.olsun(d.durum("koy_baskin", false) === null, "koy_baskin oyuncunun defterine yazıldı. Köye ikinci giren oyuncu yeni bir baskın başlatır: c.getServer().getStates() kullan."); d.olsun(d.durum("koy_baskin") === 1, "Baskın başladı ama sunucu defterinde koy_baskin 1 değil."); });
```

```yanlis
k.scripts.koy_gece = "var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var saat = c.getWorld().getTime() % 24000;\n\n    if (saat < 13000 || saat > 23000)\n    {\n        dagit(c);\n        koy.setNumber(\"koy_baskin\", 0);\n        return;\n    }\n\n    if (haydutlar(c).length) return;\n\n    baskin(c);\n}\n";
k.blocks[0].tik = [{"tur":"script","siklik":1,"ad":"koy_gece","fonksiyon":"","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_gece = "var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var saat = c.getWorld().getTime() % 24000;\n\n    if (saat < 13000 || saat > 23000)\n    {\n        dagit(c);\n        return;\n    }\n\n    if (koy.getNumber(\"koy_baskin\") === 1) return;\n\n    koy.setNumber(\"koy_baskin\", 1);\n    baskin(c);\n}\n";
k.blocks[0].tik = [{"tur":"script","siklik":1,"ad":"koy_gece","fonksiyon":"","satirici":false,"kod":""}];
```

```yanlis
k.scripts.koy_gece = "var SAYI = 3;\nvar YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];\n\nfunction haydutlar(c)\n{\n    var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));\n    var l = [];\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isNPC() && yakin[i].getNpcId() === \"koy_haydut\") l.push(yakin[i]);\n    }\n\n    return l;\n}\n\nfunction dagit(c)\n{\n    var l = haydutlar(c);\n\n    for (var i = 0; i < l.length; i++) l[i].remove();\n}\n\nfunction baskin(c)\n{\n    for (var i = 0; i < SAYI; i++)\n    {\n        c.getWorld().spawnNpc(\"koy_haydut\", YER[i][0], 64, YER[i][1]);\n    }\n\n    c.send(\"§cHaydutlar köye indi!\");\n}\n\nfunction main(c)\n{\n    var koy = c.getServer().getStates();\n    var saat = c.getWorld().getTime() % 24000;\n\n    if (saat < 13000 || saat > 23000)\n    {\n        dagit(c);\n        koy.setNumber(\"koy_baskin\", 0);\n        return;\n    }\n\n    if (koy.getNumber(\"koy_baskin\") === 1) return;\n\n    koy.setNumber(\"koy_baskin\", 1);\n    baskin(c);\n}\n";
```

## Kendi oyununda yap
bravo: On iki maddenin on ikisi de tamam. Bu köye artık başkasını çağırabilirsin.

Aynı köyü kendi dünyanda kur. Sırayı bozma: bölge, NPC, konuşma, görev, itibar, tezgâh, günlük iş. Her maddeyi kurar kurmaz oyna, sonra işaretle.

Bitince **yedek al**: dünyadan çık, dünyanın klasörünü olduğu gibi kopyala. Görevler, konuşmalar ve scriptler içindeki `mappet` klasöründedir. Bölge blokları ile meydandaki NPC'ler ise dünyanın kendi dosyalarında durur, o yüzden klasörün tamamı gerekir. Köyü tek zip yapıp başka sunucuya taşımayı zor seviyede göreceksin.

```liste
- **Giriş yazısı:** bölge bloğunu koy, girişini `koy_kapi` scriptine bağla, köye yürü :: Yaratıcı modda bölgeye sağ tıklayınca ayarları açılır. Kendi köyünün adını yaz.
- **Müzik:** ses dosyanı **Sesler** bölümüne yükle, köye girip çık :: Kimliği scriptteki adla aynı olmalı. Beş kez girip çık, tek müzik duymalısın.
- **Üç NPC:** muhtar, demirci ve haydutları NPC aracıyla yerlerine koy :: Kaydı sonradan değiştirirsen dünyadakini yeniden koy.
- **Konuşma:** muhtara ve demirciye sağ tıkla, bütün yanıtları tek tek dene :: Hiç açılmıyorsa giriş düğümü seçilmemiştir.
- **Görev kabulü:** görevi muhtardan al :: Görev sağ üstte ve günlükte (`J`) görünür.
- **İlerleme:** bir haydut yen, sayacın 1 olduğunu gör :: Artmıyorsa Eşleşen NBT kutusundaki kimliğe bak. Hayatta kalma modunda dene.
- **Teslim:** muhtara dön ve görevi tamamla :: Aynı yanıt bu kez tamamlama düğmesini gösterir.
- **Ödül:** zümrütleri ve mührü say :: Görevi bir daha almayı dene. Bir kez verilsin istiyorsan görevi zincire koy.
- **İtibar:** günlükte köyün çubuğuna bak :: Çubuk ilk puandan sonra görünür.
- **Üretim:** tezgâhta Köy Kılıcı'nı döv :: Tarif yoksa puanın 80'in altındadır. Masayı kapatıp yeniden aç.
- **Çıkıp girince sürüyor:** oyundan çık, gir, köye yürü ve `!gorev` yaz :: Köy seni adınla karşılamalı, bugünün işi kaldığı yerden sürmeli.
- **İki oyuncu:** bir arkadaşını çağır, hiç yardım etmeden izle :: Takıldığı her yer senin düzelteceğin yerdir. Birinin yendiği haydut ötekine puan vermemeli.
```

## Son

Orta seviyenin sonundasın. Bugün yeni bir emir öğrenmedin ama daha zorunu yaptın: ayrı ayrı çalışan yedi parçayı tek bir hikâyeye bağladın.

- Önce kâğıt: parça, ad, neye bağlı.
- Bir önek seç ve ondan şaşma.
- Panel yetiyorsa paneli kullan, hatırlamak ve karar vermek gerekiyorsa script yaz.
- Bir parça koy, bir kez oyna.

Köyün scriptlerine üç ay sonra yeniden bakacaksın. O gün ne yaptığını on saniyede anlayabilecek misin? Zor seviye tam buradan başlıyor: sıradaki ders **Ad ve tek iş**.
