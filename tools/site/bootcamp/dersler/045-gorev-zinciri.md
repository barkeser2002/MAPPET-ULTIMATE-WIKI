# Görev zinciri ve teslim
slug: gorev-zinciri
seviye: orta
bolum: Görev, fraksiyon, üretim
sure: 14
simge: chainmail_helmet
ozet: Muhtar birinci görevi verir, teslim alır, ikincisini açar. Bekçi de sana kapıyı koddan sorarak açar.
hedef: Görevleri sıraya dizecek, diyalogdan verip diyalogda teslim alacak, durumlarını scriptten soracaksın.

Geçen derste görevi kendine komutla verdin. Oyuncun komut yazamaz. O, muhtara sağ tıklar, "iş var mı?" der, görevi alır, bitirince geri döner.

Bu derste önce tek görevi muhtarın ağzına koyacaksın. Sonra görevleri **zincire** dizeceksin: biri teslim edilmeden öteki açılmayacak.

## Görev muhtardan
bravo: Kabul et, git, bitir, dön, Tamamla. Oyuncunun bildiği görev düzeni bu.
bolumler: dialogues, quests
ac: dialogues/muhtar
ortam: {"dunya":"meydan","kip":0,"kontrol":["npc","vur","canavar","gunluk","sohbet"],"varliklar":[["zombie",-6.5,13.5],["zombie",0.5,15.5],["zombie",7.5,13.5]],"konum":[0.5,1.5],"canavar":"hafif"}

Muhtar hazır, diyaloğu da var: bir karşılama ve iki yanıt. "Yapabileceğim bir iş var mı?" yanıtının altı boş, konuşma orada bitiyor.

Diyalog düzenleyicisinde **Görev** adında bir düğüm türü var. Oyuncuya görev kartını gösterir ve üç halini kendisi ayırır:

