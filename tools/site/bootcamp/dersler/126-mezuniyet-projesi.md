# Mezuniyet projesi
slug: mezuniyet-projesi
seviye: zor
bolum: Bitirme projesi: boss arenası
sure: 15
simge: beacon
ozet: Konunu seçiyor, planını puanlıyor, kendi küçük projeni kurup denetimden geçiriyorsun. Kursun son dersi.
hedef: Kursun tamamını kullanan, sana ait küçük bir içerik yapacak ve onu gerçek oyunda çalıştıracaksın.

Son derse geldin. Bugüne kadar konuyu ben seçtim, sen yaptın. Bu derste konuyu sen seçiyorsun.

Projen küçük olacak ama **eksiksiz**: içinde yedi parçanın hepsi bulunacak.

1. **NPC:** konuşacak biri.
2. **Diyalog:** onun derdi.
3. **Görev:** oyuncunun yapacağı iş ve ödülü.
4. **Bölge:** oyuncunun geldiğini fark eden bir yer.
5. **Kalıcı veri:** oyun kapanınca unutulmayan bir satır.
6. **Arayüz:** düğmesi olan bir pencere.
7. **Yetki denetimi:** yalnız yöneticinin yapabildiği bir iş.

Önce örnek bir projeyi birlikte gezip eksiğini tamamlayacağız, sonra sıra senin.

## Konunu seç
bravo: Küçük başlayan bitirir. Bitmiş küçük proje, yarım kalmış büyük projeden her zaman iyidir.

Konu serbest: bir köy, bir zindan, bir mini oyun ya da bambaşka bir fikir. Tek sınır süre: **iki akşam**.

Birinci akşam iskelet: NPC konuşur, görevi verir, görev biter. Çirkin olabilir ama baştan sona oynanır. İkinci akşam kalan parçalar ve deneme.

**Tuzak:** çok büyük başlamak. "Bir de şunu ekleyeyim" diye büyüyen proje bitmez. Fikrin büyükse içinden **tek bir sahneyi** seç, bitir, sonra büyüt.

```gorev
Fikirleri ayır: hangisi iki akşama sığar, hangisi sonraya kalmalı?
```

```tasi
- Değirmen: bir NPC, üç zombi, un sayan bir pencere => İki akşama sığar :: Tek yer, tek görev, tek pencere.
- Üç boss, altı yetenek, sezon sıralaması => Sonraya kalsın :: Tek boss bile kendi başına bir projedir. Onunla başla.
- Tek odalı zindan: kemik topla, anahtarı al => İki akşama sığar :: Bir oda, bir görev, bir ödül. Beğenilirse ikinci odayı eklersin.
- Yirmi görevli, dört bölümlük hikâye => Sonraya kalsın :: İlk görevi yap ve oynat. Kalan on dokuzu onun kopyasından büyür.
- Koşu parkuru: başla, bitir, sayacı gör => İki akşama sığar :: Bir bitiş bölgesi, bir tablo, bir hakem.
- Her oyuncuya ev, market ve vergi => Sonraya kalsın :: Üç ayrı sistem. Birini seç, ötekiler ikinci sürüme kalsın.
- Kayıp kedi: köyde ara, bul, nineye haber ver => İki akşama sığar :: Bir satır "bulundu mu" bilgisi bütün hikâyeyi taşır.
```

## Planı puanla
bravo: İki eksik daha tek satır kod yazılmadan yakalandı. Kâğıttaki eksiği düzeltmek bir dakika sürer.

Üç küçük proje, aynı yedi parça:

| Parça | Köy | Zindan | Mini oyun |
| --- | --- | --- | --- |
| NPC, diyalog | nine dert yanar | mezarcı kapıda bekler | hakem kuralı anlatır |
| Görev | kediyi bul | beş kemik topla | parkuru bitir |
| Bölge | kedinin saklandığı çalı | karanlık oda | bitiş çizgisi |
| Kalıcı veri | kedi bulundu mu | kaç kişi girdi | kaç koşu bitti |
| Arayüz | kedi albümü | zindan haritası | skor tablosu |
| Yetki | duyuru yapmak | kapıyı kilitlemek | tabloyu silmek |

Bir planı beş **ölçütle** puanlarsın: iki akşama sığıyor mu, yedi parça var mı, parçalar birbirine bağlı mı, ters giden durumda ne olacağı yazıyor mu, başkası yardımsız oynayabilir mi.

Şimdi bir arkadaşının planı:

> **Rüzgârlı Değirmen.** Değirmene girince adı ve un sayısı yazar. Değirmenci çuvallara dadanan üç zombiden yakınır, görev verir. Görev bitince beş ekmek gelir, köyün unu 3 artar. `!degirmen` yazınca bir pencere açılır: "1 una 1 ekmek" düğmesi ve unu sıfırlayan bir düğme.

```gorev
Planın her satırını ölçütlerle puanla: tamam mı, yoksa düzeltilmesi mi gerekiyor?
```

```tasi
- Boy: bir NPC, bir görev, bir pencere => Tamam :: İki akşama rahat sığar.
- Değirmenci konuşur ve görev verir => Tamam :: NPC, diyalog ve görev birbirine bağlı.
- Unu sıfırlayan düğme => Düzeltilmeli :: Kimin basabileceği yazmıyor. Yetki parçası eksik.
- Değirmene girince ad ve un sayısı yazar => Tamam :: Bölge parçası, üstelik kalıcı veriyi de gösteriyor.
- Köyün unu sunucunun defterinde durur => Tamam :: Bütün köyün ortak bilgisi. Oyuncunun değil, sunucunun satırı.
- "1 una 1 ekmek" düğmesi => Düzeltilmeli :: Un bitince ne olacağı yazmıyor. Denetlenmezse un eksiye iner.
- Görev bitince ekmek ve un => Tamam :: Hem oyuncu hem köy kazanıyor.
```

## Yedi parçayı bul
bravo: Başkasının projesini on dakikada okuyabiliyorsun. Bu listeyi kendi projen için de tutacaksın.
bolumler: scripts, npcs, dialogues, quests, regions, settings
ac: scripts/degirmen_plan
ortam: {"ad":"Oyuncu","dunya":"meydan","kip":0,"konum":[0.5,1.5],"kontrol":["yuru","npc","vur","canavar","sohbet"],"yerler":[["Değirmene gir",0.5,9.5],["Değirmenden çık",0.5,0.5]],"canavar":"hafif","canavarYeri":[4.5,12.5],"sunucuDefter":{"degirmen_un":4}}

Arkadaşın planı panelde kurmuş. Önce oyna: değirmene gir, değirmenciyle konuş, `!degirmen` yaz. Sonra panelde gez ve yedi parçanın **adını** bul.

Bulduklarını `degirmen_plan` scriptine yaz. Bu script oyunda hiçbir iş yapmaz, projenin künyesidir: altı ay sonra dönen kişi neyin nerede olduğunu buradan okur.

Yedi parçadan biri panelde **yok**. Onun karşısına `yok` yaz.

```kurulum
{"scripts":{"degirmen":"function karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n    kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\")\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n","degirmen_plan":"var PLAN = {\n    npc: \"\",       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n"},"settings":{"player_chat":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}]},"npcs":{"degirmen_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Değirmenci\");"}],"etkilesim":[{"tur":"dialogue","ad":"degirmen_dert"}]}}}},"canlilar":[{"npc":"degirmen_usta","x":-2.5,"z":9.5}],"dialogues":{"degirmen_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Zombiler un çuvallarına dadandı."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Ben hallederim."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Bana bakma, acelem var."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"degirmen_zombi","atla":false}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"degirmen_zombi":{"baslik":"§6Çuvalların Bekçisi","oyku":"Üç zombiyi değirmenden uzaklaştır.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"nbt":"","mesaj":""}],"oduller":[{"id":"bread","n":5}],"bitti":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"bitti","satirici":false,"kod":""}]}},"blocks":[{"id":"region","ad":"Değirmen","x":0,"y":64,"z":10,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"karsila","satirici":false,"kod":""}],"cikis":[],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":6,"by":3,"bz":6}]}],"items":{"0":{"id":"stone_sword","ad":"","lore":[]}}}
```

```gorev
Panelde gez, `PLAN` içindeki yedi boşluğu kayıt, satır ve fonksiyon adlarıyla doldur. Bulamadığın parçaya `yok` yaz.
```

```adimlar
1. **NPC'ler**: listede tek kayıt var, `degirmen_usta`. **Davranış** altında **NPC etkileşim tetikleyicisi** `degirmen_dert` diyaloğunu açıyor.
2. **Diyaloglar**, `degirmen_dert`: sarı **Görev** kutusu `degirmen_zombi` diyor.
3. **Bölgeler**, **Değirmen**: giriş tetikleyicisinde `degirmen` scripti, `karsila` fonksiyonu.
4. **Scriptler**, `degirmen`: un sayısı `degirmen_un` satırında, pencereyi `panoAc` açıyor.
5. Aynı scriptte oyuncunun adına bakan bir satır ara. Yok. `yetki` karşısına `yok` yaz.
6. **Kaydet**.
```

```cozum
k.scripts.degirmen_plan = "var PLAN = {\n    npc: \"degirmen_usta\",       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"degirmen_dert\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"degirmen_zombi\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"karsila\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"degirmen_un\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"panoAc\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"yok\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n";
```

```baska
k.scripts.degirmen_plan = "var PLAN = {\n    npc: \"degirmen_usta\",       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"degirmen_dert\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"degirmen_zombi\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"degirmen / karsila\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"degirmen_un\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"panoAc(c)\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"Yok\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n";
```

```ipucu
Bir kayıttan ötekine iz sür: NPC hangi diyaloğu açıyor, diyalog hangi görevi veriyor?
```

```ipucu
Kalıcı veri `getStates()` ile yazılan addır: `getNumber("degirmen_un")`.
```

