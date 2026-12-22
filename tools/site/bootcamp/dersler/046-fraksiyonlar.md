# Fraksiyon: dost, düşman, itibar
slug: fraksiyonlar
seviye: orta
bolum: Görev, fraksiyon, üretim
sure: 13
simge: shield
ozet: Haydutlar köylülerle savaşır, köy seni yaptıklarına göre sever ya da kovalar.
hedef: İki taraf kuracak, oyuncunun itibarını artırıp azaltacak ve NPC'leri ona göre davrandıracaksın.

Muhafız ile haydut şimdiye kadar yan yana durabiliyordu. Kimin kimden olduğunu bilmiyorlardı.

**Fraksiyon** (Faction) taraf demektir. Her tarafın ötekilere ve oyunculara karşı bir **tutumu** olur:

| Tutum | Ne yapar |
| --- | --- |
| Saldırgan | Görünce saldırır |
| Pasif | Karışmaz, vurulursa karşılık verir |
| Dost | Saldırmaz, dost oyuncu ona zarar veremez |

## İki taraf
bravo: İki taraf birbirini görür görmez kapıştı. Hiçbirine "saldır" demedin.
bolumler: factions, npcs
ac: factions
ortam: {"dunya":"meydan","kip":1,"kontrol":["cagir:muhafiz","cagir:haydut"],"konum":[0.5,1.5],"koy":{"muhafiz":[-4.5,9.5],"haydut":[5.5,9.5]}}

`koylu` fraksiyonu var, muhafız ona bağlı. Haydudun tarafı yok, o yüzden kimse kimseye dokunmuyor.

**İlişkiler** kısmında her fraksiyonun **kendi** gözünden tutumu yazar. `koylu` haydudu düşman bilir, ama `haydut` köylüyü düşman bilmiyorsa kavgayı hep muhafız başlatır; haydut ilk darbeyi yer, sonra karşılık verir. İkisi de başlatsın istiyorsan **iki tarafa da** yazarsın.

```kurulum
{"factions": {"koylu": {"baslik": "§aKöylüler", "renk": "#7fae5a", "puan": 50}}, "npcs": {"muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§9Muhafız\");"}], "enCokCan": 40, "hasar": 4, "hasarGecikme": 20, "fraksiyon": "koylu"}}}, "haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§cHaydut\");"}], "enCokCan": 14, "hasar": 1, "hasarGecikme": 20}}}}, "canlilar": [{"npc": "muhafiz", "x": -4.5, "z": 9.5}, {"npc": "haydut", "x": 5.5, "z": 9.5}]}
```

```gorev
`haydut` fraksiyonunu kur ve `haydut` NPC'sini ona bağla. İki taraf birbirine **Saldırgan** olsun. Sonra ikisini yeniden koy ve izle.
```

```adimlar
1. **+ Ekle**, ad `haydut`. **İlişkiler**: `koylu` için **Saldırgan**.
2. `koylu` fraksiyonunu aç: `haydut` için **Saldırgan**.
3. **NPC'ler**, `haydut`: **Fraksiyon** kutusundan `haydut` seç.
4. **haydut: yeniden koy**, **muhafiz: yeniden koy**.
```

```cozum
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"}};
k.factions.haydut = {"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koylu":"aggressive"}};
k.npcs.haydut.durumlar["default"].fraksiyon = "haydut";
yap("cagir:muhafiz");
yap("cagir:haydut");
```

```ipucu
Dünyadaki NPC, konduğu andaki kaydın kopyasıdır. Fraksiyonu değiştirdikten sonra yeniden koymazsan eski haliyle durur.
```

