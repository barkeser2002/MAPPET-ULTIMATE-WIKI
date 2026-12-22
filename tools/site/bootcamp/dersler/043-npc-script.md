# NPC'ye scriptle emir ver
slug: npc-script
seviye: orta
bolum: NPC ve konuşma
sure: 11
simge: bone
ozet: Düdüğü çal, kurdun gelsin; bir daha çal, gitsin. Peşinden yürüsün, zombi görünce saldırsın.
hedef: NPC'yi koddan doğuracak, kimin peşinden gideceğini söyleyecek ve sonradan bulup kaldıracaksın.

Şimdiye kadar NPC'leri sen koydun. Bu derste oyuncu koyacak: elindeki düdüğe sağ tıklayınca yanında bir kurt belirecek, onunla yürüyecek.

Panel bir NPC'nin ne olduğunu söyler. Ne zaman geleceğine, kimin olacağına ve ne zaman gideceğine kod karar verir.

## Düdük çalınca gelsin
bravo: Kurt panelden değil, scriptten geldi. Kaydı aynı kayıt, çağıran sensin.
bolumler: scripts, npcs
ac: scripts/duduk
ortam: {"dunya":"meydan","kip":0,"kontrol":["esya"],"konum":[0.5,0.5],"defterGoster":true}

Elindeki **Kurt Düdüğü**'nün sağ tık tetikleyicisi `duduk` scriptini çalıştırıyor. Panelde `kurt` adında hazır bir NPC var.

NPC'yi koddan doğuran emir dünyanındır:

```javascript
var kurt = c.getWorld().spawnNpc("kurt", x, y, z);
```

İlk parça paneldeki **kimlik**. Yanlış yazarsan `spawnNpc` boş kutu, yani `null` verir; sonraki satır da patlar.

Emir sana doğan NPC'yi geri verir. Onu `kurt` kutusuna koyduğun için arkasından ona ad verebilir, emir verebilirsin.

```kurulum
{"scripts": {"duduk": "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    // Kurdu buraya çağır\n\n}"}, "npcs": {"kurt": {"durumlar": {"default": {"morph": "{Name:\"minecraft:wolf\"}", "hiz": 1.4, "hasar": 4, "enCokCan": 30}}}}, "items": {"0": {"id": "bone", "n": 1, "ad": "§fKurt Düdüğü", "lore": ["§7Sağ tıkla: çağır ya da gönder"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "duduk", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
Düdük çalınınca oyuncunun **bir blok yanında** kurt doğsun. Adında oyuncunun adı geçsin.
```

```adimlar
1. `var kurt = c.getWorld().spawnNpc("kurt", k.x + 1, k.y, k.z);`
2. `kurt.setName("§f" + p.getName() + "'in kurdu");`
3. **Kapat**, düdüğe sağ tıkla.
```

```cozum
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n}";
yap("esya:sag");
```

```baska
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", \"default\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n}";
yap("esya:sag");
```

```ipucu
`k` oyuncunun yeridir. `k.x + 1` bir blok yanı demek; kurt oyuncunun içinde doğmasın diye.
```

```denetim
dene("Düdük kurdu çağırıyor", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"); d.olsun(v, "Düdük çalındı, kurt gelmedi. spawnNpc içindeki kimlik \"kurt\" mu?"); var u = Math.hypot(v._.x - d.ben.x, v._.z - d.ben.z); d.olsun(u > 0.5 && u < 4, u >= 4 ? "Kurt " + Math.round(u) + " blok uzakta doğdu. Yerini oyuncunun konumundan al." : "Kurt oyuncunun içinde doğdu. x'e 1 ekle."); });
dene("Adında oyuncunun adı var", function (d) { d.is({ tur: "esya" }); d.olsun(d.npc("kurt"), "Önce kurt gelmeli."); d.olsun(d.npc("kurt").getName().indexOf(d.oyuncu.getName()) >= 0, "Kurdun adı: " + d.npc("kurt").getName() + ". İçinde p.getName() olmalı."); });
dene("Düdüğü çaldın", function (d) { d.olsun(d.yapti(/^esya:sag/), "Paneli kapat ve düdüğe sağ tıkla."); });
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"Kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n}";
yap("esya:sag");
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", 0, 64, 40);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n}";
yap("esya:sag");
```

## Peşinden gelsin
bravo: Yürü, dön, koş: kurt yanında. Çok uzaklaşırsan ışınlanıp yetişir.
bolumler: scripts
ac: scripts/duduk
ortam: {"dunya":"meydan","kip":0,"kontrol":["esya","yuru"],"yerler":[["Kuyunun arkasına yürü",3.5,11.5],["Geri dön",0.5,0.5]],"konum":[0.5,0.5],"defterGoster":true}