```denetim
function oku(d) { var s = d.sistem.script("degirmen_plan"), p; d.olsun(s, "degirmen_plan scripti yok."); d.olsun(!s.hata, s.hata ? "degirmen_plan okunamıyor, " + s.hata.satir + ". satır: " + s.hata.mesaj + ". Adları çift tırnağın içine yaz." : ""); p = JSON.parse(String(s.degisken("JSON.stringify(PLAN)") || "{}")); return p; }
function bak(d, a, re, neden) { var v = String(oku(d)[a] || "").trim(); d.olsun(v, a + " karşısı boş. " + neden); d.olsun(re.test(v), a + " karşısında \"" + v + "\" yazıyor. " + neden); }
dene("NPC, diyalog ve görev", function (d) { bak(d, "npc", /^degirmen_usta$/, "NPC'ler bölümündeki kaydın adını yaz."); bak(d, "diyalog", /^degirmen_dert$/, "NPC etkileşim tetikleyicisi hangi diyaloğu açıyor?"); bak(d, "gorev", /^degirmen_zombi$/, "Diyalogdaki Görev kutusunun içindeki ad."); });
dene("Bölge, kalıcı veri ve arayüz", function (d) { bak(d, "bolge", /karsila/, "Bölgenin giriş tetikleyicisindeki fonksiyonun adı."); bak(d, "kalici", /^degirmen_un$/, "getStates() ile okunan satırın adı."); bak(d, "arayuz", /panoAc/, "İçinde createUI ve openUI geçen fonksiyonun adı."); });
dene("Eksik parça bulundu", function (d) { bak(d, "yetki", /^yok/i, "Scriptte oyuncunun adına ya da yetkisine bakan bir satır var mı?"); });
```

```yanlis
k.scripts.degirmen_plan = "var PLAN = {\n    npc: \"degirmen_usta\",       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"degirmen_dert\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"degirmen_zombi\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"karsila\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"degirmen_un\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"panoAc\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"sifirla\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n";
```

```yanlis
k.scripts.degirmen_plan = "var PLAN = {\n    npc: \"degirmen_usta\",       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"degirmen_usta\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"degirmen_zombi\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"karsila\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"un\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"panoAc\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"yok\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n";
```

```yanlis
k.scripts.degirmen_plan = "var PLAN = {\n    npc: degirmen_usta,       // NPC'ler: oyuncu kiminle konuşuyor?\n    diyalog: \"\",   // Diyaloglar: sağ tıklayınca hangisi açılıyor?\n    gorev: \"\",     // Görevler: konuşma hangisini veriyor?\n    bolge: \"\",     // Bölgeler: girince hangi fonksiyon çalışıyor?\n    kalici: \"\",    // Script: un sayısı hangi satırda duruyor?\n    arayuz: \"\",    // Script: pencereyi hangi fonksiyon açıyor?\n    yetki: \"\"      // Script: \"bu kişi yapabilir mi?\" diye soran fonksiyon\n};\n";
```

## Eksik parçayı ekleyelim
bravo: Yedi parça tamam. Düğme gizli, paket de geçmiyor.
bolumler: scripts
ac: scripts/degirmen
ortam: {"ad":"Oyuncu","dunya":"meydan","kip":0,"konum":[0.5,1.5],"kontrol":["sohbet"],"sunucuDefter":{"degirmen_un":5},"defterGoster":true}

"Unu sıfırla" düğmesine şu an herkes basabiliyor. Bütün köyün emeği tek tıkla gider.

Soruyu bir fonksiyona koy ve **iki yerde** sor:

- **Pencerede:** yetkisi olmayan düğmeyi hiç görmesin. Bu nezakettir.
- **Düğmenin fonksiyonunda:** asıl kilit budur.

**Tuzak:** yalnız düğmeyi gizlemek. Pencereyi çizen oyuncunun bilgisayarıdır. Hileli bir istemci, düğme görünmese de "sifirla düğmesine basıldı" paketini yollayabilir. Kararı sunucu verir.

Senin adın bu adımda **Oyuncu**. Listedeki adları küçük harfle yaz.

```kurulum
{"scripts":{"degirmen":"function karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n    kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\")\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n"},"settings":{"player_chat":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}]},"npcs":{"degirmen_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Değirmenci\");"}],"etkilesim":[{"tur":"dialogue","ad":"degirmen_dert"}]}}}},"canlilar":[{"npc":"degirmen_usta","x":-2.5,"z":9.5}],"dialogues":{"degirmen_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Zombiler un çuvallarına dadandı."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Ben hallederim."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Bana bakma, acelem var."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"degirmen_zombi","atla":false}],"bag":[[1,2],[1,3],[2,4]]}},"quests":{"degirmen_zombi":{"baslik":"§6Çuvalların Bekçisi","oyku":"Üç zombiyi değirmenden uzaklaştır.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"nbt":"","mesaj":""}],"oduller":[{"id":"bread","n":5}],"bitti":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"bitti","satirici":false,"kod":""}]}},"blocks":[{"id":"region","ad":"Değirmen","x":0,"y":64,"z":10,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"karsila","satirici":false,"kod":""}],"cikis":[],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":6,"by":3,"bz":6}]}],"items":{"0":{"id":"stone_sword","ad":"","lore":[]}}}
```

```gorev
`yetkiliMi(p)` fonksiyonunu ekle: listede yalnız `oyuncu` olsun. "Unu sıfırla" düğmesi yalnız yetkiliye görünsün, `dugme` fonksiyonu da sıfırlamadan önce yetkiyi sorsun. Ekmek düğmesi herkese açık kalsın.
```

```adimlar
1. Scriptin en üstüne: `var YETKILILER = ["oyuncu"];`
2. Altına `yetkiliMi(p)` fonksiyonunu yaz: `return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;`
3. `panoAc` içinde sıfırlama düğmesinin başına `if (yetkiliMi(p))` koy.
4. `dugme` içinde koşulu büyüt: `if (ekran.getLast() === "sifirla" && yetkiliMi(p))`
5. **Kaydet**, **Kapat**, sohbete `!degirmen` yaz ve iki düğmeyi de dene.
```

```cozum
k.scripts.degirmen = "var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n";
```

```baska
k.scripts.degirmen = "function yetkiliMi(p)\n{\n    return String(p.getName()).toLowerCase() === \"oyuncu\";\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\")\n    {\n        if (!yetkiliMi(p))\n        {\n            p.send(\"§cBunu yapmaya yetkin yok.\");\n            return;\n        }\n\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n";
```

```ipucu
`yetkiliMi` iki kez çağrılacak: bir kez pencere çizilirken, bir kez düğmenin işi yapılırken.
```

```ipucu
`toLowerCase()` ile küçülttüğün adı küçük harfli listeyle karşılaştır: `["oyuncu"]`.
```

```denetim
function un(d) { return d.puan("degirmen_un", true); }
function ac(d, p) { d.sistem.genel("player_chat", p, null, { message: "!degirmen" }); d.bekle(1); var h = d.olay("scripthatasi")[0]; d.olsun(!h, h ? "degirmen scripti hata verdi: " + h.hata.mesaj.replace(/\.$/, "") + "." + " " + (h.hata.aciklama || "") + (h.hata.satir && !/satır/.test(h.hata.aciklama) ? " " + h.hata.satir + ". satıra bak." : "") : ""); return d.pencere(p); }
dene("Yetkili sıfırlayabiliyor", function (d) { var w = ac(d, d.oyuncu); d.olsun(w.varMi("sifirla"), "Oyuncu yetkili ama sıfırlama düğmesini görmüyor. Listede adı küçük harfle mi yazılı?"); d.tikla("sifirla"); d.olsun(un(d) === 0, "Oyuncu düğmeye bastı, un " + un(d) + " kaldı."); });
dene("Yabancı düğmeyi görmüyor", function (d) { var e = d.baskasi("Ece", 2, 64, 2), w = ac(d, e); d.olsun(!w.varMi("sifirla"), "Ece yetkili değil ama Unu sıfırla düğmesi ekranında duruyor."); d.olsun(w.varMi("ekmek"), "Ece ekmek düğmesini de görmüyor. O herkese açık kalmalı."); });
dene("Sahte paket işe yaramıyor", function (d) { var e = d.baskasi("Ece", 2, 64, 2); ac(d, e); d.paket({}, "sifirla", e); d.olsun(un(d) === 5, "Ece düğmeyi görmeden sahte paket yolladı ve un " + un(d) + " oldu. Yetkiyi dugme fonksiyonunda da sor."); });
dene("Ekmek herkese açık", function (d) { var e = d.baskasi("Ece", 2, 64, 2); ac(d, e); d.tikla("ekmek", e); d.olsun(un(d) === 4, "Ece ekmek düğmesine bastı, un 4 yerine " + un(d) + ". Yetki yalnız sıfırlama için sorulmalı."); });
```

```yanlis
k.scripts.degirmen = "var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\")\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n";
```

```yanlis
k.scripts.degirmen = "var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed() || !yetkiliMi(p)) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\")\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n";
```

```yanlis
k.scripts.degirmen = "var YETKILILER = [\"Oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n";
```

## Kendi projeni kur
bravo: Bu senin projen. Konusu, adları ve sözleri sana ait, yedi parçası da birlikte çalışıyor.
bolumler: scripts, npcs, dialogues, quests, chains, regions, settings, factions, crafting, events
ac: scripts/proje
ortam: {"ad":"Oyuncu","dunya":"meydan","kip":0,"konum":[0.5,1.5],"kontrol":["yuru","npc","npcVur","vur","canavar","gunluk","sohbet"],"yerler":[["Alana gir",0.5,10.5],["Alandan çık",0.5,0.5]],"canavar":"hafif","canavarYeri":[4.5,12.5],"defterGoster":true}

Sıra sende. Boş meydanda **Alan** adlı bir bölge ve içi boş bir iskelet script var, gerisi senin. Adları, sözleri, ödülü sen seç. Aşağıdaki denetimler ne yazdığına değil, parçaların **çalışıp çalışmadığına** bakar.

Bir oturuşta bitirmek zorunda değilsin, yaptıkların bu tarayıcıda saklanır. Şu sırayla ilerle ve her durakta oyna:

1. **İskelet:** NPC, diyalog, görev. Konuş, görevi al, bitir, ödülü al.
2. **Bölge:** girince bir yazı, bir ses ya da bir satır.
3. **Kalıcı veri:** oyuncunun ya da sunucunun defterinde kendi satırın.
4. **Arayüz:** `createUI` ile kurulan, bir komutla, bir konuşmayla ya da bölgeyle açılan pencere ve işe yarayan bir düğme.
5. **Yetki:** yalnız **Oyuncu**'nun yaptırabildiği bir iş. Komut da olur, düğme de.