| Oyuncunun hali | Kartta çıkan |
| --- | --- |
| Görevi almamış | **Kabul et** düğmesi |
| Görevi sürüyor | hedefler ve sayılar |
| Hedefler tamam | **Tamamla** düğmesi |

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"muhtar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Muhtar\");"}], "etkilesim": [{"tur": "dialogue", "ad": "muhtar"}]}}}}, "canlilar": [{"npc": "muhtar", "x": -1.5, "z": 6.5}], "dialogues": {"muhtar": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Köyün derdi bitmiyor."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Yapabileceğim bir iş var mı?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Kolay gelsin."}], "bag": [[1, 2], [1, 3]]}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "emerald", "n": 3}]}}}
```

```gorev
Oyuncu "Yapabileceğim bir iş var mı?" deyince `koruyucu` görevi çıksın. Sonra muhtarla konuş, görevi al, bitir, teslim et.
```

```adimlar
1. "Yapabileceğim bir iş var mı?" kutusunu seç, **Düğüm ekle...**, **Görev**. Görev kutusundan `koruyucu` seç.
2. Yanıtın altındaki yuvarlağa bas, sonra yeni kutuya bas. Aralarında çizgi çıkar.
3. **Kapat**, muhtara sağ tıkla, soruyu seç, **Kabul et**.
4. Üç zombiyi yen, muhtara dön, **Tamamla**.
```

```cozum
k.dialogues.muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koruyucu","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:alindi:koruyucu");
```

```ipucu
Düğümü yanıta bağla, tepkiye değil. Görev ekranı açılınca o andaki yanıtlar silinir: tepkiye bağlarsan "Kolay gelsin." hiç görünmez.
```

```denetim
dene("Soruyu sorunca görev çıkıyor", function (d) { var g = d.diyalog("muhtar"); d.olsun(g, "Muhtarın diyaloğu açılmıyor. Giriş düğümüne dokunma."); d.olsun(!g.gorevler, "Görev, daha soru sorulmadan çıktı ve yanıtlar kayboldu. Düğümü tepkiye değil yanıta bağla."); g = d.yanitla("iş var mı"); d.olsun(g && g.gorevler, d.k.dialogues.muhtar.dugum.some(function (x) { return x.tur === "gorev"; }) ? "Görev düğümü var ama yanıta bağlı değil: konuşma kapandı." : "Yanıttan sonra görev çıkmadı. Bir Görev düğümü ekle."); d.olsun(g.gorevler.length && g.gorevler[0].id === "koruyucu", "Görev düğümünde koruyucu seçili değil."); });
dene("Muhtar teslim alıyor ve ödülü veriyor", function (d) { d.diyalog("muhtar"); d.yanitla("iş var mı"); d.gorevDugme("koruyucu"); d.olsun(d.gorev("koruyucu"), "Kabul et düğmesi görevi vermedi."); d.oldurt("zombie", 3); d.diyalog("muhtar"); var g = d.yanitla("iş var mı"); d.olsun(g && g.gorevler && g.gorevler[0].durum === "bitti", "Hedefler tamam ama Tamamla düğmesi çıkmadı."); d.gorevDugme("koruyucu"); d.olsun(d.oyuncudaki("emerald") === 3, "Teslimden sonra üç zümrüt gelmedi."); }, { varliklar: [] });
dene("Görevi muhtardan aldın", function (d) { d.olsun(d.yapti(/^gorev:alindi:koruyucu/), "Muhtarla konuş ve Kabul et düğmesine bas."); });
```

```yanlis
k.dialogues.muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koruyucu","atla":false}],"bag":[[1,2],[1,3]]};
yap("gorev:alindi:koruyucu");
```

```yanlis
k.dialogues.muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"koruyucu","atla":false}],"bag":[[1,2],[1,3],[1,4]]};
yap("gorev:alindi:koruyucu");
```

```yanlis
k.dialogues.muhtar = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Köyün derdi bitmiyor."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Yapabileceğim bir iş var mı?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Kolay gelsin."},{"no":4,"tur":"gorev","x":20,"y":220,"gorev":"","atla":false}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:alindi:koruyucu");
```

## İki halka
bravo: İkinci görev, birincisi teslim edilince açıldı. Diyaloğa hiç dokunmadın.
bolumler: chains, quests, dialogues
ac: chains/koy
ortam: {"dunya":"meydan","kip":0,"kontrol":["npc","vur","canavar","gunluk","sohbet"],"varliklar":[["zombie",-6.5,13.5],["zombie",0.5,15.5],["zombie",7.5,13.5],["skeleton",-7.5,10.5],["skeleton",8.5,10.5]],"konum":[0.5,1.5],"canavar":"hafif"}

Muhtarın ikinci işi köpeğine kemik bulmak. Diyaloğa ikinci bir Görev düğümü koyabilirdin, ama o zaman "önce hangisi?" sorusunu koşullarla sen yanıtlardın.

**Görev zinciri** bunu çözer. Her kutu bir görevdir, ok "bu bitince şu" demektir. Üstüne ok gelmeyen kutu ilk görevdir; giriş işareti gerekmez.

Her halkada iki isim yazar:

- **Görev sağlayıcı:** görevi kim verir?
- **Görev alıcı:** bitince kim teslim alır?

Diyalogdaki **Görev zinciri** düğümünde de bir isim var: **Özne**. Muhtarın diyaloğunda `muhtar` yazıyor. Bu isimler yalnız birbirini tutan etiketlerdir: harfi harfine aynı olmalı.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"muhtar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Muhtar\");"}], "etkilesim": [{"tur": "dialogue", "ad": "muhtar"}]}}}}, "canlilar": [{"npc": "muhtar", "x": -1.5, "z": 6.5}], "dialogues": {"muhtar": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Köyün derdi bitmiyor."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Yapabileceğim bir iş var mı?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Kolay gelsin."}, {"no": 4, "tur": "zincir", "x": 20, "y": 220, "zincir": "koy", "kisi": "muhtar"}], "bag": [[1, 2], [1, 3], [2, 4]]}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "emerald", "n": 3}]}, "kemik": {"baslik": "§6Köpeğin Payı", "oyku": "Muhtarın köpeği aç. Ona dört kemik getir.", "hedefler": [{"tur": "topla", "esya": {"id": "bone", "n": 4}}], "oduller": [{"id": "bread", "n": 5}]}}, "chains": {"koy": {"dugum": [{"no": 1, "tur": "halka", "gorev": "koruyucu", "veren": "muhtar", "alan": "muhtar", "x": 40, "y": 20}], "bag": []}}}
```

```gorev
`koy` zincirine `kemik` görevini ekle: `koruyucu` teslim edilince muhtar onu versin ve yine muhtar teslim alsın. Sonra muhtara git, ilk görevi al.
```

```adimlar
1. **Düğüm ekle...**, **Görev**: `kemik`.
2. Görev sağlayıcı `muhtar`, görev alıcı `muhtar`.
3. `koruyucu` kutusunun altındaki yuvarlağa, sonra `kemik` kutusuna bas.
4. **Kapat**, muhtarla konuş, görevi al. İstersen ikisini de bitir.
```

```cozum
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130}],"bag":[[1,2]]};
yap("gorev:alindi:koruyucu");
```

```ipucu
Muhtar iki görevi birden sunuyorsa ok yoktur: bağlanmamış her kutu "ilk görev" sayılır.
```