`follow` NPC'ye peşinden gideceği kişiyi söyler. Kişiyi yazıyla ister; üç yolu var:

| Yazdığın | Kimi izler |
| --- | --- |
| `p.getUniqueId()` | Hep o oyuncuyu |
| `p.getName()` | O adı taşıyan oyuncuyu |
| `"@p"` | O an en yakın kim varsa onu |

Üçüncüsü tuzaktır: yanından biri geçince kurdun onunla gider. UUID oyuncunun değişmeyen kimlik numarasıdır, en sağlamı odur.

Boş yazı verirsen, `kurt.follow("")`, izlemeyi bırakır.

```kurulum
{"scripts": {"duduk": "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n}"}, "npcs": {"kurt": {"durumlar": {"default": {"morph": "{Name:\"minecraft:wolf\"}", "hiz": 1.4, "hasar": 4, "enCokCan": 30}}}}, "items": {"0": {"id": "bone", "n": 1, "ad": "§fKurt Düdüğü", "lore": ["§7Sağ tıkla: çağır ya da gönder"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "duduk", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
Doğan kurt düdüğü çalan oyuncunun peşinden gelsin. Yanından başka biri geçse bile sahibini bırakmasın.
```

```adimlar
1. En sona: `kurt.follow(p.getUniqueId());`
2. **Kapat**, düdüğü çal, **Kuyunun arkasına yürü**.
```

```cozum
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n}";
yap("esya:sag");
```

```baska
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getName());\n}";
yap("esya:sag");
```

```ipucu
`follow` yazı ister, oyuncunun kendisini değil. `kurt.follow(p)` hata da vermez; kurt yerinde kalır.
```

```denetim
dene("Kurt sahibini izliyor", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"); d.olsun(v, "Kurt gelmedi."); d.git(6.5, 2.5); d.bekle(60); d.olsun(Math.hypot(v._.x - d.ben.x, v._.z - d.ben.z) < 4, "Oyuncu yürüdü, kurt yerinde kaldı. follow çağır."); });
dene("Başkasının peşine takılmıyor", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"), a; d.olsun(v, "Kurt gelmedi."); d.git(6.5, 2.5); d.bekle(40); a = d.baskasi("Kerem", v._.x + 1, 64, v._.z); d.isinla(-6.5, 2.5); d.bekle(160); d.olsun(Math.hypot(v._.x - d.ben.x, v._.z - d.ben.z) < 4, "Yanından Kerem geçince kurt onda kaldı. @p yerine sahibinin UUID'sini ver."); });
dene("Düdüğü çaldın", function (d) { d.olsun(d.yapti(/^esya:sag/), "Düdüğü çal ve biraz yürü."); });
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(\"@p\");\n}";
yap("esya:sag");
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p);\n}";
yap("esya:sag");
```

## Bir daha çalınca gitsin
bravo: Çağır, gönder, çağır. Yüz kere çalsan da köyde en çok bir kurdun olur.
bolumler: scripts
ac: scripts/duduk
ortam: {"dunya":"meydan","kip":0,"kontrol":["esya"],"konum":[0.5,0.5],"defterGoster":true}

Düdüğü beş kez çal: beş kurt. Yüz oyuncu onar kez çalarsa bin kurt eder ve sunucu yavaşlar. Koddan doğan her şeyin bir **sonu** da yazılmalı.

Script bitince `kurt` kutusu kaybolur. Bir dahaki çalışta kurdu bulabilmek için kimliğini bir yere yazmalısın: oyuncunun defterine.

```javascript
defter.setString("kurt", kurt.getUniqueId());                  // yaz

var id = defter.getString("kurt");                             // oku
var eski = id ? c.getServer().getEntity(id) : null;            // bul
```

İlk çalışta defter boştur ve `id` boş yazı gelir. `getEntity` boş yazıyı kabul etmez, script orada durur. `id ? ... : null` bunun içindir: kimlik varsa ara, yoksa `null` say.

`getEntity` o kimlikte bir varlık bulamazsa da `null` verir. Kurt ölmüş ya da silinmişse sonuç budur. Bu yüzden deftere değil, **dönen varlığa** bakarız: defterde satır durup kurt ölmüş olabilir.