```denetim
dene("Haydudun bir tarafı var", function (d) { d.olsun((d.k.factions || {}).haydut, "haydut adında bir fraksiyon yok."); d.olsun(d.k.npcs.haydut.durumlar["default"].fraksiyon === "haydut", "haydut NPC'sinin Fraksiyon kutusunda haydut seçili değil."); });
dene("Muhafız haydudu görünce saldırıyor", function (d) { var m = d.tazeNpc("muhafiz"), h = d.tazeNpc("haydut"); h.setPosition(6, 64, 10); d.bekle(12); d.olsun(m.getTarget() && m.getTarget().getUniqueId() === h.getUniqueId(), "Muhafız hayduda aldırmıyor. koylu fraksiyonunun İlişkiler kısmında haydut Saldırgan olmalı."); });
dene("Haydut da kavgayı başlatabiliyor", function (d) { var m = d.tazeNpc("muhafiz"), h = d.tazeNpc("haydut"); h.setPosition(6, 64, 10); d.bekle(12); d.olsun(h.getTarget() && h.getTarget().getUniqueId() === m.getUniqueId(), "Haydut, ilk darbeyi yemeden dönmüyor. haydut fraksiyonunun İlişkiler kısmında koylu Saldırgan olmalı."); });
dene("İkisini yeniden koydun", function (d) { d.olsun(d.yapti(/^cagir:haydut/), "haydut: yeniden koy düğmesine bas; dünyadaki haydut eski kaydın kopyası."); });
```

```yanlis
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"}};
k.factions.haydut = {"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{}};
k.npcs.haydut.durumlar["default"].fraksiyon = "haydut";
yap("cagir:muhafiz");
yap("cagir:haydut");
```

```yanlis
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"}};
k.factions.haydut = {"baslik":"§cHaydutlar","renk":"#cc3333","iliski":{"koylu":"aggressive"}};
k.npcs.haydut.durumlar["default"].fraksiyon = "";
yap("cagir:muhafiz");
yap("cagir:haydut");
```

## Puan kaçsa ne demek?
bravo: Tek sayı, üç davranış. Köy artık seni bir insan gibi tartıyor.
bolumler: factions
ac: factions/koylu
ortam: {"dunya":"meydan","kip":0,"kontrol":["gunluk","sohbet","cagir:muhafiz"],"konum":[0.5,3.5],"koy":{"muhafiz":[-4.5,9.5]},"defterGoster":true}

Oyuncunun her fraksiyonda bir **puanı** olabilir. Defterde `factions.koylu` diye durur. Puanın anlamını **eşikler** söyler; bu yüzden eşikleri kurmadan puan vermek boşa gider.

Eşik "**bu sayının altındaysa**" demektir. Mappet küçükten büyüğe bakar, uyan ilk satırı alır. Hepsinden büyük puan son satıra düşer.

```text
30   Düşman    puan 30'un altındaysa
100  Yabancı   30 ile 99 arası
1000 Dost      100 ve üstü
```

Hazır gelen eşikler 100, 200 ve 1000'dir, varsayılan puan 500'dür. Yani hiçbir şey yapmamış oyuncu ilk puanında **dost** olur. Köy için fazla cömert.

```kurulum
{"factions": {"koylu": {"baslik": "§aKöylüler", "renk": "#7fae5a", "puan": 50, "iliski": {"haydut": "aggressive"}}, "haydut": {"baslik": "§cHaydutlar", "renk": "#cc3333", "iliski": {"koylu": "aggressive"}}}, "npcs": {"muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§9Muhafız\");"}], "enCokCan": 40, "hasar": 1, "hasarGecikme": 20, "fraksiyon": "koylu"}}}}, "canlilar": [{"npc": "muhafiz", "x": -4.5, "z": 9.5}]}
```

```gorev
`koylu` eşiklerini kur: 30'un altı **Saldırgan**, 100'ün altı **Pasif**, üstü **Dost**. Başlıkları Türkçe yaz. Sonra puanını sohbetten 20 yap, muhafıza bak; 120 yap, günlüğe bak.
```