```denetim
dene("Başta yalnız koruyucu var", function (d) { var l = d.zincir("koy", "muhtar"); d.olsun(l.length < 2, "Muhtar iki görevi birden sunuyor: kutular birbirine bağlı değil."); d.olsun(l[0] === "koruyucu:sunulur", l[0] ? "İlk sunulan görev " + l[0].split(":")[0] + ". Ok koruyucu kutusundan kemik kutusuna gitmeli." : "Muhtar hiç görev sunmuyor."); });
dene("Teslimden sonra kemik açılıyor", function (d) { d.gorevAl("koruyucu"); d.oldurt("zombie", 3); d.olsun(d.zincir("koy", "muhtar")[0] === "koruyucu:bitti", "koruyucu bitti ama muhtar teslim almıyor. Halkadaki isimlere dokunma."); d.sistem.gorevVer(d.oyuncu, "koruyucu"); var l = d.zincir("koy", "muhtar"), z = d.k.chains.koy.dugum.filter(function (g) { return g.gorev === "kemik"; })[0]; d.olsun(z, "Zincirde kemik görevi yok."); d.olsun(l[0] === "kemik:sunulur", z.veren !== "muhtar" ? "kemik kutusunun görev sağlayıcısı \"" + z.veren + "\". Diyalogdaki Özne ile aynı olmalı: muhtar" : "koruyucu teslim edildi, kemik açılmadı. Oku kontrol et."); }, { varliklar: [] });
dene("Muhtar kemikleri teslim alıyor", function (d) { d.gorevAl("koruyucu"); d.sistem.gorevVer(d.oyuncu, "koruyucu"); d.gorevAl("kemik"); d.topla("bone", 4); d.olsun(d.zincir("koy", "muhtar")[0] === "kemik:bitti", "Kemikler toplandı, muhtar teslim almıyor. Görev alıcı kutusuna muhtar yaz."); }, { varliklar: [] });
dene("İlk görevi muhtardan aldın", function (d) { d.olsun(d.yapti(/^gorev:alindi:koruyucu/), "Muhtarla konuş ve görevi kabul et."); });
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130}],"bag":[]};
yap("gorev:alindi:koruyucu");
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"Muhtar","alan":"muhtar","x":40,"y":130}],"bag":[[1,2]]};
yap("gorev:alindi:koruyucu");
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"","x":40,"y":130}],"bag":[[1,2]]};
yap("gorev:alindi:koruyucu");
```

## Biri verir, öteki alır
bravo: Muhtar gönderdi, bekçi teslim aldı. Oyuncuyu bir yerden bir yere yürüttün.
bolumler: chains, dialogues, quests
ac: chains/koy
ortam: {"dunya":"meydan","kip":0,"kontrol":["npc","gunluk","sohbet"],"konum":[0.5,1.5],"defter":{"quests.koruyucu":1,"quests.kemik":1}}

Son görev `haber`: muhtar seni bekçiye gönderiyor. Hedefi bir **diyalog okuma** hedefi, yani bekçiyle konuşunca tamam sayılıyor. Veren muhtar, teslim alan bekçi olacak.

Zinciri bekçinin diyaloğuna da koyman gerek. Zincir aynı zincirdir, yalnız **Özne** değişir: orada soran bekçidir.