```kurulum
{"scripts": {"duduk": "function main(c)\n{\n    var p = c.getSubject();\n    var k = p.getPosition();\n\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n}"}, "npcs": {"kurt": {"durumlar": {"default": {"morph": "{Name:\"minecraft:wolf\"}", "hiz": 1.4, "hasar": 4, "enCokCan": 30}}}}, "items": {"0": {"id": "bone", "n": 1, "ad": "§fKurt Düdüğü", "lore": ["§7Sağ tıkla: çağır ya da gönder"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "duduk", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
Düdük bir **çağır / gönder** düğmesi olsun. Kurt varsa kaybolsun, yoksa gelsin. Kurt öldüyse düdük yenisini çağırabilsin.
```

```adimlar
1. En başta defteri al, kimliği oku, eski kurdu ara: `var eski = id ? c.getServer().getEntity(id) : null;`
2. `if (eski)` içinde: `eski.remove();`, `defter.reset("kurt");`, `return;`
3. En sonda yeni kurdun kimliğini yaz: `defter.setString("kurt", kurt.getUniqueId());`
4. **Kapat**, düdüğü üç kez çal.
```

```cozum
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
yap("esya:sag");
```

```baska
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var sunucu = c.getServer();\n    var id = defter.getString(\"kurt\");\n\n    if (id && sunucu.entityExists(id))\n    {\n        sunucu.getEntity(id).remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
yap("esya:sag");
```

```ipucu
`return` unutulursa eski kurt gider, aynı anda yenisi gelir. Dışarıdan bakan "çalışmıyor" sanır.
```

```denetim
dene("Birinci çalış çağırıyor, ikinci gönderiyor", function (d) { d.is({ tur: "esya" }); d.olsun(d.npcler("kurt").length === 1, "İlk çalışta kurt gelmedi."); d.bekle(5); d.is({ tur: "esya" }); var n = d.npcler("kurt").length; d.olsun(n === 0, n > 1 ? "İkinci çalışta bir kurt daha geldi: " + n + " kurt var. Kimliğini deftere yazıp eskisini bul." : "İkinci çalışta kurt hâlâ burada. Sildikten sonra return var mı?"); });
dene("Üçüncü çalış yine çağırıyor", function (d) { for (var i = 0; i < 3; i++) { d.is({ tur: "esya" }); d.bekle(5); } var n = d.npcler("kurt").length; d.olsun(n === 1, "Üç çalıştan sonra " + n + " kurt var, 1 olmalı."); });
dene("Ölen kurdun yerine yenisi geliyor", function (d) { d.is({ tur: "esya" }); d.olsun(d.npc("kurt"), "Kurt gelmedi."); d.vur(d.npc("kurt"), 99); d.bekle(5); d.is({ tur: "esya" }); d.olsun(d.npcler("kurt").length === 1, "Kurt öldü ama düdük yenisini çağırmadı. Deftere değil, getEntity'nin bulduğuna bak."); });
dene("Düdüğü çaldın", function (d) { d.olsun(d.yapti(/^esya:sag/), "Düdüğü birkaç kez çal."); });
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = c.getServer().getEntity(id);\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
yap("esya:sag");
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
yap("esya:sag");
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    if (defter.has(\"kurt\"))\n    {\n        var eski = c.getServer().getEntity(defter.getString(\"kurt\"));\n        if (eski) eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
yap("esya:sag");
```

## Sahibini korusun
bravo: Kurt zombiyi gördü, koştu, vurdu. Takip kendiliğinden geri döndü.
bolumler: scripts, npcs
ac: scripts/kurt_koru
ortam: {"dunya":"meydan","kip":0,"konum":[0.5,0.5],"kontrol":["esya"],"varliklar":[["zombie",5.5,4.5]],"canavar":true}

NPC'ye saldıracağı kişiyi `setTarget` gösterir. Hedefi olan NPC yürüyüşünü bırakır, dövüşür; hedef ölünce işine döner.

Hedefi kim arayacak? **NPC tik tetikleyicisi** her tikte çalışır, yani saniyede 20 kez. Sekiz bloktaki bütün varlıkları saniyede 20 kez saymak boşa iştir. Bloğun **Sıklık** kutusuna `10` yazarsan yalnız onuncu tiklerde çalışır.

Scriptin başı hazır. `yakin` listesi kurdun çevresindeki varlıklardır.