```adimlar
1. **Kendi ilişkisini yapılandır...**
2. İlk eşik: `30`, Saldırgan, `Düşman`. İkinci: `100`, Pasif, `Yabancı`. Üçüncü: `1000`, Dost, `Dost`.
3. **Kapat**, sohbete `/mp faction set @p koylu 20`
4. Sonra `/mp faction set @p koylu 120` ve **Günlük (J)**.
```

```cozum
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":100,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]};
yap("komut:/mp faction set @p koylu 120");
```

```ipucu
Günlükte yalnız puanın olan fraksiyonlar görünür. Boşsa daha hiç puan almamışsındır.
```

```denetim
dene("20 puan düşman", function (d) { d.oyuncu.getStates().setNumber("factions.koylu", 20); d.olsun(d.taraf("koylu") === "aggressive", "20 puanlı oyuncuya tutum Saldırgan değil. İlk eşik 30 olmalı."); d.oyuncu.getStates().setNumber("factions.koylu", 30); d.olsun(d.taraf("koylu") === "passive", "30 puanlı oyuncu Pasif sayılmalı: eşik, \"30'un altı\" demektir."); });
dene("99 yabancı, 100 dost", function (d) { d.oyuncu.getStates().setNumber("factions.koylu", 99); d.olsun(d.taraf("koylu") === "passive", "99 puanın tutumu Pasif değil."); d.oyuncu.getStates().setNumber("factions.koylu", 100); d.olsun(d.taraf("koylu") === "friendly", "100 puan Dost değil. İkinci eşik 100, üçüncüsü ondan büyük ve Dost olmalı."); });
dene("Başlıklar senin", function (d) { d.k.factions.koylu.esik.forEach(function (e) { d.olsun(e.baslik && !/^(Hostile|Neutral|Friendly)$/.test(e.baslik), "Eşik başlığı \"" + e.baslik + "\". Oyuncu bunu günlükte okur, Türkçe yaz."); }); });
dene("Puanla denedin", function (d) { d.olsun(d.yapti(/^komut:\/?mp faction (set|add)/), "Sohbete /mp faction set @p koylu 20 yaz ve muhafıza bak."); });
```

```yanlis
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"},"esik":[{"puan":100,"tutum":"aggressive","baslik":"Düşman","renk":"#ee2222"},{"puan":200,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]};
yap("komut:/mp faction set @p koylu 120");
```

```yanlis
k.factions.koylu = {"baslik":"§aKöylüler","renk":"#7fae5a","puan":50,"iliski":{"haydut":"aggressive"},"esik":[{"puan":30,"tutum":"aggressive","baslik":"Hostile","renk":"#ee2222"},{"puan":100,"tutum":"passive","baslik":"Yabancı","renk":"#aaaaaa"},{"puan":1000,"tutum":"friendly","baslik":"Dost","renk":"#22ee22"}]};
yap("komut:/mp faction set @p koylu 120");
```

## Hangi puan hangi kutu?

Eşikler 30 Düşman, 100 Yabancı, 1000 Dost.

```gorev
Her oyuncuyu köyün ona nasıl baktığına göre yerleştir.
```

```tasi
- 0 puan => Düşman :: 30'un altında.
- 30 puan => Yabancı :: "30'un altında" doğru değil, sıradaki satıra geçer.
- 99 puan => Yabancı :: 100'ün altında.
- 100 puan => Dost :: Sınırdaki sayı hep bir üst kutuya düşer.
- 5000 puan => Dost :: Hiçbir eşiğin altında değil. Mappet son satırı kullanır.
```

## Haydut avı
bravo: Çubuk doldu. Vuran kazandı, seyreden kazanmadı.
bolumler: npcs, scripts
ac: npcs/haydut
ortam: {"dunya":"meydan","kip":0,"kontrol":["npcVur","gunluk","sohbet","cagir:haydut"],"konum":[0.5,3.5],"koy":{"haydut":[3.5,8.5]},"defterGoster":true,"oyuncular":["Ece"]}

Haydut öldükçe köylüler seni sevsin. Komut belli:

```text
/mp faction add <oyuncu> koylu 10
```

Asıl soru: **hangi oyuncu?** Haydudun **ölüm tetikleyicisinde** özne haydut, nesne onu öldürendir. `@p` yazarsan puan öldürene değil, haydudun **en yakınındakine** gider. Muhafız öldürse bile kenarda duran biri kazanır.

Komut kutusunda öldürenin adını `${object_name}` verir. Muhafız öldürdüyse orada "Muhafız" yazar, öyle bir oyuncu olmadığı için komut boşa düşer. Tam istediğin gibi.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "factions": {"koylu": {"baslik": "§aKöylüler", "renk": "#7fae5a", "puan": 50, "iliski": {"haydut": "aggressive"}, "esik": [{"puan": 30, "tutum": "aggressive", "baslik": "Düşman", "renk": "#ee2222"}, {"puan": 100, "tutum": "passive", "baslik": "Yabancı", "renk": "#aaaaaa"}, {"puan": 1000, "tutum": "friendly", "baslik": "Dost", "renk": "#22ee22"}]}, "haydut": {"baslik": "§cHaydutlar", "renk": "#cc3333", "iliski": {"koylu": "aggressive"}, "oyuncu": "aggressive"}}, "npcs": {"haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§cHaydut\");"}], "enCokCan": 14, "hasar": 1, "hasarGecikme": 20, "fraksiyon": "haydut", "dolas": true, "dogar": true, "dogGecikme": 60}}}, "muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§9Muhafız\");"}], "enCokCan": 40, "hasar": 1, "hasarGecikme": 20, "fraksiyon": "koylu"}}}}, "canlilar": [{"npc": "haydut", "x": 3.5, "z": 8.5}]}
```

```gorev
Haydudu öldüren **oyuncu** 10 `koylu` puanı alsın. Sonra haydudu yeniden koy, yen ve günlüğe bak.
```

```adimlar
1. `haydut` kaydında **NPC ölüm tetikleyicisi**, **+ Ekle**, **Komut**.
2. Komut: `/mp faction add ${object_name} koylu 10`
3. **haydut: yeniden koy**, iki kez vur.
4. **Günlük (J)**: Köylüler çubuğu.
```

```cozum
k.npcs.haydut.durumlar["default"].oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add ${object_name} koylu 10"}];
yap("cagir:haydut");
```

```baska
k.scripts = { itibar: "function main(c)\n{\n    var olduren = c.getObject();\n    if (!olduren || !olduren.isPlayer()) return;\n\n    c.executeCommand(\"/mp faction add \" + olduren.getName() + \" koylu 10\");\n}" };
k.npcs.haydut.durumlar["default"].oldu = [{"tur":"script","ad":"itibar","fonksiyon":""}];
yap("cagir:haydut");
```

```ipucu
Süslü parantezin önündeki `$` işaretini unutma. `{object_name}` olduğu gibi okunur, oyuncu bulunamaz.
```

```denetim
dene("Öldüren 10 puan alıyor", function (d) { var v = d.tazeNpc("haydut"); d.ortam.hasar(v, 999, d.oyuncu); d.bekle(2); d.olsun(d.tarafPuani("koylu") !== null, "Haydut öldü, puan gelmedi."); d.olsun(d.tarafPuani("koylu") === 60, "Puan " + d.tarafPuani("koylu") + ". Varsayılan 50 üstüne 10, yani 60 olmalı."); });
dene("Muhafız öldürünce kimse almıyor", function (d) { var v = d.tazeNpc("haydut"), m = d.tazeNpc("muhafiz"); d.ortam.hasar(v, 999, m); d.bekle(2); d.olsun(d.tarafPuani("koylu") === null, "Haydudu muhafız öldürdü, puanı kenarda duran oyuncu aldı. @p en yakındakidir; ${object_name} yaz."); });
dene("Uzaktan vuran da alıyor", function (d) { var v = d.tazeNpc("haydut"), a = d.baskasi("Ece", 1, 64, 4); d.git(0, -20); d.ortam.hasar(v, 999, d.oyuncu); d.bekle(2); d.olsun(!a.getStates().has("factions.koylu"), "Puanı öldüren değil, haydudun yanındaki Ece aldı."); d.olsun(d.tarafPuani("koylu") === 60, "Öldüren oyuncu puan almadı."); });
dene("Haydudu yeniden koydun", function (d) { d.olsun(d.yapti(/^cagir:haydut/), "Dünyadaki haydut eski kaydın kopyası. haydut: yeniden koy düğmesine bas, sonra ona vur."); });
```

```yanlis
k.npcs.haydut.durumlar["default"].oldu = [{"tur":"command","siklik":1,"komut":"/mp faction add @p koylu 10"}];
yap("cagir:haydut");
```

```yanlis
k.npcs.haydut.durumlar["default"].oldu = [{"tur":"command","siklik":1,"komut":"/mp faction set ${object_name} koylu 10"}];
yap("cagir:haydut");
```

## Köylüye vurursan
bravo: Bir köylüye vurdun, muhafız sana döndü. Köy birbirini koruyor.
bolumler: scripts, settings
ac: scripts/suc
ortam: {"dunya":"meydan","kip":0,"kontrol":["npcVur","gunluk","sohbet"],"konum":[0.5,3.5],"defterGoster":true}

İtibar düşebilmeli de. NPC'nin kendi **hasar alma tetikleyicisi** kimin vurduğunu söylemez. Kimin vurduğunu **Sunucu ayarları** bilir: **Varlık: hasar aldı** olayında özne hasar alan, nesne vurandır.

O olay **her** varlık için çalışır: zombi, haydut, oyuncu, inek. Bu yüzden script önce eler:

- hasar alan NPC mi?
- `koylu` fraksiyonundan mı? `kurban.getFaction()`
- vuran bir oyuncu mu?

`suc` scripti olaya bağlandı, elemeyi sen yazacaksın.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "factions": {"koylu": {"baslik": "§aKöylüler", "renk": "#7fae5a", "puan": 50, "iliski": {"haydut": "aggressive"}, "esik": [{"puan": 30, "tutum": "aggressive", "baslik": "Düşman", "renk": "#ee2222"}, {"puan": 100, "tutum": "passive", "baslik": "Yabancı", "renk": "#aaaaaa"}, {"puan": 1000, "tutum": "friendly", "baslik": "Dost", "renk": "#22ee22"}]}, "haydut": {"baslik": "§cHaydutlar", "renk": "#cc3333", "iliski": {"koylu": "aggressive"}, "oyuncu": "aggressive"}}, "npcs": {"koylu": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§aKöylü Hasan\");"}], "enCokCan": 30, "hasar": 0, "fraksiyon": "koylu", "dolas": true}}}, "muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§9Muhafız\");"}], "enCokCan": 40, "hasar": 1, "hasarGecikme": 20, "fraksiyon": "koylu"}}}, "haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§cHaydut\");"}], "enCokCan": 14, "hasar": 1, "hasarGecikme": 20, "fraksiyon": "haydut"}}}}, "canlilar": [{"npc": "koylu", "x": 3.5, "z": 7.5}, {"npc": "muhafiz", "x": -4.5, "z": 9.5}], "scripts": {"suc": "function main(c)\n{\n    var kurban = c.getSubject();\n    var vuran = c.getObject();\n\n}"}, "settings": {"entity_damaged": [{"tur": "script", "ad": "suc", "fonksiyon": ""}]}}
```