İlk iki görevi bitirmiş sayıldın, muhtar doğrudan üçüncüyü verecek.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"muhtar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Muhtar\");"}], "etkilesim": [{"tur": "dialogue", "ad": "muhtar"}]}}}, "bekci": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§7Bekçi\");"}], "etkilesim": [{"tur": "dialogue", "ad": "bekci"}]}}}}, "canlilar": [{"npc": "muhtar", "x": -1.5, "z": 6.5}, {"npc": "bekci", "x": 3.5, "z": 6.5}], "dialogues": {"muhtar": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Köyün derdi bitmiyor."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Yapabileceğim bir iş var mı?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Kolay gelsin."}, {"no": 4, "tur": "zincir", "x": 20, "y": 220, "zincir": "koy", "kisi": "muhtar"}], "bag": [[1, 2], [1, 3], [2, 4]]}, "bekci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Dur! Kim gönderdi seni?", "okundu": true}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Muhtar gönderdi."}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Yanlış geldim."}], "bag": [[1, 2], [1, 3]]}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "emerald", "n": 3}]}, "kemik": {"baslik": "§6Köpeğin Payı", "oyku": "Muhtarın köpeği aç. Ona dört kemik getir.", "hedefler": [{"tur": "topla", "esya": {"id": "bone", "n": 4}}], "oduller": [{"id": "bread", "n": 5}]}, "haber": {"baslik": "§6Bekçiye Haber", "oyku": "Bekçiye git, seni tanısın.", "hedefler": [{"tur": "durum", "mesaj": "Bekçiyle konuş", "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "dialogue", "degil": false, "veya": false, "id": "bekci", "isaret": "", "hedef": "subject"}]}}], "oduller": [{"id": "compass", "n": 1}]}}, "chains": {"koy": {"dugum": [{"no": 1, "tur": "halka", "gorev": "koruyucu", "veren": "muhtar", "alan": "muhtar", "x": 40, "y": 20}, {"no": 2, "tur": "halka", "gorev": "kemik", "veren": "muhtar", "alan": "muhtar", "x": 40, "y": 130}], "bag": [[1, 2]]}}}
```

```gorev
`haber` görevini zincirin sonuna ekle: **muhtar** versin, **bekçi** teslim alsın. "Muhtar gönderdi." yanıtından sonra bekçi zincire baksın. Sonra oyna: muhtardan al, bekçiye teslim et.
```

```adimlar
1. Zincire `haber` kutusunu ekle: sağlayıcı `muhtar`, alıcı `bekci`. `kemik` kutusunu ona bağla.
2. **Diyaloglar**, **bekci**: **Düğüm ekle...**, **Görev zinciri**. Zincir `koy`, Özne `bekci`.
3. "Muhtar gönderdi." yanıtını bu düğüme bağla.
4. **Kapat**. Muhtarla konuş, görevi al. Bekçiyle konuş, **Tamamla**.
```

```cozum
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130},{"no":3,"tur":"halka","gorev":"haber","veren":"muhtar","alan":"bekci","x":40,"y":240}],"bag":[[1,2],[2,3]]};
k.dialogues.bekci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim gönderdi seni?","okundu":true},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Muhtar gönderdi."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Yanlış geldim."},{"no":4,"tur":"zincir","x":20,"y":220,"zincir":"koy","kisi":"bekci"}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:bitti:haber");
```

```ipucu
Bekçi "başka görev yok" diyorsa üç yazıya bak: halkadaki görev alıcı, bekçinin diyaloğundaki Özne, seçilen zincir. İlk ikisi harfi harfine aynı olmalı: `bekci`.
```

```denetim
dene("Muhtar haberi veriyor", function (d) { var l = d.zincir("koy", "muhtar"); d.olsun(l[0] === "haber:sunulur", d.k.chains.koy.dugum.some(function (g) { return g.gorev === "haber"; }) ? "haber zincirde ama muhtar sunmuyor. Görev sağlayıcısını ve oku kontrol et." : "Zincirde haber görevi yok."); });
dene("Sırası gelmeden verilmiyor", function (d) { var l = d.zincir("koy", "muhtar"); d.olsun(l.length === 1 && l[0] === "koruyucu:sunulur", "Yeni oyuncuya haber de sunuluyor. kemik kutusunu haber kutusuna bağla."); }, { defter: {} });
dene("Bekçi teslim alıyor", function (d) { d.gorevAl("haber"); d.diyalog("bekci"); var g = d.yanitla("Muhtar"); d.olsun(g && g.gorevler, "Bekçinin \"Muhtar gönderdi.\" yanıtından sonra görev ekranı çıkmıyor. Zincir düğümünü ekle ve yanıta bağla."); d.olsun(g.gorevler.length, "Bekçi \"başka görev yok\" diyor. Halkadaki görev alıcı ile bu düğümün Özne yazısı aynı olmalı: bekci"); d.gorevDugme("haber"); d.olsun(d.oyuncudaki("compass"), "Teslimden sonra pusula gelmedi."); });
dene("Bekçiye teslim ettin", function (d) { d.olsun(d.yapti(/^gorev:bitti:haber/), "Muhtardan haber görevini al, bekçiye götür, Tamamla'ya bas."); });
dene("Kemik bitmeden haber yok", function (d) { var l = d.zincir("koy", "muhtar"); d.olsun(!l.some(function (x) { return /^haber/.test(x); }), "Kemik görevi bitmeden haber de sunuluyor. haber kutusunun oku koruyucu'dan değil, kemik kutusundan gelmeli."); }, { defter: { "quests.koruyucu": 1 } });
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130},{"no":3,"tur":"halka","gorev":"haber","veren":"muhtar","alan":"bekci","x":40,"y":240}],"bag":[[1,2],[2,3]]};
k.dialogues.bekci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim gönderdi seni?","okundu":true},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Muhtar gönderdi."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Yanlış geldim."},{"no":4,"tur":"zincir","x":20,"y":220,"zincir":"koy","kisi":"muhtar"}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:bitti:haber");
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130},{"no":3,"tur":"halka","gorev":"haber","veren":"muhtar","alan":"muhtar","x":40,"y":240}],"bag":[[1,2],[2,3]]};
k.dialogues.bekci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim gönderdi seni?","okundu":true},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Muhtar gönderdi."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Yanlış geldim."},{"no":4,"tur":"zincir","x":20,"y":220,"zincir":"koy","kisi":"bekci"}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:bitti:haber");
```

```yanlis
k.chains.koy = {"dugum":[{"no":1,"tur":"halka","gorev":"koruyucu","veren":"muhtar","alan":"muhtar","x":40,"y":20},{"no":2,"tur":"halka","gorev":"kemik","veren":"muhtar","alan":"muhtar","x":40,"y":130},{"no":3,"tur":"halka","gorev":"haber","veren":"muhtar","alan":"bekci","x":40,"y":240}],"bag":[[1,2]]};
k.dialogues.bekci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim gönderdi seni?","okundu":true},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Muhtar gönderdi."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Yanlış geldim."},{"no":4,"tur":"zincir","x":20,"y":220,"zincir":"koy","kisi":"bekci"}],"bag":[[1,2],[1,3],[2,4]]};
yap("gorev:bitti:haber");
```

## Tekrar alınabilir görev

Muhtarın köpeği ertesi gün yine acıkır. Halkadaki **Yeniden almaya izin ver** kutusu bunun içindir: zincir bitince görev baştan sunulur.

`quests.kemik` satırı her teslimde bir artar. Bu görevi üç kez teslim eden oyuncunun defterinde ne yazar?

```secenek
- [x] quests.kemik = 3 :: Evet. Kaçıncı kez yaptığını oradan okursun: "10 kez getirene özel ödül" gibi.
- [ ] quests.kemik = 1 :: 1, yalnız ilk teslimden sonraki değerdir.
- [ ] Satır silinir :: Satır kalıcıdır. Yalnız "Yeniden almaya izin ver" kapalıyken de görevin bir daha sunulmamasını o sağlar.
```

## Kapı, koddan soruyor
bravo: Dört hal, dört cevap. Oyuncu ne yapacağını hep biliyor.
bolumler: scripts
ac: scripts/kapi
ortam: {"kontrol":["yuru","npc","vur","canavar"],"kip":0,"konum":[1,-1.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,65,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]],"canavar":"hafif","canavarYeri":[0.5,2.5],"defterGoster":true,"varliklar":[["zombie",-3.5,3.5],["zombie",2.5,4.5],["zombie",5.5,2.5]],"yerler":[["Kapıya yürü",0.5,4],["Geri çekil",1,-1.5]]}

Kapının önünde bir bölge var. Oyuncu içine girince `kapi` scripti çalışıyor. Kapıyı da yayıcı açıyor: sunucunun defterinde `kapi_acik` 1 olunca.

Görevlerin kod tarafındaki kapısı `p.getQuests()`:

| Yazdığın | Ne yapar |
| --- | --- |
| `has("koruyucu")` | Görev şu an elinde mi? |
| `isComplete("koruyucu")` | Elinde ve hedefleri tamam mı? |
| `add("koruyucu")` | Görevi verir |
| `complete("koruyucu")` | Hedeflere bakmadan bitirir, ödülü verir |
| `decline("koruyucu")` | Görevi elinden alır |

**Tuzak:** teslim edilen görev oyuncunun elinden çıkar. O andan sonra `has` da `isComplete` de **yanlış** döner. "Bir zamanlar bitirdi mi?" sorusunu deftere sorarsın: `quests.koruyucu`.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"muhtar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Muhtar\");"}], "etkilesim": [{"tur": "dialogue", "ad": "muhtar"}]}}}}, "canlilar": [{"npc": "muhtar", "x": -3.5, "z": 1.5}], "dialogues": {"muhtar": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Köyün derdi bitmiyor."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Yapabileceğim bir iş var mı?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Kolay gelsin."}, {"no": 4, "tur": "gorev", "x": 20, "y": 220, "gorev": "koruyucu", "atla": false}], "bag": [[1, 2], [1, 3], [2, 4]]}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "emerald", "n": 3}]}}, "scripts": {"kapi": "function main(c)\n{\n    var p = c.getSubject();\n    var gorevler = p.getQuests();\n\n    // 1. Görevi teslim etmiş mi? Kapıyı aç\n    // 2. Görev elinde değil\n    // 3. Elinde ve hedefleri tamam\n    // 4. Elinde ama sürüyor\n\n}"}, "blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "region", "ad": "Kapı önü", "x": 0, "y": 64, "z": 4, "gecilir": true, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 3, "giris": [{"tur": "script", "ad": "kapi", "fonksiyon": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "subject", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 1.5, "by": 2, "bz": 1.2}]}]}
```