```kurulum
{"scripts": {"duduk": "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}", "kurt_koru": "function main(c)\n{\n    var kurt = c.getSubject();\n    var k = kurt.getPosition();\n    var yakin = Java.from(c.getWorld().getEntities(k.x, k.y, k.z, 8));\n\n    // İlk zombiyi hedef göster\n\n}"}, "npcs": {"kurt": {"durumlar": {"default": {"morph": "{Name:\"minecraft:wolf\"}", "hiz": 1.4, "hasar": 4, "enCokCan": 30}}}}, "items": {"0": {"id": "bone", "n": 1, "ad": "§fKurt Düdüğü", "lore": ["§7Sağ tıkla: çağır ya da gönder"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "duduk", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
`kurt_koru` scriptini tamamla: listedeki ilk **zombi** kurdun hedefi olsun. Scripti kurdun **NPC tik tetikleyicisi**'ne, **10** sıklıkla bağla. Sonra kurdunu çağır.
```

```adimlar
1. Listeyi dolaş: `for (var i = 0; i < yakin.length; i++)`
2. İçinde: `yakin[i].getEntityId() === "minecraft:zombie"` ise `kurt.setTarget(yakin[i]);` ve `return;`
3. **NPC'ler**, **kurt**, **Davranış**, **NPC tik tetikleyicisi**: Script bloğu, script `kurt_koru`, Sıklık `10`.
4. **Kapat**, düdüğü çal.
```

```cozum
k.scripts.kurt_koru = "function main(c)\n{\n    var kurt = c.getSubject();\n    var k = kurt.getPosition();\n    var yakin = Java.from(c.getWorld().getEntities(k.x, k.y, k.z, 8));\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].getEntityId() === \"minecraft:zombie\")\n        {\n            kurt.setTarget(yakin[i]);\n            return;\n        }\n    }\n}";
k.npcs.kurt.durumlar["default"].tik = [{ tur: "script", siklik: 10, ad: "kurt_koru", fonksiyon: "" }];
yap("esya:sag");
```

```ipucu
Kurdun kendisi de listededir. Zombi mi diye bakmadan ilk varlığı hedef gösterirsen kurt kendine ya da sana saldırır.
```

```denetim
dene("Kurt zombiyi yeniyor", function (d) { d.is({ tur: "esya" }); d.olsun(d.npc("kurt"), "Kurt gelmedi. duduk scriptine dokunma."); d.bekle(260); d.olsun(!d.ortam.varliklar.some(function (v) { return v._.tur === "zombie"; }), "Zombi hâlâ ayakta. Kurdun tik tetikleyicisi kurt_koru'yu çalıştırıyor mu, script setTarget çağırıyor mu?"); }, { kip: 0, varliklar: [["zombie", 5.5, 4.5]] });
dene("Zombi yokken kimseye saldırmıyor", function (d) { d.is({ tur: "esya" }); d.bekle(60); var v = d.npc("kurt"); d.olsun(v, "Kurt gelmedi."); d.olsun(!v.getTarget(), "Çevrede zombi yok ama kurdun hedefi var. getEntityId ile türüne bak."); }, { kip: 0, varliklar: [["cow", 3.5, 4.5]] });
dene("Her tikte aramıyor", function (d) { d.is({ tur: "esya" }); d.cagriSifirla(); d.bekle(100); var n = d.cagri("getEntities"); d.olsun(n, "Script hiç çalışmadı. NPC tik tetikleyicisine bağla."); d.olsun(n <= 25, "5 saniyede " + n + " kez aradı. Bloğun Sıklık kutusuna 10 yaz."); }, { kip: 0, varliklar: [] });
dene("Kurdu çağırdın", function (d) { d.olsun(d.yapti(/^esya:sag/), "Düdüğü çal ve kurdu izle."); });
dene("Saniyede iki kez arıyor", function (d) { d.is({ tur: "esya" }); d.cagriSifirla(); d.bekle(100); var n = d.cagri("getEntities"); d.olsun(n >= 8, "5 saniyede yalnız " + n + " kez aradı, zombi o arada sahibine varır. Bloğun Sıklık kutusuna 10 yaz."); }, { kip: 0, varliklar: [] });
```

```yanlis
k.scripts.kurt_koru = "function main(c)\n{\n    var kurt = c.getSubject();\n    var k = kurt.getPosition();\n    var yakin = Java.from(c.getWorld().getEntities(k.x, k.y, k.z, 8));\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].getEntityId() === \"minecraft:zombie\")\n        {\n            kurt.setTarget(yakin[i]);\n            return;\n        }\n    }\n}";
k.npcs.kurt.durumlar["default"].tik = [{ tur: "script", siklik: 1, ad: "kurt_koru", fonksiyon: "" }];
yap("esya:sag");
```