NPC'yi dünyaya koymak için duracağı yere yürü ve sohbete `/mp npc summon <kimlik>` yaz. Kaydını değiştirirsen yenisini çağır.

**Tuzak:** yedi parçayı birden kurup sonra denemek. İskelet çalışmadan pencereye geçme.

Aklına konu gelmiyorsa **Çözümü göster** altında bir gece bekçisi projesi var. Onu kopyalama, okuyup kendininkini kur.

```kurulum
{"scripts":{"proje":"// Proje:\n// Kime, kaç dakika:\n// Önek (bütün adların başı):\n\nvar YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\n// Bölgenin girişine bağla\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n}\n\n// Sunucu ayarları, Oyuncu: sohbet mesajı\nfunction sohbet(c)\n{\n    var p = c.getSubject();\n    var mesaj = String(c.getValue(\"message\") || \"\").trim();\n\n}\n\n// Pencereyi kur: mappet.createUI(c, \"dugme\")\nfunction pencere(c)\n{\n    var p = c.getSubject();\n\n}\n\n// Pencerede bir düğmeye basılınca\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n\n    if (ekran.isClosed()) return;\n\n}\n"},"settings":{},"npcs":{},"dialogues":{},"quests":{},"chains":{},"factions":{},"crafting":{},"events":{},"blocks":[{"id":"region","ad":"Alan","x":0,"y":64,"z":10,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[],"cikis":[],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":6,"by":3,"bz":5}]}],"items":{"0":{"id":"stone_sword","ad":"","lore":[]}}}
```

```gorev
Kendi projeni kur. İçinde konuşup görev veren bir NPC, bitince ödül veren bir görev, oyuncuyu fark eden bir bölge, kalıcı bir satır, düğmesi çalışan bir pencere ve yalnız `Oyuncu` adlı oyuncuya açık bir iş olsun. NPC'nin görünüşünü, görevin başlığını ve düğmenin `.id("...")` adını unutma. Sonra baştan sona oyna.
```

```adimlar
1. `proje` scriptinin başına projenin adını ve önekini yaz. İstersen scripte kendi adını ver.
2. **NPC'ler**, **+ Ekle**: görünüşünü seç. **Davranış** altında **NPC başlatma tetikleyicisi** adını koysun, **NPC etkileşim tetikleyicisi** **Diyalog** açsın.
3. **Diyaloglar**, **+ Ekle**: bir **Tepki**, altına iki **Yanıt**, birinin altına **Görev**. Tepkiyi giriş düğümü yap.
4. **Görevler**, **+ Ekle**: başlık, bir hedef, bir ödül.
5. NPC'yi çağır, konuş, görevi al, bitir, teslim et.
6. **Bölgeler**, **Alan**: giriş tetikleyicisine `proje` / `giris`. İçinde bir başlık göster ve `getStates()` ile bir satır yaz.
7. `pencere` fonksiyonunda `createUI`, en az bir düğme ve `openUI`. `dugme` içinde o düğmenin işi.
8. **Sunucu ayarları**, **Oyuncu: sohbet mesajı**: `proje` / `sohbet`. Kendi komutun pencereyi açsın.
9. Bir yönetici işi seç, başında `yetkiliMi(p)` sor. **Kapat** ve baştan sona oyna.
```