```gorev
`kapi` scriptini tamamla. Oyuncuya aksiyon çubuğunda şunları söyle:

1. Görevi teslim etmişse kapı açılsın (`kapi_acik` sunucu durumu 1).
2. Görev elinde değilse içinde **muhtarla konuş** geçen bir yazı.
3. Hedefler tamamsa içinde **teslim et** geçen bir yazı.
4. Sürüyorsa içinde **sürüyor** geçen bir yazı.
```

```adimlar
1. İlk soru deftere: `if (p.getStates().getNumber("quests.koruyucu") > 0)`
2. Kapı: `c.getServer().getStates().setNumber("kapi_acik", 1);`
3. Ardından `else if (!gorevler.has("koruyucu"))`
4. Ardından `else if (gorevler.isComplete("koruyucu"))`, en sonda `else`.
5. Görevi almadan kapıya yürü. Sonra al, bitir, teslim et; her halde kapıya bir daha git.
```

```cozum
k.scripts.kapi = "function main(c)\n{\n    var p = c.getSubject();\n    var gorevler = p.getQuests();\n\n    if (p.getStates().getNumber(\"quests.koruyucu\") > 0)\n    {\n        c.getServer().getStates().setNumber(\"kapi_acik\", 1);\n        p.sendActionBar(\"§aGeç, Koruyucu.\");\n    }\n    else if (!gorevler.has(\"koruyucu\"))\n    {\n        p.sendActionBar(\"§eÖnce muhtarla konuş.\");\n    }\n    else if (gorevler.isComplete(\"koruyucu\"))\n    {\n        p.sendActionBar(\"§eGörevini muhtara teslim et.\");\n    }\n    else\n    {\n        p.sendActionBar(\"§7Görevin sürüyor.\");\n    }\n}";
```