```gorev
Bir oyuncu **köylü tarafından** bir NPC'ye vurunca o oyuncunun `koylu` puanı **30** düşsün. Hayduda ya da zombiye vurmak puanı değiştirmesin.
```

```adimlar
1. `if (!kurban || !kurban.isNpc()) return;`
2. `if (kurban.getFaction() !== "koylu") return;`
3. `if (!vuran || !vuran.isPlayer()) return;`
4. `c.executeCommand("/mp faction add " + vuran.getName() + " koylu -30");`
5. **Kapat**, Köylü Hasan'a bir kez vur ve muhafızı izle.
```

```cozum
k.scripts.suc = "function main(c)\n{\n    var kurban = c.getSubject();\n    var vuran = c.getObject();\n\n    if (!kurban || !kurban.isNpc()) return;\n    if (kurban.getFaction() !== \"koylu\") return;\n    if (!vuran || !vuran.isPlayer()) return;\n\n    c.executeCommand(\"/mp faction add \" + vuran.getName() + \" koylu -30\");\n    vuran.sendActionBar(\"§cKöylüler bunu unutmayacak.\");\n}";
```

```ipucu
Önce NPC mi diye bak: `getFaction` yalnız NPC'lerde var. Zombiye sorarsan script hata verir.
```

```denetim
dene("Köylüye vurunca 30 düşüyor", function (d) { var v = d.tazeNpc("koylu"); d.vur(v, 2); d.olsun(d.tarafPuani("koylu") === 20, d.tarafPuani("koylu") === null ? "Köylüye vuruldu, puan değişmedi." : "Puan " + d.tarafPuani("koylu") + ", 20 olmalı: varsayılan 50, eksi 30."); });
dene("Muhafız sana dönüyor", function (d) { var v = d.tazeNpc("koylu"), m = d.tazeNpc("muhafiz"); m.setPosition(-4, 64, 9); d.vur(v, 2); d.bekle(12); d.olsun(m.getTarget() && m.getTarget().isPlayer(), "Köylüye vurdun ama muhafız saldırmadı. Puan 30'un altına inmeli."); });
dene("Hayduda ve zombiye vurmak suç değil", function (d) { d.vur(d.tazeNpc("haydut"), 2); d.vur(d.varlik("zombie", 2, 5), 2); d.olsun(d.tarafPuani("koylu") === null, "Hayduda ya da zombiye vurunca köylü puanı değişti."); });
dene("Haydut köylüye vurunca sen suçlanmıyorsun", function (d) { var v = d.tazeNpc("koylu"), h = d.tazeNpc("haydut"); d.ortam.hasar(v, 2, h); d.bekle(1); d.olsun(d.tarafPuani("koylu") === null, "Köylüye haydut vurdu, puan senden düştü."); });
```