```cozum
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

```baska
k.scripts = {"zindan":"var USTALAR = { oyuncu: true };\n\nfunction yonetici(p)\n{\n    return USTALAR[String(p.getName()).toLowerCase()] === true;\n}\n\nfunction karanlik(c)\n{\n    c.getSubject().sendActionBar(\"§8Kemikler çatırdıyor...\");\n}\n\nfunction komut(c)\n{\n    var p = c.getSubject();\n    var parca = String(c.getValue(\"message\")).trim().split(\" \");\n\n    if (parca[0] !== \"!zindan\") return;\n\n    c.cancel();\n\n    if (parca[1] !== \"kilit\")\n    {\n        p.send(\"§7Kullanım: !zindan kilit\");\n        return;\n    }\n\n    if (!yonetici(p))\n    {\n        p.send(\"§cBunu yapmaya yetkin yok.\");\n        return;\n    }\n\n    var s = c.getServer().getStates();\n    s.setNumber(\"zindan_kilit\", s.getNumber(\"zindan_kilit\") ? 0 : 1);\n    p.send(\"§aKilit değişti.\");\n}\n\nfunction harita(c)\n{\n    var p = c.getObject();\n    var ui = mappet.createUI(c, \"haritaDugme\").background();\n\n    ui.label(\"§6Zindan haritası\").rxy(0.5, 0.3).wh(140, 12).anchor(0.5);\n    ui.button(\"Fısıltıyı dinle\").id(\"fisilti\").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);\n    p.openUI(ui);\n}\n\nfunction haritaDugme(c)\n{\n    var p = c.getSubject();\n\n    if (p.getUIContext().getLast() === \"fisilti\")\n    {\n        p.getStates().add(\"zindan_fisilti\", 1);\n        p.send(\"§8...kemikleri getir...\");\n        p.closeUI();\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"zindan","fonksiyon":"komut","satirici":false,"kod":""}]};
k.npcs = {"zindan_mezarci":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§8Mezarcı\");"}],"etkilesim":[{"tur":"dialogue","ad":"zindan_kapi"}]}}}};
k.dialogues = {"zindan_kapi":{"ana":5,"dugum":[{"no":5,"tur":"tepki","x":0,"y":0,"metin":"Aşağı inmek istediğine emin misin?"},{"no":6,"tur":"yanit","x":0,"y":90,"metin":"Benden ne istiyorsun?"},{"no":7,"tur":"yanit","x":200,"y":90,"metin":"Haritan var mı?"},{"no":8,"tur":"zincir","x":0,"y":180,"zincir":"zindan_yol","kisi":"mezarci"},{"no":9,"tur":"tetik","x":200,"y":180,"tetik":[{"tur":"script","siklik":1,"ad":"zindan","fonksiyon":"harita","satirici":false,"kod":""}],"ozel":"","iptal":false,"ikili":false}],"bag":[[5,6],[5,7],[6,8],[7,9]]}};
k.quests = {"zindan_kemik":{"baslik":"§8Eksik İskelet","oyku":"Beş kemik bul.","hedefler":[{"tur":"topla","esya":{"id":"bone","n":5}}],"oduller":[{"id":"tripwire_hook","n":1,"ad":"§6Paslı Anahtar"}]}};
k.chains = {"zindan_yol":{"dugum":[{"no":1,"tur":"halka","gorev":"zindan_kemik","veren":"mezarci","alan":"mezarci","x":40,"y":20}],"bag":[]}};
k.blocks[0].tik = [{"tur":"script","siklik":1,"ad":"zindan","fonksiyon":"karanlik","satirici":false,"kod":""}];
k.blocks[0].siklik = 40;
k.blocks[0].durumYaz = true;
k.blocks[0].durum = "zindan_giren";
k.blocks[0].hedef = "global";
yap("bolge:gir:0"); yap("gorev:alindi:zindan_kemik"); yap("gorev:bitti:zindan_kemik");
```

```baska
k.scripts = {"kosu/ana":"function skor(c)\n{\n    var p = c.getSubject();\n    var t = c.getServer().getStates().getNumber(\"kosu_toplam\");\n    var ui = mappet.createUI(c, \"tikla\").background();\n\n    ui.label(\"§eKoşu Parkuru\").rxy(0.5, 0.25).wh(120, 12).anchor(0.5);\n    ui.label(\"Bugüne dek \" + t + \" koşu bitti\").id(\"sayi\").rxy(0.5, 0.35).wh(160, 12).anchor(0.5);\n    ui.button(\"Yeniden dene\").id(\"tekrar\").rxy(0.5, 0.5).wh(110, 20).anchor(0.5);\n    ui.button(\"Tabloyu sil\").id(\"sil\").rxy(0.5, 0.65).wh(110, 20).anchor(0.5);\n    p.openUI(ui);\n}\n\nfunction tikla(c)\n{\n    var p = c.getSubject();\n    var e = p.getUIContext();\n    var hakem = p.getName() === \"Oyuncu\";\n\n    if (e.isClosed()) return;\n\n    if (e.getLast() === \"tekrar\")\n    {\n        p.setPosition(0.5, 64, 0.5);\n        p.closeUI();\n    }\n    else if (e.getLast() === \"sil\")\n    {\n        if (!hakem)\n        {\n            p.send(\"§cBu düğme hakemin.\");\n            return;\n        }\n\n        c.getServer().getStates().setNumber(\"kosu_toplam\", 0);\n        e.get(\"sayi\").label(\"Tablo boş\");\n    }\n}\n\nfunction bitis(c)\n{\n    c.getSubject().getStates().add(\"kosu_bitti\", 1);\n    c.getServer().getStates().add(\"kosu_toplam\", 1);\n    c.getSubject().playSound(\"minecraft:entity.player.levelup\", 0.5, 64, 12);\n}\n\nfunction yazdi(c)\n{\n    if (c.getValue(\"message\") == \".kosu\") { c.cancel(); skor(c); }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"kosu/ana","fonksiyon":"yazdi","satirici":false,"kod":""}]};
k.npcs = {"kosu_hakem":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/tuccar.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§eHakem\");"}],"etkilesim":[{"tur":"dialogue","ad":"kosu_basla"}]}}}};
k.dialogues = {"kosu_basla":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":0,"y":0,"metin":"Parkuru bitirebilir misin?"},{"no":2,"tur":"yanit","x":0,"y":90,"metin":"Koşarım"},{"no":3,"tur":"tetik","x":0,"y":180,"tetik":[{"tur":"command","siklik":1,"komut":"/mp quest accept ${object_name} kosu_ilk"}],"ozel":"","iptal":false,"ikili":false}],"bag":[[1,2],[2,3]]}};
k.quests = {"kosu_ilk":{"baslik":"§eİlk Koşu","oyku":"Bitişe var.","aninda":true,"hedefler":[{"tur":"durum","mesaj":"Bitişe var","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kosu_bitti","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}}],"oduller":[],"bitti":[{"tur":"item","mod":"ver","esya":{"id":"golden_apple","n":1},"hedef":"subject"}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"kosu/ana","fonksiyon":"bitis","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:kosu_ilk"); yap("gorev:bitti:kosu_ilk");
```

```baska
k.scripts = {"kedi":"function iz(c)\n{\n    var p = c.getSubject();\n\n    if (!p.getQuests().has(\"kedi_ara\")) return;\n    if (p.getStates().has(\"kedi_bulundu\")) return;\n\n    p.getStates().setNumber(\"kedi_bulundu\", 1);\n    p.send(\"§d*miyav* §7Çalıların arasında bir şey kıpırdadı.\");\n}\n\nfunction album(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"sayfa\");\n\n    c.cancel();\n    ui.button(\"Kediyi sev\").id(\"sev\").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);\n    p.openUI(ui.background());\n}\n\nfunction sayfa(c)\n{\n    if (c.getSubject().getUIContext().getLast() === \"sev\") c.getSubject().sendActionBar(\"§dMırr\");\n}\n\nfunction yonet(c)\n{\n    var m = String(c.getValue(\"message\"));\n\n    if (m.indexOf(\"!kedi \") !== 0) return;\n\n    c.cancel();\n\n    if ([\"oyuncu\"].indexOf(c.getSubject().getName().toLowerCase()) < 0) return;\n    if (m === \"!kedi duyur\") c.send(\"§dKedi hâlâ kayıp. Gören var mı?\");\n}\n"};
k.settings = {"player_journal":[{"tur":"script","siklik":1,"ad":"kedi","fonksiyon":"album","satirici":false,"kod":""}],"player_chat":[{"tur":"script","siklik":1,"ad":"kedi","fonksiyon":"yonet","satirici":false,"kod":""}]};
k.npcs = {"kedi_teyze":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§dNine\");"}],"etkilesim":[{"tur":"dialogue","ad":"kedi_nine"}]}}}};
k.dialogues = {"kedi_nine":{"ana":7,"dugum":[{"no":7,"tur":"kosul","x":0,"y":0,"ikili":true,"kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"quest","degil":false,"veya":false,"id":"kedi_ara","durum":"completed","hedef":"object"}]}},{"no":1,"tur":"tepki","x":0,"y":90,"metin":"Tekir geri döndü, sağ ol yavrum."},{"no":2,"tur":"tepki","x":220,"y":90,"metin":"Tekir'i gördün mü yavrum?"},{"no":3,"tur":"yanit","x":220,"y":180,"metin":"Birlikte arayalım."},{"no":4,"tur":"gorev","x":220,"y":270,"gorev":"kedi_ara","atla":false}],"bag":[[7,1],[7,2],[2,3],[3,4]]}};
k.quests = {"kedi_ara":{"baslik":"§dKayıp Tekir","oyku":"Köyün ortasına bak.","hedefler":[{"tur":"durum","mesaj":"Tekir'i bul","kosul":{"kip":"ifade","bloklar":[],"ifade":"state(\"kedi_bulundu\", \"@s\") == 1"}}],"oduller":[{"id":"cookie","n":8}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"kedi","fonksiyon":"iz","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:kedi_ara"); yap("gorev:bitti:kedi_ara");
```

```ipucu
Listede ilk kırmızı satırdan başla. Üstteki parça çalışmadan alttakiler de çalışmaz.
```

```ipucu
Konuşma açılmıyorsa diyalogda **Giriş düğümü yap** denmemiştir. Pencere açılmıyorsa sohbet olayı scripte bağlı değildir ya da komutun yazılışı farklıdır.
```

```ipucu
Yetki satırı kırmızı kalıyorsa: yönetici işini `Oyuncu` yaptırabilmeli, `Misafir` adlı biri ne komutla ne de düğmenin paketiyle yaptırabilmeli.
```

```denetim
var YAZI = /"([^"\\\n]*)"|'([^'\\\n]*)'/g, HAZIR = /^(quests|dialogue|factions|chains)\./;
function saglam(d) { var h = d.olay("scripthatasi")[0]; d.olsun(!h, h ? '"' + h.ad + '" scripti hata verdi' + (h.hata.satir ? " (" + h.hata.satir + ". satır)" : "") + ": " + h.hata.mesaj.replace(/\.$/, "") + ". " + (h.hata.aciklama || "") : ""); }
function acik(p) { return p._.ui && !p._.ui._.kapali ? p._.ui : null; }
function kapat(d) { if (acik(d.oyuncu)) d.ortam.arayuzKapat(d.oyuncu); if (d.ben.konusma) d.sistem.konusmaKapat(d.oyuncu, true); if (d.ben.masa) d.sistem.masaKapat(d.oyuncu); }
function adlar(l) { return Object.keys(l || {}); }
// ---- NPC'lerle konuşmayı bütün yanıtlarıyla gezer; f(g) true verince durur ----
function gez(d, id, f) {
  var yollar = [[]], n = 0, y, g, i;
  while (yollar.length && n++ < 40) {
    y = yollar.shift(); kapat(d); d.konus(id); d.bekle(1); g = d.konusma();
    for (i = 0; g && i < y.length; i++) { g = d.yanitla(y[i]); d.bekle(1); }
    if (f(g)) return true;
    if (g && y.length < 4) g.yanitlar.forEach(function (_, j) { yollar.push(y.concat(j)); });
  }
  return false;
}
function herNpc(d, f) { return adlar(d.k.npcs).some(function (id) { d.tazeNpc(id); return gez(d, id, function (g) { return f(g, id); }); }); }
function gorevAl(d) {
  var konustu = 0, q = null;
  d.olsun(adlar(d.k.npcs).length, "Panelde hiç NPC yok. İlk parça o: NPC'ler bölümünde + Ekle.");
  herNpc(d, function (g) {
    if (g) konustu = 1;
    q = adlar(d.k.quests).filter(function (a) { return d.gorev(a); })[0] || null;
    if (!q && g && g.gorevler) g.gorevler.some(function (x) { d.gorevDugme(x.id); if (d.gorev(x.id)) q = x.id; return q; });
    return q;
  });
  saglam(d);
  d.olsun(konustu, "NPC'ye sağ tıklandı, konuşma açılmadı. NPC etkileşim tetikleyicisine Diyalog ekle, diyalogda da giriş düğümünü seç.");
  d.olsun(q, "Konuşma açılıyor ama hiçbir yanıt görev vermiyor. Bir yanıtın altına Görev ya da Görev zinciri düğümü bağla.");
  kapat(d); return q;
}
// ---- Oyuncunun yapabileceği işler: bölgeye girmek, sohbete komut yazmak, günlüğü açmak ----
function noktalar(d) {
  return (d.k.blocks || []).filter(function (b) { return b.id === "region"; }).map(function (b) {
    var s = (b.sekiller || [])[0]; return s ? { x: b.x + 0.5 + (s.x || 0), z: b.z + 0.5 + (s.z || 0), b: b } : { b: b };
  });
}
function gir(d, n) { d.isinla(n.x, -30); d.bekle(5); d.isinla(n.x, n.z); d.bekle(60); saglam(d); }
function komutlar(d) {
  var l = [];
  adlar(d.k.scripts).forEach(function (a) {
    var b = [], k = [], m; YAZI.lastIndex = 0;
    while ((m = YAZI.exec(d.k.scripts[a]))) { m = String(m[1] !== undefined ? m[1] : m[2]).trim(); if (/^[!.][^\s!.]{2,}/.test(m)) b.push(m); else if (/^[a-zçğıöşü_]{2,16}$/i.test(m) && k.indexOf(m) < 0) k.push(m); }
    String(d.k.scripts[a]).replace(/!([a-zçğıöşü_]{2,})/gi, function (x) { if (b.indexOf(x) < 0) b.push(x); }); if (/["']!["']/.test(d.k.scripts[a])) k.slice(0, 14).forEach(function (y) { b.push("!" + y); });
    b.forEach(function (x) { [x].concat(k.slice(0, 14).map(function (y) { return x + " " + y; }), [x + " 1"]).forEach(function (y) { if (l.indexOf(y) < 0) l.push(y); }); });
  });
  return l.sort(function (x, y) { return x.split(" ").length - y.split(" ").length; }).slice(0, 120);
}
function yaz(d, p, yazi) { d.sistem.genel("player_chat", p, null, { message: yazi }); d.bekle(1); }
// ---- Pencere açan yollar: [{ sohbet, ac() }] ----
function pencereler(d) {
  var yol = komutlar(d).map(function (x) { return { sohbet: x, ac: function () { yaz(d, d.oyuncu, x); } }; }), l = [];
  noktalar(d).forEach(function (n) { if (n.x !== undefined) yol.push({ ac: function () { gir(d, n); } }); });
  yol.push({ ac: function () { d.sistem.genel("player_journal", d.oyuncu); d.bekle(1); } }, { ac: function () { d.is({ tur: "giris" }); d.bekle(1); } });
  adlar(d.k.npcs).forEach(function (id) { yol.push({ ac: function () { d.tazeNpc(id); gez(d, id, function () { return acik(d.oyuncu); }); } }); });
  yol.some(function (y) { kapat(d); y.ac(); if (acik(d.oyuncu)) l.push(y); return l.length >= 6; });
  kapat(d); saglam(d); return l;
}
function dugmeler(d, p) { var i = d._ekran(p); return i ? i.liste.filter(function (a) { return /^(button|icon|toggle|click)$/.test(a.n.tur) && a.n.id; }).map(function (a) { return a.n.id; }) : []; }
/** Dünyada kalan iz: defterler, çanta, yer, varlıklar, bloklar, saat. mesaj: yalnız bu oyuncunun gördükleri de sayılsın. */
function iz(d, p, mesaj) {
  var o = d.ortam, l = [o.defter._.d, p._.defter._.d, p._.env._.y.map(function (e) { return e ? [e._.id, e._.n] : 0; }), Math.round(p._.x), Math.round(p._.z), Math.round(p._.can), p._.kip, o.varliklar.length, o.blokSurum, o.yagmur, ((o.zaman - o.tick) % 24000 + 24000) % 24000];
  if (mesaj) l.push(d.sohbet(p).length, d.aksiyon(p).length, d.baslik(p).length, d.ses(p).length, !!acik(p), acik(p) ? JSON.stringify(p._.ui._.ekran.kok) : 0);
  return JSON.stringify(l);
}
/** Kendi satırları: Mappet'in kendi yazdıkları sayılmaz. */
function satirlar(d) { return adlar(d.oyuncu._.defter._.d).concat(adlar(d.ortam.defter._.d)).filter(function (a) { return !HAZIR.test(a); }); }

dene("NPC konuşup görev veriyor", function (d) {
  var q = gorevAl(d), g = d.k.quests[q];
  d.olsun(adlar(d.k.npcs).some(function (a) { return d.npcHal(a).morph; }), "Hiçbir NPC'nin görünüşü yok; oyunda onu kimse göremez. NPC'nin morph'unu seç.");
  d.olsun(g.baslik && g.hedefler.length, "Verilen görevin " + (g.baslik ? "hedefi" : "başlığı") + " boş.");
});
dene("Görev bitiyor, ödül geliyor", function (d) {
  var q = gorevAl(d), g = d.k.quests[q], i;
  noktalar(d).forEach(function (n) { if (n.x !== undefined) gir(d, n); });
  g.hedefler.forEach(function (h) {
    if (!d.gorev(q)) return;
    if (h.tur === "oldur") {
      i = (/Id\s*:\s*"([^"]*)"/.exec(h.nbt || "") || [])[1]; d.olsun(h.varlik && h.n > 0, "Görevin öldürme hedefinde " + (h.varlik ? "sayı 0" : "varlık seçilmemiş") + ".");
      if (h.varlik === "mappet:npc") { i = i || adlar(d.k.npcs)[0]; d.olsun((d.k.npcs || {})[i], "Görev \"" + i + "\" kimlikli NPC'yi arıyor, panelde öyle bir NPC yok."); }
      d.oldurt(h.varlik.replace("minecraft:", ""), h.n, i);
    } else if (h.tur === "topla") { d.olsun(h.esya && h.esya.id, "Görevin toplama hedefinde eşya seçilmemiş."); if (h.esya.ad) { d.verAdli(h.esya.id, h.esya.ad, h.esya.n); d.topla("dirt", 1); } else d.topla(h.esya.id, h.esya.n || 1); }
    else (h.kosul.bloklar || []).forEach(function (b) { if (b.tur === "state" && b.id && !d.gorev(q).tamam) (b.hedef === "global" ? d.ortam.defter : d.oyuncu._.defter).setNumber(b.id, Number(b.deger) || 1); });
  });
  d.bekle(5); saglam(d);
  if (d.gorev(q)) {
    d.olsun(d.gorev(q).tamam || g.hedefler.some(function (h) { return h.tur === "durum"; }), "Hedefler yapıldı ama görev tamam saymadı: " + d.gorev(q).hedefler.map(function (h) { return (h.n || 0) + "/" + (h.cok || "?"); }).join(", "));
    if (!d.gorev(q).tamam) d.sistem.gorevVer(d.oyuncu, q);
    else herNpc(d, function (y) { if (y && y.gorevler) y.gorevler.forEach(function (x) { if (x.id === q) d.gorevDugme(q); }); return !d.gorev(q); });
  }
  saglam(d); d.olsun(!d.gorev(q), "Hedefler tamam ama görevi teslim alan yok. Görevi veren yanıt aynı zamanda teslim alır; zincir kullandıysan Görev alıcı adına bak. Ya da göreve Anında işaretle.");
  d.olsun(g.oduller.some(function (e) { return e.id; }) || g.bitti.length, "Görev bitiyor ama oyuncu hiçbir şey kazanmıyor. Ödül ekle ya da Tamamlandığında bir iş yaptır.");
});
dene("Bölge oyuncuyu fark ediyor", function (d) {
  var l = noktalar(d), oldu = false;
  d.olsun(l.length, "Dünyada bölge yok."); d.olsun(l.some(function (n) { return n.b.giris.length || n.b.tik.length || n.b.cikis.length || n.b.durumYaz; }), "Bölge duruyor ama girince, çıkınca ya da içindeyken yapacağı bir iş yok. Oyuncu/varlık giriş tetikleyicisine bir iş ekle.");
  function dene_() { l.forEach(function (n) { if (n.x === undefined) return; d.isinla(n.x, -30); d.bekle(5); var once = iz(d, d.oyuncu, true); d.isinla(n.x, n.z); d.bekle(60); var z = JSON.parse(once), y; saglam(d); d.isinla(n.x, -30); d.bekle(10); y = JSON.parse(iz(d, d.oyuncu, true)); if (JSON.stringify(z) !== JSON.stringify(y)) oldu = true; kapat(d); }); }
  dene_(); if (!oldu) { adlar(d.k.quests).forEach(function (q) { d.gorevAl(q); }); dene_(); }
  saglam(d); d.olsun(oldu, "Bölgeye girildi, üç saniye beklendi, çıkıldı. Ne yazı, ne ses, ne de defterde bir değişiklik oldu.");
});
dene("Proje hatırlıyor", function (d) {
  noktalar(d).forEach(function (n) { if (n.x !== undefined) { gir(d, n); kapat(d); d.isinla(n.x, -30); d.bekle(5); } });
  if (!satirlar(d).length) { d.sistem.genel("player_login", d.oyuncu); komutlar(d).some(function (x) { yaz(d, d.oyuncu, x); return satirlar(d).length; }); }
  if (!satirlar(d).length) { adlar(d.k.quests).forEach(function (q) { d.gorevAl(q); }); noktalar(d).forEach(function (n) { if (n.x !== undefined) { gir(d, n); kapat(d); } }); }
  if (!satirlar(d).length) pencereler(d).forEach(function (y) { y.ac(); dugmeler(d, d.oyuncu).forEach(function (id) { if (!acik(d.oyuncu)) y.ac(); d.paket({}, id); d.bekle(1); }); });
  kapat(d);
  if (!satirlar(d).length) adlar(d.k.quests).forEach(function (q) { d.gorevAl(q); d.sistem.gorevVer(d.oyuncu, q); d.bekle(2); });
  if (!satirlar(d).length) adlar(d.k.npcs).forEach(function (id) { d.ortam.hasar(d.tazeNpc(id), 9999, d.oyuncu); d.bekle(2); d.tazeNpc(id); gez(d, id, function () { return satirlar(d).length; }); });
  saglam(d); d.olsun(satirlar(d).length, "Bütün parçalar denendi, defterde projenin kendi satırı oluşmadı. Oyun kapanınca her şey unutulur: bir değeri getStates() ile ya da Durum tetikleyicisiyle yaz.");
});
dene("Pencere açılıyor, düğmesi çalışıyor", function (d) {
  var l = pencereler(d), neden = "", dugme = false;
  d.olsun(l.length, "Hiçbir yoldan pencere açılmadı: sohbet komutu, bölge, konuşma ve günlük denendi. p.openUI(ui) çağıran fonksiyon bir yere bağlı mı?");
  l = l.some(function (y) {
    kapat(d); y.ac();
    return dugmeler(d, d.oyuncu).some(function (id) { var a; dugme = true; kapat(d); y.ac(); if (!acik(d.oyuncu)) return false; a = iz(d, d.oyuncu, true); if (!d.tikla(id)) { neden = " (" + d.neden + ")"; return false; } d.bekle(2); return iz(d, d.oyuncu, true) !== a; });
  });
  d.olsun(dugme, "Pencere açılıyor ama üstünde id'si olan bir düğme yok. .id(\"...\") yazılmayan düğme sunucuya haber vermez.");
  d.olsun(l, "Pencere açıldı, düğmelerine basıldı, hiçbir şey olmadı" + neden + ". createUI içindeki fonksiyon adı ile düğmenin id'sine bak.");
  saglam(d);
});
dene("Yabancı durduruluyor", function (d) {
  var ben = d.oyuncu, yab = d.baskasi("Misafir", 3, 64, 1), ucuncu = d.baskasi("Seyirci", -30, 64, -30), izli = false, kapali = false, acikIs = "", gizli = "", bas = JSON.stringify([d.ortam.defter._.d, ben._.defter._.d]), canta = ben._.env._.y.slice(); d.sans(0.3);
  // Her denemeden önce iki oyuncu da aynı durumda olsun: aradaki tek fark adları
  function don() {
    d.ortam.varliklar.slice().forEach(function (v) { d.ortam.sil(v); }); d.ortam.defter._.d = JSON.parse(bas)[0];
    [ben, yab].forEach(function (x) { if (acik(x)) d.ortam.arayuzKapat(x); x._.defter._.d = JSON.parse(bas)[1]; x._.env._.y = canta.map(function (e) { return e ? e.copy() : null; }); x._.x = 3; x._.z = 1; x._.can = 10; });
  }
  function dis(p) { return iz(d, p) + [d.sohbet(ucuncu).length, d.baslik(ucuncu).length, d.aksiyon(ucuncu).length, JSON.stringify(ucuncu._.defter._.d), ucuncu._.env._.y.filter(Boolean).length, Math.round(ucuncu._.x)].join() + (acik(p) ? p._.ui._.ekran.no : ""); }
  function komutla(p, x) { don(); var a = dis(p); yaz(d, p, x); return dis(p) !== a; }
  // Aynı pencere önünde olan iki kişi aynı düğmeye basıyor; yabancınınki elle yollanmış paket de olabilir
  function bassin(p, ac, id) {
    var a, v = {}; don(); ac(); if (!acik(ben)) return false;
    d._ekran(ben).liste.forEach(function (x) { if (x.n.id && /^(textbox|textarea|trackpad)$/.test(x.n.tur)) v[x.n.id] = x.n.tur === "trackpad" ? 5 : "5"; });
    if (p !== ben) { p._.ui = ben._.ui; ben._.ui = null; }
    a = dis(p); d.ortam.arayuzVeri(p, { veri: v, son: id }); d.bekle(1); return dis(p) !== a;
  }
  komutlar(d).some(function (x) { if (!komutla(ben, x)) return false; izli = true; if (!komutla(yab, x) && komutla(ben, x)) kapali = true; else if (!/^!\S+$/.test(x)) acikIs = acikIs || '"' + x + '" komutu'; return kapali; });
  if (!kapali) pencereler(d).some(function (y) {
    don(); y.ac(); var l = dugmeler(d, ben), gorunen = l; don(); if (y.sohbet) { yaz(d, yab, y.sohbet); gorunen = dugmeler(d, yab); }
    l.some(function (id) { if (!bassin(ben, y.ac, id)) return false; izli = true; if (!bassin(yab, y.ac, id) && bassin(ben, y.ac, id)) kapali = true; else { if (gorunen.indexOf(id) < 0) gizli = gizli || id; acikIs = acikIs || '"' + id + '" düğmesi'; } return kapali; });
    return kapali;
  });
  saglam(d);
  d.olsun(kapali || izli, "Oyuncu adına denenen komutların ve düğmelerin hiçbiri iş yapmadı. Yalnız Oyuncu'ya açık bir komut ya da pencere düğmesi olmalı.");
  d.olsun(kapali, gizli ? '"' + gizli + '" düğmesi yabancıya görünmüyor ama paketi elle yollayan yabancı yine de işini yaptırıyor. Yetkiyi düğmenin fonksiyonunda da sor.' : "Oyuncu'nun yapabildiği her işi Misafir de yapabiliyor" + (acikIs ? ", örnek: " + acikIs : "") + ". Bir yönetici işi seç, başında yetkiliMi(p) sor.");
});
dene("Kendin baştan sona oynadın", function (d) { d.olsun(d.yapti(/^bolge:gir:/), "Bölgene gir."); d.olsun(d.yapti(/^gorev:alindi:/), "NPC'ni dünyaya koy ve görevi ondan al."); d.olsun(d.yapti(/^gorev:bitti:/), "Kendi görevini bir kez bitir."); });
```

```yanlis
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\")\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

```yanlis
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\")\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

```yanlis
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0");
```

```yanlis
k.scripts = {"bekci":"var GELIS = 0;\nvar KAPI = 0;\nvar YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    GELIS++;\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (KAPI === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + GELIS).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (false)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\" && yetkiliMi(p))\n    {\n        KAPI = 1 - KAPI;\n        c.send(\"Kapı: \" + KAPI);\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

```yanlis
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesaleAl\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapı\").id(\"kapi_ac\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[{"id":"emerald","n":2}]}};
k.blocks[0].giris = [{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"giris","satirici":false,"kod":""}];
yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

```yanlis
k.scripts = {"bekci":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"bekci_gelis\", 1);\n    p.sendTitle(\"§6Bekçinin Evi\");\n    p.sendSubtitle(\"§7Kapı \" + (c.getServer().getStates().getNumber(\"bekci_kapi\") === 1 ? \"açık\" : \"kapalı\"));\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!bekci\") return;\n\n    c.cancel();\n    pencere(c);\n}\n\nfunction pencere(c)\n{\n    var p = c.getSubject();\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Bekçinin Evi\").h(12);\n    kutu.label(\"§7Geliş sayın: \" + p.getStates().getNumber(\"bekci_gelis\")).h(12);\n    kutu.button(\"Meşale al\").id(\"mesale\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cKapıyı aç ya da kapat\").id(\"kapi\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var defter = p.getStates();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"mesale\")\n    {\n        if (defter.getNumber(\"bekci_mesale\") === 1)\n        {\n            p.send(\"§7Meşaleni zaten aldın.\");\n            return;\n        }\n\n        defter.setNumber(\"bekci_mesale\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:torch\", 4));\n    }\n\n    if (ekran.getLast() === \"kapi\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"bekci_kapi\", 1 - koy.getNumber(\"bekci_kapi\"));\n        p.send(\"§aKapı değişti.\");\n    }\n}\n"};
k.settings = {"player_chat":[{"tur":"script","siklik":1,"ad":"bekci","fonksiyon":"sohbet","satirici":false,"kod":""}]};
k.npcs = {"bekci_usta":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§7Gece Bekçisi\");"}],"etkilesim":[{"tur":"dialogue","ad":"bekci_dert"}]}}}};
k.dialogues = {"bekci_dert":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Dur! Kim var orada? Ha, ${player_name}."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Geceyi birlikte bekleyelim mi?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Uyumaya gidiyorum."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"bekci_nobet","atla":false}],"bag":[[1,2],[1,3],[2,4]]}};
k.quests = {"bekci_nobet":{"baslik":"§6Gece Nöbeti","oyku":"Üç zombiyi evden uzak tut.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}],"oduller":[]}};

yap("bolge:gir:0"); yap("gorev:alindi:bekci_nobet"); yap("gorev:bitti:bekci_nobet");
```

## Bozmayı dene
bravo: Artık projene kötü niyetli bir oyuncunun gözüyle de bakıyorsun. Bu göz sende kalsın.
bolumler: scripts
ac: scripts/degirmen_bagis
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,1.5],"kontrol":["yuru","sohbet"],"yerler":[["Değirmene gir",0.5,9.5],["Değirmenden çık",0.5,0.5]],"defter":{"degirmen_altin":20},"sunucuDefter":{"degirmen_un":3},"defterGoster":true}

Çalışan proje bitmiş proje değildir. Şimdi **bozmaya** çalışan oyuncu ol. Dört soru yeter:

- **İki kez:** aynı şeyi art arda yaparsam ne olur?
- **Eksi ve sıfır:** sayı yerine `-50` yazarsam?
- **Boş ve saçma:** hiç yazmazsam ya da "beş" yazarsam?
- **Yarıda bırakma:** tam ortasında çıkarsam?

Değirmene iki şey eklendi: `!un 5` ile 5 altına 5 un almak ve girene bir ekmek. 20 altının var. Önce boz: `!un -50` yaz, sonra yalnız `!un`. Ardından değirmene birkaç kez gir çık.

```kurulum
{"scripts":{"degirmen_bagis":"function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = Number(parca[1]);\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n"},"settings":{"player_chat":[{"tur":"script","siklik":1,"ad":"degirmen_bagis","fonksiyon":"sohbet","satirici":false,"kod":""}]},"blocks":[{"id":"region","ad":"Değirmen","x":0,"y":64,"z":10,"gecilir":true,"varlik":false,"etkin":{"kip":"kosul","bloklar":[],"ifade":""},"gecikme":0,"siklik":3,"giris":[{"tur":"script","siklik":1,"ad":"degirmen_bagis","fonksiyon":"giris","satirici":false,"kod":""}],"cikis":[],"tik":[],"durumYaz":false,"durum":"","hedef":"global","eklemeli":true,"birKez":false,"sekiller":[{"tur":"box","x":0,"y":0,"z":0,"bx":6,"by":3,"bz":5}]}]}
```

```gorev
`!un` yalnız 1 ve üstü tam sayıları, en çok da oyuncunun altını kadarını kabul etsin. Gerisinde hiçbir satır değişmesin ve oyuncu doğru kullanımı görsün. Ekmek her oyuncuya bir kez verilsin. Kaydettikten sonra saldırıyı kendin dene: `!un -50`. Ekmeği alan oyuncunun satırı `degirmen_ekmek`.
```

```adimlar
1. Kodu düzeltmeden önce sohbete `!un -50` yaz ve **Oyuncunun defteri**ne bak: altın arttı. Yalnız `!un` yazınca satır `NaN` olur, yani "sayı değil".
2. `var adet` satırının altına bekçiyi koy: `if (!(adet >= 1) || adet !== Math.floor(adet) || adet > defter.getNumber("degirmen_altin"))`
3. İçinde kullanımı yaz (`p.send("§cKullanım: !un 5");`) ve `return;` ile bitir.
4. `giris` içinde önce sor: `if (p.getStates().has("degirmen_ekmek")) return;` Sonra satırı yaz, en son ekmeği ver.
5. **Kaydet**, **Dünyayı sıfırla**, aynı saldırıları bir daha dene.
```

```cozum
k.scripts.degirmen_bagis = "function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = Number(parca[1]);\n\n    if (!(adet >= 1) || adet !== Math.floor(adet) || adet > defter.getNumber(\"degirmen_altin\"))\n    {\n        p.send(\"§cKullanım: !un 5 (en çok paran kadar)\");\n        return;\n    }\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().has(\"degirmen_ekmek\")) return;\n\n    p.getStates().setNumber(\"degirmen_ekmek\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n";
yap("sohbet:!un -50");
```

```baska
k.scripts.degirmen_bagis = "function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = parseInt(parca[1], 10);\n    var para = defter.getNumber(\"degirmen_altin\");\n\n    if (isNaN(adet) || String(adet) !== parca[1] || adet < 1 || para < adet) return p.send(\"§7Örnek: !un 5\");\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().getNumber(\"degirmen_ekmek\") > 0) return;\n\n    p.getStates().add(\"degirmen_ekmek\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n";
yap("sohbet:!un -50");
```

```ipucu
`Number("")` 0, `Number("beş")` ise NaN verir. NaN ile yapılan her karşılaştırma `false` olur, o yüzden `!(adet >= 1)` onu da yakalar.
```

```ipucu
Ekmekte sıra yine aynı: sor, işaretle, ver.
```

```denetim
function dogru(v) { return typeof v === "number" && isFinite(v) ? v : "bozuk (" + v + ")"; }
function al(d, y) { d.is({ tur: "sohbet", yazi: y }); return [dogru(d.puan("degirmen_altin")), dogru(d.puan("degirmen_un", true))]; }
dene("Doğru sayı çalışıyor", function (d) { var s = al(d, "!un 5"); d.olsun(s[0] === 15 && s[1] === 8, "!un 5 yazıldı: altın " + s[0] + ", un " + s[1] + ". 15 ve 8 olmalıydı."); s = al(d, "!un 15"); d.olsun(s[0] === 0 && s[1] === 23, "Kalan 15 altının hepsiyle un alınamadı."); });
dene("Eksi, boş ve saçma geçmiyor", function (d) { ["!un -50", "!un 0", "!un", "!un beş", "!un 1.5"].forEach(function (y) { d.temizle(); var s = al(d, y); d.olsun(s[0] === 20 && s[1] === 3, "\"" + y + "\" yazınca altın " + s[0] + ", un " + s[1] + " oldu. 20 ve 3 kalmalıydı."); d.olsun(d.sohbet().length, "\"" + y + "\" yazan oyuncu hiçbir cevap görmedi. Doğru kullanımı yaz."); }); });
dene("Parasından çok alamıyor", function (d) { var s = al(d, "!un 5000"); d.olsun(s[0] === 20 && s[1] === 3, "20 altını olan 5000 un aldı, altını " + s[0] + " oldu."); });
dene("Ekmek bir kez", function (d) { for (var i = 0; i < 4; i++) { d.isinla(0.5, 9.5); d.bekle(5); d.isinla(0.5, 0.5); d.bekle(5); } d.olsun(d.oyuncudaki("bread") === 1, "Değirmene dört kez girip çıkan oyuncuda " + d.oyuncudaki("bread") + " ekmek var, 1 olmalı."); });
dene("Saldırıyı denedin", function (d) { d.olsun(d.yapti(/^sohbet:\s*!un\s*(-|0|$|[^\d\s])/), "Bir kez de kendin boz: sohbete !un -50 yaz."); });
```

```yanlis
k.scripts.degirmen_bagis = "function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = Number(parca[1]);\n\n    if (adet < 1 || adet > defter.getNumber(\"degirmen_altin\"))\n    {\n        p.send(\"§cKullanım: !un 5 (en çok paran kadar)\");\n        return;\n    }\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().has(\"degirmen_ekmek\")) return;\n\n    p.getStates().setNumber(\"degirmen_ekmek\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n";
yap("sohbet:!un -50");
```

```yanlis
k.scripts.degirmen_bagis = "function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = Number(parca[1]);\n\n    if (!(adet >= 1) || adet !== Math.floor(adet) || adet > defter.getNumber(\"degirmen_altin\"))\n    {\n        p.send(\"§cKullanım: !un 5 (en çok paran kadar)\");\n        return;\n    }\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n";
yap("sohbet:!un -50");
```

```yanlis
k.scripts.degirmen_bagis = "function sohbet(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var parca = String(c.getValue(\"message\") || \"\").trim().split(/\\s+/);\n\n    if (parca[0] !== \"!un\") return;\n\n    c.cancel();\n\n    var adet = Number(parca[1]);\n\n    if (!(adet >= 1) || adet !== Math.floor(adet))\n    {\n        p.send(\"§cKullanım: !un 5 (en çok paran kadar)\");\n        return;\n    }\n\n    defter.add(\"degirmen_altin\", -adet);\n    c.getServer().getStates().add(\"degirmen_un\", adet);\n    p.send(\"§e\" + adet + \" altınlık un aldın.\");\n}\n\nfunction giris(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().has(\"degirmen_ekmek\")) return;\n\n    p.getStates().setNumber(\"degirmen_ekmek\", 1);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§7Değirmenci sana sıcak bir ekmek uzattı.\");\n}\n";
yap("sohbet:!un -50");
```

## Bitti mi?
bravo: "Bitti" bir his değil, işaretlenmiş bir listedir.

Projen çalışıyor, bozma denemesinden de geçti. Yine de içinde bir ses "bir şey daha ekle" diyor. Projenin bittiğini nasıl anlarsın?

```secenek
- [ ] Aklıma eklenecek yeni bir fikir gelmeyince. :: O gün hiç gelmez. Yeni fikirleri bir kâğıda yaz, ikinci sürüme bırak.
- [ ] Ben baştan sona bir kez takılmadan oynayınca. :: İyi bir başlangıç ama sen cevapları biliyorsun. Nereye gideceğini bilmeyen birinin oynaması gerekir.
- [x] Ölçütlerin hepsi işaretli ve başka biri benden yardım almadan oynayabiliyorsa. :: Doğru. Biri çalıştığını, öteki anlaşıldığını gösterir.
- [ ] Kod en kısa halini alınca. :: Kısa kod güzeldir ama oyuncu kodu görmez. Çalışan ve okunan kod yeter.
```

## Zor hali: arkadaşının sunucusunda
bravo: Projen artık sana bağlı değil. Başka bir sunucuda, sen yokken de çalışıyor.
bolumler: settings, scripts
ac: sunucu
ortam: {"kontrol": ["sunucu", "sohbet"], "ad": "Oyuncu"}

Değirmeni bir arkadaşının sunucusuna kuracaksın. Kaynak `seninki`, hedef `arkadas`. Paket komutunu, onayı ve pakete girmeyenleri biliyorsun. Bu kez sırayı sen kuruyorsun.

Üç şey pakete girmez ve unutulur:

- **Ses dosyası:** `degirmen.ogg` ayrıca kopyalanır.
- **Sunucu ayarları:** sohbet olayı orada elle bağlanır. Bağlanmazsa `!degirmen` sıradan bir mesaj olarak görünür.
- **Dünyadakiler:** değirmenci ve bölge bloğu oranın meydanına elle konur. Yerlerini tanıtım yazına not et.

**Tuzak:** kendi `states.json` dosyanı da götürmek. Senin köyünün 41 çuval unu arkadaşının köyüne ait değildir.

```kurulum
{"scripts":{},"quests":{},"dialogues":{},"npcs":{},"settings":{},"guvenlik":{"ben":"Kaptan","opler":["Kaptan"],"acik":false,"onay":{}},"sunucu":{"arkadas":{"dosya":{"mods/mappet-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"mods/mclib-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"mods/metamorph-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"world/mappet-packs":{"klasor":true},"world/level.dat":{"boy":1,"gun":"bugün"},"world/mappet/audio":{"klasor":true}},"konsol":["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""],"yedeksiz":true},"seninki":{"dosya":{"mods/mappet-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"mods/mclib-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"mods/metamorph-1.12.2.jar":{"boy":1,"gun":"1 Aralık"},"world/mappet/quests/degirmen_zombi.json":{"ic":{"baslik":"§6Çuvalların Bekçisi","oyku":"Üç zombiyi değirmenden uzaklaştır.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"nbt":"","mesaj":""}],"oduller":[{"id":"bread","n":5}],"bitti":[{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"bitti","satirici":false,"kod":""}]},"gun":"dün"},"world/mappet/dialogues/degirmen_dert.json":{"ic":{"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Zombiler un çuvallarına dadandı."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Ben hallederim."},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Bana bakma, acelem var."},{"no":4,"x":20,"y":220,"tur":"gorev","gorev":"degirmen_zombi","atla":false}],"bag":[[1,2],[1,3],[2,4]]},"gun":"dün"},"world/mappet/npcs/degirmen_usta.json":{"ic":{"durumlar":{"default":{"morph":"{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}","hiz":1,"yenilmez":true,"bak":true,"baslatma":[{"tur":"script","satirici":true,"kod":"c.getSubject().setName(\"§6Değirmenci\");"}],"etkilesim":[{"tur":"dialogue","ad":"degirmen_dert"}]}}},"gun":"dün"},"world/mappet/scripts/degirmen.js":{"ic":"var YETKILILER = [\"oyuncu\"];\n\nfunction yetkiliMi(p)\n{\n    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;\n}\n\nfunction karsila(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Rüzgârlı Değirmen\");\n    p.sendSubtitle(\"§7Un: \" + c.getServer().getStates().getNumber(\"degirmen_un\") + \" çuval\");\n}\n\nfunction bitti(c)\n{\n    c.getServer().getStates().add(\"degirmen_un\", 3);\n    c.send(\"§e\" + c.getSubject().getName() + \" değirmeni kurtardı. Üç çuval un geldi.\");\n}\n\nfunction sohbet(c)\n{\n    if (String(c.getValue(\"message\") || \"\").trim().toLowerCase() !== \"!degirmen\") return;\n\n    c.cancel();\n    panoAc(c);\n}\n\nfunction panoAc(c)\n{\n    var p = c.getSubject();\n    var un = c.getServer().getStates().getNumber(\"degirmen_un\");\n    var ui = mappet.createUI(c, \"dugme\").background();\n    var kutu = ui.column(4);\n\n    kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);\n    kutu.label(\"§6Rüzgârlı Değirmen\").h(12);\n    kutu.label(\"§7Un: \" + un + \" çuval\").id(\"un\").h(12);\n    kutu.button(\"1 una 1 ekmek\").id(\"ekmek\").h(18);\n\n    if (yetkiliMi(p)) kutu.button(\"§cUnu sıfırla\").id(\"sifirla\").h(18);\n\n    p.openUI(ui);\n}\n\nfunction dugme(c)\n{\n    var p = c.getSubject();\n    var ekran = p.getUIContext();\n    var koy = c.getServer().getStates();\n\n    if (ekran.isClosed()) return;\n\n    if (ekran.getLast() === \"ekmek\" && koy.getNumber(\"degirmen_un\") >= 1)\n    {\n        koy.add(\"degirmen_un\", -1);\n        p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    }\n\n    if (ekran.getLast() === \"sifirla\" && yetkiliMi(p))\n    {\n        koy.setNumber(\"degirmen_un\", 0);\n    }\n\n    ekran.get(\"un\").label(\"§7Un: \" + koy.getNumber(\"degirmen_un\") + \" çuval\");\n}\n","gun":"dün"},"world/mappet/scripts/degirmen.json":{"ic":{"benzersiz":true},"gun":"dün"},"world/mappet/states.json":{"ic":{"degirmen_un":41},"gun":"dün"},"world/mappet/settings.json":{"ic":{"player_chat":"degirmen"},"gun":"dün"},"world/mappet/audio/degirmen.ogg":{"boy":1,"gun":"dün"}},"konsol":["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""],"yedeksiz":true}}}
```

```gorev
`degirmen` paketini `seninki` sunucusunda yap, `arkadas` sunucusuna kur ve scripti onayla. Sesi kopyala, sohbet olayını `degirmen` / `sohbet` fonksiyonuna bağla ve `!degirmen` yazıp dene. Türler: `npcs dialogues quests scripts`. Ses: `world/mappet/audio/degirmen.ogg`.
```

```adimlar
1. `seninki` konsolunda: `mp pack export degirmen npcs dialogues quests scripts`
2. `world/mappet-packs/degirmen.zip` dosyasını **Kopyala**, `arkadas` sunucusunda aynı klasöre **Buraya yapıştır**.
3. `world/mappet/audio/degirmen.ogg` için de aynısını yap.
4. `arkadas` konsolunda: `mp pack import degirmen`, scripti oku, sonra `mp security approve degirmen`
5. **Kapat**, **Paneli aç ( = )**, **Sunucu ayarları**, **Oyuncu: sohbet mesajı**, **+ Ekle**, **Script**: `degirmen`, fonksiyon `sohbet`. **Tamam**, **Kapat**.
6. Sohbete `!degirmen` yaz. Pencere açılıyorsa proje taşındı.
```

```cozum
yap("sunucu:seninki:konsol:mp pack export degirmen npcs dialogues quests scripts");
yap("sunucu:seninki:kopyala:world/mappet-packs/degirmen.zip>arkadas!world/mappet-packs/degirmen.zip");
yap("sunucu:seninki:kopyala:world/mappet/audio/degirmen.ogg>arkadas!world/mappet/audio/degirmen.ogg");
yap("sunucu:arkadas:konsol:mp pack import degirmen");
yap("sunucu:arkadas:konsol:mp security approve degirmen");
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}];
yap("sohbet:!degirmen");
```

```baska
yap("sunucu:seninki:konsol:mp pack export degirmen");
yap("sunucu:seninki:kopyala:world/mappet-packs/degirmen.zip>arkadas!world/mappet-packs/degirmen.zip");
yap("sunucu:arkadas:konsol:mp pack import degirmen");
yap("sunucu:arkadas:konsol:mp security approve all");
yap("sunucu:seninki:kopyala:world/mappet/audio/degirmen.ogg>arkadas!world/mappet/audio/degirmen.ogg");
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}];
yap("sohbet:!degirmen");
```

```ipucu
Konsolun başlığına bak: `export` kaynakta, `import` ve `approve` hedefte yazılır.
```

```ipucu
`!degirmen` sohbette olduğu gibi görünüyorsa olay bağlı değildir. Sunucu ayarları pakete girmez.
```

```denetim
dene("İçerik arkadaşının sunucusunda", function (d) { d.olsun(d.dosya("arkadas", "world/mappet-packs/degirmen.zip"), "degirmen.zip arkadas sunucusunun world/mappet-packs klasöründe değil."); d.olsun(Object.keys(d.dosya("arkadas", "world/mappet-packs/degirmen.zip").zip || {}).length > 1, "arkadas sunucusundaki degirmen.zip boş: paketi orada yapmışsın, o sunucuda daha hiçbir şey yok. Paketi seninki konsolunda dört türle yap, sonra kopyala: npcs, dialogues, quests, scripts."); var e = [["npcs", "degirmen_usta"], ["dialogues", "degirmen_dert"], ["quests", "degirmen_zombi"], ["scripts", "degirmen"]].filter(function (x) { return !(d.k[x[0]] || {})[x[1]]; }).map(function (x) { return x[0]; }); d.olsun(!e.length, "arkadas sunucusunda eksik tür var: " + e.join(", ") + ". Pakete o türü yazdın mı, orada import ettin mi?"); });
dene("Script onaylı, ses yerinde", function (d) { d.olsun(d.butunluk("degirmen") === "APPROVED", "degirmen scripti onaysız. arkadas konsolunda: mp security approve degirmen"); d.olsun(d.k.sunucu.arkadas.dosya["world/mappet/audio/degirmen.ogg"], "degirmen.ogg arkadas sunucusunda yok. Ses pakete girmez, elle kopyalanır."); });
dene("Komut orada da çalışıyor", function (d) { d.is({ tur: "sohbet", yazi: "!degirmen" }); d.olsun(d.arayuz(), "!degirmen yazıldı, pencere açılmadı. Sunucu ayarlarında sohbet mesajı olayını degirmen / sohbet fonksiyonuna bağla."); });
dene("Arkadaşının defteri temiz", function (d) { var b = d.k.sunucu.arkadas.bellek || {}; d.olsun(!b.degirmen_un && !d.dosya("arkadas", "world/mappet/states.json"), "Senin köyünün defteri de gitmiş: arkadas sunucusunda states.json senin satırlarınla duruyor."); d.olsun(d.yapti(/^sohbet:!degirmen/), "Kurulumu bir kez kendin dene: sohbete !degirmen yaz."); });
```

```yanlis
yap("sunucu:seninki:konsol:mp pack export degirmen npcs dialogues quests scripts");
yap("sunucu:seninki:kopyala:world/mappet-packs/degirmen.zip>arkadas!world/mappet-packs/degirmen.zip");
yap("sunucu:arkadas:konsol:mp pack import degirmen");
yap("sunucu:arkadas:konsol:mp security approve degirmen");
yap("sunucu:seninki:kopyala:world/mappet/audio/degirmen.ogg>arkadas!world/mappet/audio/degirmen.ogg");
yap("sohbet:!degirmen");
```

```yanlis
yap("sunucu:seninki:konsol:mp pack export degirmen npcs dialogues quests scripts");
yap("sunucu:seninki:kopyala:world/mappet-packs/degirmen.zip>arkadas!world/mappet-packs/degirmen.zip");
yap("sunucu:arkadas:konsol:mp pack import degirmen");
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}];
yap("sohbet:!degirmen");
```

```yanlis
yap("sunucu:seninki:konsol:mp pack export degirmen npcs dialogues quests scripts");
yap("sunucu:seninki:kopyala:world/mappet-packs/degirmen.zip>arkadas!world/mappet-packs/degirmen.zip");
yap("sunucu:seninki:kopyala:world/mappet/audio/degirmen.ogg>arkadas!world/mappet/audio/degirmen.ogg");
yap("sunucu:arkadas:konsol:mp pack import degirmen");
yap("sunucu:arkadas:konsol:mp security approve degirmen");
k.settings.player_chat = [{"tur":"script","siklik":1,"ad":"degirmen","fonksiyon":"sohbet","satirici":false,"kod":""}];
yap("sunucu:seninki:kopyala:world/mappet/states.json>arkadas!world/mappet/states.json");
yap("sohbet:!degirmen");
```

## Kendi oyununda yap
bravo: Projen gerçek oyunda çalışıyor ve bir başkası onu oynadı. Kursu bitirdin.

Son görev burada değil, senin dünyanda. Projeni gerçek Mappet'te kur ve aşağıdaki listeyi **oynayarak** işaretle. Takıldığın madde olursa kaldığın yer saklanır, istediğin gün dönersin. Sertifikan bu liste bitince açılır.

Son madde **tanıtım yazısı**. Projeni hiç görmemiş biri okuyunca oynamak istesin, kuracak kişi de neye ihtiyacı olduğunu bilsin. Kalıp şu, içini sen doldur:

```text
Rüzgârlı Değirmen
1-4 oyuncu, 10 dakika