```ipucu
Sıra önemli. `has` sorusunu en başa koyarsan, görevi teslim etmiş oyuncu da "elinde değil" cevabına düşer.
```

```denetim
dene("Görevi yokken muhtara gönderiyor", function (d) { d.isinla(0.5, 4); d.bekle(4); d.olsun(!d.kapiAcik(0, 64, 6), "Görevi olmayan oyuncuya kapı açıldı."); d.olsun(d.ekranda("muhtarla konuş"), "Görevi olmayan oyuncu \"muhtarla konuş\" yazısını görmedi."); }, { varliklar: [] });
dene("Sürerken ve bitince ayrı söz", function (d) { d.gorevAl("koruyucu"); d.isinla(0.5, 4); d.bekle(4); d.olsun(d.ekranda("sürüyor"), "Görevi süren oyuncu \"sürüyor\" yazısını görmedi."); d.isinla(1, -1.5); d.bekle(4); d.oldurt("zombie", 3); d.isinla(0.5, 4); d.bekle(4); d.olsun(d.ekranda("teslim et"), "Hedefler tamam, oyuncu \"teslim et\" yazısını görmedi."); d.bekle(10); d.olsun(!d.kapiAcik(0, 64, 6), "Görev teslim edilmeden kapı açıldı. isComplete, \"hedefler tamam ama görev hâlâ elinde\" demektir."); }, { varliklar: [] });
dene("Teslim edince kapı açılıyor", function (d) { d.gorevAl("koruyucu"); d.oldurt("zombie", 3); d.sistem.gorevVer(d.oyuncu, "koruyucu"); d.isinla(0.5, 4); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), "Görev teslim edildi, kapı kapalı kaldı. Teslimden sonra has ve isComplete yanlış döner; quests.koruyucu satırına bak."); }, { varliklar: [] });
dene("Başkasının görevi sana kapı açmıyor", function (d) { var a = d.baskasi("Ece", 3, 64, -3); d.sistem.gorevAl(a, "koruyucu"); d.sistem.gorevVer(a, "koruyucu"); d.isinla(0.5, 4); d.bekle(12); d.olsun(!d.kapiAcik(0, 64, 6), "Görevi Ece bitirdi, kapı sana açıldı. quests.koruyucu satırını sunucunun değil oyuncunun defterinden oku: p.getStates()"); }, { varliklar: [] });
```

```yanlis
k.scripts.kapi = "function main(c)\n{\n    var p = c.getSubject();\n    var gorevler = p.getQuests();\n\n    if (gorevler.isComplete(\"koruyucu\"))\n    {\n        c.getServer().getStates().setNumber(\"kapi_acik\", 1);\n        p.sendActionBar(\"§aGeç, Koruyucu.\");\n    }\n    else if (!gorevler.has(\"koruyucu\"))\n    {\n        p.sendActionBar(\"§eÖnce muhtarla konuş.\");\n    }\n    else if (gorevler.isComplete(\"koruyucu\"))\n    {\n        p.sendActionBar(\"§eGörevini muhtara teslim et.\");\n    }\n    else\n    {\n        p.sendActionBar(\"§7Görevin sürüyor.\");\n    }\n}";
```

```yanlis
k.scripts.kapi = "function main(c)\n{\n    var p = c.getSubject();\n    var gorevler = p.getQuests();\n\n    if (p.getStates().getNumber(\"quests.koruyucu\") > 0)\n    {\n        c.getServer().getStates().setNumber(\"kapi_acik\", 1);\n        p.sendActionBar(\"§aGeç, Koruyucu.\");\n    }\n    else if (gorevler.isComplete(\"koruyucu\"))\n    {\n        p.sendActionBar(\"§eGörevini muhtara teslim et.\");\n    }\n    else\n    {\n        p.sendActionBar(\"§7Görevin sürüyor.\");\n    }\n}";
```

## Zor hali: kalıcı unvan
bravo: Unvan deftere yazıldı. Sunucu kapansa da, oyuncu yarın gelse de duruyor.
bolumler: quests, scripts, settings
ac: quests/haber
ortam: {"dunya":"meydan","kip":0,"kontrol":["npc","giris","gunluk","sohbet"],"konum":[0.5,1.5],"defterGoster":true,"defter":{"quests.koruyucu":1,"quests.kemik":1}}