```yanlis
k.scripts.suc = "function main(c)\n{\n    var kurban = c.getSubject();\n    var vuran = c.getObject();\n\n    if (!kurban || !kurban.isNpc()) return;\n    if (!vuran || !vuran.isPlayer()) return;\n\n    c.executeCommand(\"/mp faction add \" + vuran.getName() + \" koylu -30\");\n    vuran.sendActionBar(\"§cKöylüler bunu unutmayacak.\");\n}";
```

```yanlis
k.scripts.suc = "function main(c)\n{\n    var kurban = c.getSubject();\n    var vuran = c.getObject();\n\n    if (!kurban || !kurban.isNpc()) return;\n    if (kurban.getFaction() !== \"koylu\") return;\n\n    c.executeCommand(\"/mp faction add \" + \"@p\" + \" koylu -30\");\n}";
```

## Hiç puanı olmayan oyuncu

`koylu` fraksiyonunun varsayılan puanı 50. Yeni giren oyuncu daha hiçbir şey yapmadı. Sen ona `/mp faction add` ile 10 puan verdin. Defterinde ne yazar?

```secenek
- [x] factions.koylu = 60 :: Evet. İlk puan, varsayılanın üstüne eklenir.
- [ ] factions.koylu = 10 :: Satır yoktu, ama ekleme sıfırdan değil varsayılan puandan başlar. Durum bloğuyla elle eklersen 0'dan başlar, dikkat.
- [ ] Hiçbir şey, önce set gerekir :: add satır yoksa kendisi açar.
```