```yanlis
k.scripts.kurt_koru = "function main(c)\n{\n    var kurt = c.getSubject();\n    var k = kurt.getPosition();\n    var yakin = Java.from(c.getWorld().getEntities(k.x, k.y, k.z, 8));\n\n    for (var i = 0; i < yakin.length; i++)\n    {\n        if (yakin[i].isLivingBase())\n        {\n            kurt.setTarget(yakin[i]);\n            return;\n        }\n    }\n}";
k.npcs.kurt.durumlar["default"].tik = [{ tur: "script", siklik: 10, ad: "kurt_koru", fonksiyon: "" }];
yap("esya:sag");
```

## Kurdun kimliği nerede dursun?

Düdük bir sonraki çalışta aynı kurdu bulmak zorunda. Kimliğini nereye yazarsın?

```secenek
- [x] Oyuncunun defterine, yazı olarak :: Evet. Defter kalıcıdır ve her oyuncunun kendi satırı olur.
- [ ] Scriptin en üstündeki bir değişkene :: Sunucu kapanınca ya da script kaydedilince silinir. Üstelik bütün oyuncular aynı kutuyu paylaşır.
- [ ] Sunucunun defterine, `kurt` satırına :: İkinci oyuncu düdüğü çalınca birincinin satırı ezilir; kurdu sahipsiz kalır.
```

## Zor hali: yaralandığını haber versin
bravo: Kurdun kendi defteri var ve sahibini orada saklıyor. Evcil hayvan, muhafız, taşıyıcı: hepsi böyle kurulur.
bolumler: scripts, npcs
ac: scripts/duduk
ortam: {"dunya":"meydan","kip":0,"kontrol":["esya","npcVur"],"konum":[0.5,0.5],"defterGoster":true}

Kurdun canı **10** ya da altına inince **sahibine** mesaj gitsin.

Hasar tetikleyicisinde özne kurttur; sahibi orada yoktur. O yüzden kurt sahibini **kendi defterine** yazmalı. NPC'nin de oyuncu gibi defteri vardır:

```javascript
kurt.getStates().setString("sahip", p.getUniqueId());
```

Yazan `duduk`, okuyan yeni bir script: `kurt_haber`.

```kurulum
{"scripts": {"duduk": "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}"}, "npcs": {"kurt": {"durumlar": {"default": {"morph": "{Name:\"minecraft:wolf\"}", "hiz": 1.4, "hasar": 4, "enCokCan": 30}}}}, "items": {"0": {"id": "bone", "n": 1, "ad": "§fKurt Düdüğü", "lore": ["§7Sağ tıkla: çağır ya da gönder"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "duduk", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
`duduk` kurdun defterine `sahip` satırını yazsın. `kurt_haber` adında bir script oluştur, kurdun **hasar alma tetikleyicisi**'ne bağla: canı 10 ya da altındaysa sahibine içinde **yaralı** geçen bir mesaj göndersin.
```

```adimlar
1. `duduk` scriptinde kurt doğduktan sonra `sahip` satırını yaz.
2. Yeni script `kurt_haber`: `if (kurt.getHp() > 10) return;`
3. Kimliği kurdun defterinden oku, sahibini `getEntity` ile bul. Bulduysan mesajı gönder.
4. **kurt** kaydında **NPC hasar alma tetikleyicisi**'ne bağla.
5. Düdüğü çal, kurda üç kez vur.
```

```cozum
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    kurt.getStates().setString(\"sahip\", p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
k.scripts.kurt_haber = "function main(c)\n{\n    var kurt = c.getSubject();\n    if (kurt.getHp() > 10) return;\n\n    var id = kurt.getStates().getString(\"sahip\");\n    var sahip = id ? c.getServer().getEntity(id) : null;\n    if (sahip) sahip.send(\"§cKurdun yaralı! Canı: \" + Math.ceil(kurt.getHp()));\n}";
k.npcs.kurt.durumlar["default"].hasarAldi = [{ tur: "script", ad: "kurt_haber", fonksiyon: "" }];
yap("esya:sag");
```

```ipucu
Sahibi oyundan çıkmışsa `getEntity` boş döner. `if (sahip)` olmadan script her vuruşta hata verir.
```