Zinciri bitiren oyuncu köyde tanınsın. İki parça gerekiyor:

- Son görev **tamamlandığında** oyuncunun defterine unvanı yazılır.
- Oyuncu sunucuya **her girişinde**, unvanı varsa herkese duyurulur.

`karsila` scripti giriş tetikleyicisine bağlı, içi boş. Birinci parçayı nasıl yapacağına sen karar ver: durum bloğu da olur, script de.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"muhtar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhtar.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Muhtar\");"}], "etkilesim": [{"tur": "dialogue", "ad": "muhtar"}]}}}, "bekci": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§7Bekçi\");"}], "etkilesim": [{"tur": "dialogue", "ad": "bekci"}]}}}}, "canlilar": [{"npc": "muhtar", "x": -1.5, "z": 6.5}, {"npc": "bekci", "x": 3.5, "z": 6.5}], "dialogues": {"muhtar": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Köyün derdi bitmiyor."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Yapabileceğim bir iş var mı?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Kolay gelsin."}, {"no": 4, "tur": "zincir", "x": 20, "y": 220, "zincir": "koy", "kisi": "muhtar"}], "bag": [[1, 2], [1, 3], [2, 4]]}, "bekci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Dur! Kim gönderdi seni?", "okundu": true}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Muhtar gönderdi."}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Yanlış geldim."}, {"no": 4, "tur": "zincir", "x": 20, "y": 220, "zincir": "koy", "kisi": "bekci"}], "bag": [[1, 2], [1, 3], [2, 4]]}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "emerald", "n": 3}]}, "kemik": {"baslik": "§6Köpeğin Payı", "oyku": "Muhtarın köpeği aç. Ona dört kemik getir.", "hedefler": [{"tur": "topla", "esya": {"id": "bone", "n": 4}}], "oduller": [{"id": "bread", "n": 5}]}, "haber": {"baslik": "§6Bekçiye Haber", "oyku": "Bekçiye git, seni tanısın.", "hedefler": [{"tur": "durum", "mesaj": "Bekçiyle konuş", "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "dialogue", "degil": false, "veya": false, "id": "bekci", "isaret": "", "hedef": "subject"}]}}], "oduller": [{"id": "compass", "n": 1}]}}, "chains": {"koy": {"dugum": [{"no": 1, "tur": "halka", "gorev": "koruyucu", "veren": "muhtar", "alan": "muhtar", "x": 40, "y": 20}, {"no": 2, "tur": "halka", "gorev": "kemik", "veren": "muhtar", "alan": "muhtar", "x": 40, "y": 130}, {"no": 3, "tur": "halka", "gorev": "haber", "veren": "muhtar", "alan": "bekci", "x": 40, "y": 240}], "bag": [[1, 2], [2, 3]]}}, "scripts": {"karsila": "function main(c)\n{\n    var p = c.getSubject();\n\n}"}, "settings": {"player_login": [{"tur": "script", "ad": "karsila", "fonksiyon": ""}]}}
```

```gorev
`haber` görevi bitince oyuncunun `unvan` durumuna **Köyün Koruyucusu** yazılsın. Unvanı olan oyuncu girince **herkes** sohbette unvanını ve adını görsün. Unvanı olmayan girince hiçbir şey yazılmasın.
```

```adimlar
1. `haber` görevi, **Tamamlandığında**, **+ Ekle**, **Durum**: anahtar `unvan`, değer `Köyün Koruyucusu`, hedef **Özne**.
2. `karsila` scripti: `var unvan = p.getStates().getString("unvan");`
3. `if (!unvan) return;`
4. `c.send(...)` ile unvanı ve adı herkese yaz.
5. Görevi oynayıp bitir, sonra **Sunucuya gir**.
```

```cozum
k.quests.haber.bitti = [{"tur":"state","siklik":1,"mod":"ayarla","anahtar":"unvan","deger":"Köyün Koruyucusu","hedef":"subject"}];
k.scripts.karsila = "function main(c)\n{\n    var p = c.getSubject();\n    var unvan = p.getStates().getString(\"unvan\");\n\n    if (!unvan) return;\n\n    c.send(\"§6\" + unvan + \" §f\" + p.getName() + \" §7köye döndü.\");\n}";
yap("giris");
```

```baska
k.scripts.unvan = "function main(c)\n{\n    var p = c.getSubject();\n    p.getStates().setString(\"unvan\", \"Köyün Koruyucusu\");\n    p.sendTitle(\"§6Köyün Koruyucusu\");\n}";
k.quests.haber.bitti = [{"tur":"script","ad":"unvan","fonksiyon":""}];
k.scripts.karsila = "function main(c)\n{\n    var p = c.getSubject();\n    var unvan = p.getStates().getString(\"unvan\");\n\n    if (!unvan) return;\n\n    c.send(\"§6\" + unvan + \" §f\" + p.getName() + \" §7köye döndü.\");\n}";
yap("giris");
```

```ipucu
`getString` satır yoksa boş yazı döndürür, `if (!unvan)` onu yakalar.
```

```denetim
dene("Zincir bitince unvan yazılıyor", function (d) { d.gorevAl("haber"); d.sistem.gorevVer(d.oyuncu, "haber"); d.bekle(3); d.olsun(d.durum("unvan") === null, "Unvan sunucunun defterine yazıldı: herkesin olur. Hedefi Özne yap."); d.olsun(String(d.durum("unvan", false) || "").indexOf("Köyün Koruyucusu") >= 0, "Görev bitti, oyuncunun defterinde unvan satırı " + (d.durum("unvan", false) === null ? "yok." : "\"" + d.durum("unvan", false) + "\".")); });
dene("Unvanlı girince herkes görüyor", function (d) { var a = d.baskasi("Ece", 3, 64, 3); d.gorevAl("haber"); d.sistem.gorevVer(d.oyuncu, "haber"); d.bekle(3); d.is({ tur: "giris" }); d.bekle(2); var s = d.sohbet(a).join(" "); d.olsun(s || d.sohbet().length, "Unvanı olan oyuncu girdi, sohbete hiçbir şey yazılmadı. karsila scriptinde unvanı oku, doluysa c.send ile herkese yaz."); d.olsun(s.indexOf("Köyün Koruyucusu") >= 0, "Ece sohbette unvanı görmedi. Herkese yazan c.send, tek kişiye yazan p.send."); d.olsun(s.indexOf(d.oyuncu.getName()) >= 0, "Unvan yazıldı ama oyuncunun adı yok."); });
dene("Unvansız girince sessiz", function (d) { var a = d.baskasi("Ece", 3, 64, 3); d.is({ tur: "giris" }); d.bekle(2); d.olsun(!d.sohbet(a).length, "Unvanı olmayan girince de yazı çıktı: \"" + d.sohbet(a)[0] + "\""); });
dene("Unvan görev bitmeden gelmiyor", function (d) { d.gorevAl("haber"); d.bekle(3); d.olsun(d.durum("unvan", false) === null && d.durum("unvan") === null, "Görev daha alınırken unvan yazıldı. Durum bloğu Tamamlandığında tetikleyicisinde olmalı."); });
```

```yanlis
k.quests.haber.bitti = [{"tur":"state","siklik":1,"mod":"ayarla","anahtar":"unvan","deger":"Köyün Koruyucusu","hedef":"global"}];
k.scripts.karsila = "function main(c)\n{\n    var p = c.getSubject();\n    var unvan = p.getStates().getString(\"unvan\");\n\n    if (!unvan) return;\n\n    c.send(\"§6\" + unvan + \" §f\" + p.getName() + \" §7köye döndü.\");\n}";
yap("giris");
```

```yanlis
k.quests.haber.bitti = [{"tur":"state","siklik":1,"mod":"ayarla","anahtar":"unvan","deger":"Köyün Koruyucusu","hedef":"subject"}];
k.scripts.karsila = "function main(c)\n{\n    var p = c.getSubject();\n    var unvan = p.getStates().getString(\"unvan\");\n\n    c.send(\"§6\" + unvan + \" §f\" + p.getName() + \" §7köye döndü.\");\n}";
yap("giris");
```

## Kendi oyununda yap

```liste
- `koruyucu` ve `kemik` görevlerini kur, **Görev zincirleri** bölümünde birbirine bağla :: Üstteki kutunun altındaki noktadan alttakinin üstündeki noktaya sürükle. Ya da önce alttakini seç, üsttekine Shift ile tıkla, F bas: son seçtiğin üstte olur. U çözer.
- Muhtarın diyaloğuna **Görev zinciri** düğümü koy, Özne yazısını halkadaki isimle aynı yap :: Yanlış isimde "sunulabilecek başka görev yok" yazar; hata mesajı gelmez.
- Görevi al, oyundan çık, yeniden gir, `/mp state print @s` yaz :: Alınan görev ve `quests.` satırları durur.
- Görevi yarıda günlükten bırak, muhtarla yeniden konuş :: Zincir aynı görevi yeniden sunar.
- Zinciri sıfırlamak için `/mp state clear @s quests.koruyucu` :: Deneme yaparken işine yarar. Yalnız kendi hesabında kullan.
```

## Son

Köyün artık bir hikâyesi var: muhtar işi veriyor, bekçi teslim alıyor, kapı bunu biliyor, adın defterde duruyor.

Sırada köyün seni sevip sevmediği var. **Fraksiyonlar** ile haydutlar düşman, köylüler dost olacak; itibarın yaptıklarına göre inip çıkacak.