## Zor hali: dosta indirim
bravo: Aynı tüccar, iki fiyat. İyilik yapmanın karşılığı var.
bolumler: scripts
ac: scripts/satici
ortam: {"dunya":"meydan","kip":0,"kontrol":["npc","sohbet","gunluk"],"konum":[0.5,3.5],"defterGoster":true,"defter":{"altin":20,"factions.koylu":90}}

Tüccar kalkanı 10 altına satıyor. Köyün dostuna 7 altına satsın.

Oyuncunun puanı defterinde bir sayı: `factions.koylu`. Şu an 90 puanın ve 20 altının var.

```kurulum
{"factions": {"koylu": {"baslik": "§aKöylüler", "renk": "#7fae5a", "puan": 50, "iliski": {"haydut": "aggressive"}, "esik": [{"puan": 30, "tutum": "aggressive", "baslik": "Düşman", "renk": "#ee2222"}, {"puan": 100, "tutum": "passive", "baslik": "Yabancı", "renk": "#aaaaaa"}, {"puan": 1000, "tutum": "friendly", "baslik": "Dost", "renk": "#22ee22"}]}}, "npcs": {"tuccar": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/tuccar.png\"}", "hiz": 1, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Tüccar\");"}], "yenilmez": true, "bak": true, "etkilesim": [{"tur": "script", "ad": "satici", "fonksiyon": ""}]}}}}, "canlilar": [{"npc": "tuccar", "x": 0.5, "z": 6.5}], "scripts": {"satici": "var FIYAT = 10;\n\nfunction main(c)\n{\n    var p = c.getObject();\n    var defter = p.getStates();\n    var fiyat = FIYAT;\n\n    // İtibar 100 ya da üstüyse fiyat 7 olsun\n\n    if (defter.getNumber(\"altin\") < fiyat)\n    {\n        p.send(\"§7Tüccar: §fBu kalkan \" + fiyat + \" altın. Paran yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -fiyat);\n    p.giveItem(mappet.createItem(\"minecraft:shield\"));\n    p.send(\"§7Tüccar: §f\" + fiyat + \" altın aldım. Güle güle kullan.\");\n}"}}
```

```gorev
Köylü puanı **100 ya da üstü** olan oyuncuya fiyat **7** olsun. Ötekiler 10 öder. Parası yetmeyen alamaz ve kendi fiyatını duyar.
```

```adimlar
1. Yorum satırının yerine tek satır yaz: puan 100 ya da üstüyse `fiyat = 7;`
2. Puan: `defter.getNumber("factions.koylu")`
3. Bir kalkan al. Sonra `/mp faction add @p koylu 10` yaz, bir tane daha al.
```

```cozum
k.scripts.satici = "var FIYAT = 10;\n\nfunction main(c)\n{\n    var p = c.getObject();\n    var defter = p.getStates();\n    var fiyat = FIYAT;\n\n    if (defter.getNumber(\"factions.koylu\") >= 100) fiyat = 7;\n\n    if (defter.getNumber(\"altin\") < fiyat)\n    {\n        p.send(\"§7Tüccar: §fBu kalkan \" + fiyat + \" altın. Paran yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -fiyat);\n    p.giveItem(mappet.createItem(\"minecraft:shield\"));\n    p.send(\"§7Tüccar: §f\" + fiyat + \" altın aldım. Güle güle kullan.\");\n}";
```

```ipucu
Satır yoksa `getNumber` 0 verir, varsayılan 50'yi değil. Burada sorun olmaz: ikisi de 100'ün altında.
```