Ne yaparsın: Un çuvallarına dadanan zombileri kovar, köye un kazandırırsın.
Nasıl başlar: Meydandaki değirmenciye sağ tıkla.
Komutlar: !degirmen (herkes)
Kurulum: degirmen.zip, degirmen.ogg, sohbet olayı, değirmenci (120, 64, -30)
Bilinen eksik: Pencere küçük ekranda dar duruyor.
```

```liste
- **Plan:** projenin adını, önekini, kaç dakika süreceğini ve yedi parçanın adlarını yaz :: Bir plan scripti olarak panelde de tutabilirsin.
- **NPC ve diyalog:** karakterini koy, bütün yanıtları tek tek dene :: Çıkmaz sokak kalmasın: her yanıt ya bir yere gitsin ya konuşmayı kapatsın.
- **Görev:** hayatta kalma modunda al, bitir, teslim et, ödülü say :: Günlükten bir kez bırakıp yeniden almayı da dene.
- **Bölge:** gir, çık, yeniden gir :: Yazı ve sesler üst üste binmemeli.
- **Kalıcı veri:** oyundan çıkıp gir, sonra sunucuyu yeniden başlat :: İki durumda da kaldığı yerden sürmeli.
- **Arayüz:** pencereyi aç, her düğmeye bas, Esc ile kapat :: Video ayarlarında arayüz ölçeğini değiştirip bir daha bak.
- **Yetki:** yönetici işini yetkisi olmayan bir hesapla dene :: Komutu yazsın, pencereyi açsın. İkisinde de reddedilmeli.
- **Bozma denemesi:** iki kez yap, eksi yaz, boş bırak, tam ortasında çık :: Dört soru, her komut ve her düğme için.
- **İki oyuncu:** aynı anda iki kişi oynayın :: Birinin sayacı ötekine karışmamalı.
- **Loglar:** panelde **Loglar** bölümünü aç :: Projenin scriptlerinden tek bir hata satırı bile kalmasın.
- **Yardımsız oyun:** bir arkadaşın oynasın, sen konuşmadan izle :: Sorduğu her soru, yazılması gereken bir cümledir.
- **Yedek ve paket:** dünyanı yedekle, `mp pack export <ad> <türler>` ile paketini yap :: Ses, doku ve sunucu ayarları pakete girmez, onları tanıtım yazına yaz.
- **Tanıtım yazısı:** kalıbı kendi projen için doldur ve bir arkadaşına oku :: Üç cümlede ne yapacağını anlıyorsa olmuştur.
```

## Son

Tebrikler. Kursun 126 dersini bitirdin.

İlk derste sohbete tek bir satır yazdırmıştın. Bugün kendi fikrini planladın, kurdun, bozmaya çalıştın, düzelttin ve başkasının eline verdin. Artık şunları tek başına yapabilirsin:

- Bir fikri yedi küçük parçaya bölmek ve doğru sırayla kurmak.
- NPC, diyalog, görev ve bölgeyi birbirine bağlamak, aradaki işi scriptle çözmek.
- Oyuncunun ilerlemesini saklamak, pencereyle göstermek, kötü niyetli olandan korumak.
- Çalışmayan bir şeyin nedenini tahminle değil, deneyerek bulmak.
- Yaptığını paketleyip başka bir sunucuda çalıştırmak.

Bundan sonra yol senin. Takıldığında ve yeni fikir ararken bakacağın yerler:

- [Hazır örnekler](ornekler/index.md): görevler, mini oyunlar, sunucu sistemleri. Birini seç, oku, kendine uydur.
- [NPC, boss ve görev örnekleri](ornekler/npc-gorev/index.md) ve [arayüz ile mini oyunlar](ornekler/arayuz-minioyun/index.md): projeni büyütürken ilk bakacağın iki raf.
- [API sayfaları](api/index.md): her nesnenin bütün emirleri. En çok [oyuncu](api/IScriptPlayer/index.md) ve [olay](api/IScriptEvent/index.md) sayfalarına döneceksin.
- [Teknikler](teknikler/index.md) ve [sistem rehberleri](rehberler/sistemler/index.md): büyük projelerin çözümleri.
- [Serbest çalışma alanı](bootcamp/serbest.html): aklına geleni kurulum yapmadan dene.

Sertifikan bootcamp menüsündeki [Sertifika](bootcamp/sertifika.html) sayfasında seni bekliyor. Adını orada yazarsın, belgeyi PNG ya da PDF olarak indirirsin. Bir dersin eksik kaldıysa sayfa hangisi olduğunu gösterir.

Emeğine sağlık. İkinci projende görüşürüz.