```denetim
dene("Kurt sahibini defterine yazıyor", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"); d.olsun(v, "Kurt gelmedi."); d.olsun(v.getStates().getString("sahip") === d.oyuncu.getUniqueId(), "Kurdun defterinde sahip satırı yok ya da sahibinin UUID'si değil."); });
dene("Sağlıklıyken susuyor", function (d) { d.is({ tur: "esya" }); d.olsun(d.npc("kurt"), "Kurt gelmedi."); d.vur(d.npc("kurt"), 7); d.olsun(!d.gordu("yaralı"), "Canı 23 iken yaralı mesajı geldi."); });
dene("Canı 10'un altına inince sahibine yazıyor", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"), a = d.baskasi("Kerem", 3, 64, 3); d.olsun(v, "Kurt gelmedi."); d.vur(v, 22); d.olsun(d.gordu("yaralı"), "Canı 8'e indi, sahibine \"yaralı\" mesajı gelmedi."); d.olsun(!d.sohbet(a).length, "Mesaj yanındaki Kerem'e de gitti. Yalnız sahibine gönder."); });
dene("Bir vuruşa bir haber", function (d) { d.is({ tur: "esya" }); var v = d.npc("kurt"); d.olsun(v, "Kurt gelmedi."); d.vur(v, 22); d.bekle(60); var n = d.sohbet().filter(function (m) { return /yaralı/i.test(m); }).length; d.olsun(n === 1, "Kurda bir kez vuruldu, " + n + " mesaj geldi. Scripti tik tetikleyicisine değil, hasar alma tetikleyicisine bağla."); });
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    kurt.getStates().setString(\"sahip\", p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
k.scripts.kurt_haber = "function main(c)\n{\n    var kurt = c.getSubject();\n    if (kurt.getHp() > 10) return;\n\n    var id = kurt.getStates().getString(\"sahip\");\n    var sahip = id ? c.getServer().getEntity(id) : null;\n    if (sahip) c.getServer().getPlayer(\"Kerem\") && c.getServer().getPlayer(\"Kerem\").send(\"§cKurdun yaralı! Canı: \" + Math.ceil(kurt.getHp()));\n}";
k.npcs.kurt.durumlar["default"].hasarAldi = [{ tur: "script", ad: "kurt_haber", fonksiyon: "" }];
yap("esya:sag");
```

```yanlis
k.scripts.duduk = "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n    var id = defter.getString(\"kurt\");\n    var eski = id ? c.getServer().getEntity(id) : null;\n\n    if (eski)\n    {\n        eski.remove();\n        defter.reset(\"kurt\");\n        p.sendActionBar(\"§7Kurdun ormana döndü\");\n        return;\n    }\n\n    var k = p.getPosition();\n    var kurt = c.getWorld().spawnNpc(\"kurt\", k.x + 1, k.y, k.z);\n    kurt.setName(\"§f\" + p.getName() + \"'in kurdu\");\n    kurt.follow(p.getUniqueId());\n    kurt.getStates().setString(\"sahip\", p.getUniqueId());\n    defter.setString(\"kurt\", kurt.getUniqueId());\n}";
k.scripts.kurt_haber = "function main(c)\n{\n    var kurt = c.getSubject();\n\n    var id = kurt.getStates().getString(\"sahip\");\n    var sahip = id ? c.getServer().getEntity(id) : null;\n    if (sahip) sahip.send(\"§cKurdun yaralı! Canı: \" + Math.ceil(kurt.getHp()));\n}";
k.npcs.kurt.durumlar["default"].hasarAldi = [{ tur: "script", ad: "kurt_haber", fonksiyon: "" }];
yap("esya:sag");
```

## Kendi oyununda yap

Kurt gerçek oyunda senden biraz daha akıllı yürür, ama emirler aynıdır.

```liste
- `kurt` kaydını kur, görünüm olarak bir kurt seç, hızını 1.4 yap :: Hız 3 kalırsa kurt senden önce varır.
- Bir kemiği eline al, `END` tuşuyla scriptli eşya yap, sağ tıkına `duduk` scriptini bağla :: Havaya sağ tık ve bloğa sağ tık ayrı kutulardır.
- Düdüğü çal, yürü, ata bin, uzaklaş :: Kurt 12 bloktan fazla geride kalınca ışınlanır.
- Oyundan çık ve gir, düdüğü bir daha çal :: Defter kalıcı olduğu için script eski kurdu bulur ve gönderir. Bulamazsa kurdun olduğu yer yüklü değildir.
```

## Son

Kurt gelir, izler, korur, yaralanınca haber verir ve isteyince gider. Beşi de aynı iki bilgiye dayanıyor: kurt sahibini tanır, sahibi kurdun kimliğini saklar.

NPC konusu burada bitti. Sırada köye iş getiren görevler var.