```denetim
dene("100 puanlı 7 öder", function (d) { d.oyuncu.getStates().setNumber("altin", 20); d.oyuncu.getStates().setNumber("factions.koylu", 100); d.konus("tuccar"); d.bekle(1); d.olsun(d.puan("altin") === 13, "100 puanlı oyuncunun 20 altını " + d.puan("altin") + " oldu, 13 olmalı. 100 de dahil: >="); d.olsun(d.oyuncudaki("shield"), "Kalkan verilmedi."); });
dene("99 puanlı 10 öder", function (d) { d.oyuncu.getStates().setNumber("altin", 20); d.oyuncu.getStates().setNumber("factions.koylu", 99); d.konus("tuccar"); d.bekle(1); d.olsun(d.puan("altin") === 10, "99 puanlı oyuncunun 20 altını " + d.puan("altin") + " oldu, 10 olmalı."); });
dene("8 altınla yalnız dost alabiliyor", function (d) { var f = d.oyuncu.getStates(); f.setNumber("altin", 8); f.setNumber("factions.koylu", 0); d.konus("tuccar"); d.bekle(1); d.olsun(d.puan("altin") === 8 && !d.oyuncudaki("shield"), "8 altını olan yabancı kalkanı aldı."); f.setNumber("factions.koylu", 150); d.konus("tuccar"); d.bekle(1); d.olsun(d.puan("altin") === 1, "Dostun 8 altını vardı, 7 altınlık kalkanı alamadı. İndirimi para kontrolünden önce yap."); });
```

```yanlis
k.scripts.satici = "var FIYAT = 10;\n\nfunction main(c)\n{\n    var p = c.getObject();\n    var defter = p.getStates();\n    var fiyat = FIYAT;\n\n    if (defter.getNumber(\"factions.koylu\") > 100) fiyat = 7;\n\n    if (defter.getNumber(\"altin\") < fiyat)\n    {\n        p.send(\"§7Tüccar: §fBu kalkan \" + fiyat + \" altın. Paran yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -fiyat);\n    p.giveItem(mappet.createItem(\"minecraft:shield\"));\n    p.send(\"§7Tüccar: §f\" + fiyat + \" altın aldım. Güle güle kullan.\");\n}";
```

```yanlis
k.scripts.satici = "var FIYAT = 10;\n\nfunction main(c)\n{\n    var p = c.getObject();\n    var defter = p.getStates();\n    var fiyat = FIYAT;\n\n    if (p.getFactions().contains(\"koylu\")) fiyat = 7;\n\n    if (defter.getNumber(\"altin\") < fiyat)\n    {\n        p.send(\"§7Tüccar: §fBu kalkan \" + fiyat + \" altın. Paran yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -fiyat);\n    p.giveItem(mappet.createItem(\"minecraft:shield\"));\n    p.send(\"§7Tüccar: §f\" + fiyat + \" altın aldım. Güle güle kullan.\");\n}";
```

## Kendi oyununda yap

```liste
- **Fraksiyonlar** bölümünde `koylu` ve `haydut` fraksiyonlarını kur, iki tarafı da birbirine Saldırgan yap :: Muhafız ve haydut NPC'lerine kendi fraksiyonlarını seç.
- İki NPC'yi yan yana koy ve izle :: Fraksiyonu sonradan değiştirdiysen NPC'leri silip yeniden koy; dünyadakiler eskisini hatırlar.
- Hayatta kalma kipine geç, bir haydut öldür, **J** ile günlüğe bak :: Yaratıcı kipteki oyuncuya NPC'ler hiç saldırmaz.
- Puanını `/mp faction set @s koylu 20` ile düşür ve muhafıza yaklaş :: Bitince `/mp faction clear @s koylu` satırı siler.
- **Görünür** koşulunu boş bırak :: Oraya koşul yazarsan fraksiyon günlükte yalnız koşul tutunca görünür. Gizli tarikat için güzel.
```

## Son

Köyde artık taraflar var. Yaptıkların bir sayı oluyor, o sayı da insanların sana nasıl baktığını değiştiriyor.

Sırada demircinin tezgâhı: kendi tariflerin, kendi sekmelerin. **Üretim masası** dersinde haydutlardan topladıklarını işe yarar hale getireceksin.
