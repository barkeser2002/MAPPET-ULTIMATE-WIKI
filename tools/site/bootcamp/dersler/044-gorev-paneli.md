# Görev paneli: hedef ve ödül
slug: gorev-paneli
seviye: orta
bolum: Görev, fraksiyon, üretim
sure: 12
simge: writable_book
ozet: Köye ilk görevi kur: üç zombi, beş kemik, bir kılıç. Takipçi sağ üstte kendiliğinden sayar.
hedef: Panelden hedefi, ödülü ve bitiş kutlaması olan bir görev kuracak, oyuncuya vereceksin.

`!gorev` gibi görevleri kodla yazabilirsin: sayaç, ödül, "zaten aldın" kontrolü, hepsi senin işin. Mappet'in **Görevler** bölümü bu işlerin çoğunu hazır yapar. Sen yalnız üç şeyi söylersin: ne yapılacak, karşılığında ne verilecek, bitince ne olacak.

## İlk görev
bravo: Sağ üstte takipçi belirdi ve kendisi saydı. Tek satır kod yok.
bolumler: quests
ac: quests
ortam: {"dunya":"meydan","kip":0,"kontrol":["vur","canavar","gunluk","sohbet"],"varliklar":[["zombie",-3.5,13.5],["zombie",0.5,14.5],["zombie",4.5,13.5]],"konum":[0.5,0.5],"canavar":"hafif"}

Bir görevin kalbi **hedefleridir**. Dört tür ekleyebilirsin:

| Hedef | Ne ister |
| --- | --- |
| Öldürme | Şu yaratıktan şu kadar öldür |
| Toplama | Şu eşyadan şu kadar getir |
| Durum | Bir koşul doğru olsun |
| Diyalog okuma | Biriyle konuş |

Görev listede durmakla oyuncuya verilmiş olmaz. Vermenin en kısa yolu bir komut:

```text
/mp quest accept @p koruyucu
```

Paneldeki **▶ Görevi kabul et** düğmesi de aynı komutu senin için gönderir.

Oyuncu görevi alınca sağ üstte **görev takipçisi** çıkar. **J** tuşu ise **günlüğü** açar: açıklama, hedefler ve ödül orada yazar.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "quests": {}}
```

```gorev
`koruyucu` adında bir görev oluştur. Bir **başlığı** olsun ve **3 zombi** öldürmeyi istesin. Görevi kendine ver, bir zombiye vur, takipçiyi izle.
```

```adimlar
1. **+ Ekle**, ad `koruyucu`, **Tamam**.
2. Başlık: `§6Köyün Koruyucusu`
3. **+ Öldürme hedefi ekle**. Varlık **Zombi**, sayı `3`.
4. **▶ Görevi kabul et**.
5. **Kapat**, zombileri bekle, **Yakındaki canavara vur**. Üç vuruşta düşerler.
```

```cozum
k.quests = { koruyucu: {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3}]} };
yap("komut:/mp quest accept @p koruyucu");
yap("gorev:sayildi:koruyucu");
```

```ipucu
Yeni hedefin sayısı **0** gelir. 0 bırakırsan görev alındığı an tamam sayılır.
```

```denetim
dene("koruyucu görevi zombi istiyor", function (d) { var q = (d.k.quests || {}).koruyucu; d.olsun(q, "koruyucu adında bir görev yok. Adı küçük harfle ve tam böyle yaz."); d.olsun(q.baslik.trim(), "Görevin başlığı boş. Takipçide ve günlükte bu yazı görünür."); var h = q.hedefler.filter(function (x) { return x.tur === "oldur"; })[0]; d.olsun(h, "Öldürme hedefi eklenmemiş."); d.olsun(h.varlik === "minecraft:zombie", h.varlik ? "Hedefteki varlık zombi değil." : "Öldürme hedefinde varlık seçilmemiş."); });
dene("Üç zombide tamamlanıyor", function (d) { d.olsun((d.k.quests || {}).koruyucu, "Önce görevi oluştur."); d.gorevAl("koruyucu"); d.olsun(!d.gorev("koruyucu").tamam, "Görev alındığı an tamam sayılıyor. Hedefin sayısı 0 kalmış."); d.oldurt("zombie", 2); d.olsun(d.gorev("koruyucu") && !d.gorev("koruyucu").tamam, "İki zombide bitti. Sayı 3 olmalı."); d.oldurt("zombie", 1); var g = d.gorev("koruyucu"); d.olsun(!g || g.tamam, "Üç zombi öldü, görev hâlâ tamam değil: " + g.hedefler.map(function (h) { return h.n + "/" + h.cok; }).join(", ")); }, { varliklar: [] });
dene("Görevi kendine verdin", function (d) { d.olsun(d.yapti(/^(komut:\/?mp quest accept \S+ koruyucu|gorev:alindi:koruyucu)/), "Görevi ver: paneldeki ▶ Görevi kabul et düğmesi ya da sohbette /mp quest accept @p koruyucu"); });
dene("Bir zombi sayıldı", function (d) { d.olsun(d.yapti(/^gorev:(sayildi|bitti):koruyucu/), "Görev sende. Şimdi oyunda zombilere vur: ilk zombi düşünce takipçideki sayı artacak."); });
```

```yanlis
k.quests = { koruyucu: {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":0}]} };
yap("komut:/mp quest accept @p koruyucu");
```

```yanlis
k.quests = { koruyucu: {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:skeleton","n":3}]} };
yap("komut:/mp quest accept @p koruyucu");
```

## Kemik topla, kılıcı kazan
bravo: Beşinci kemik cebe girdiği an kılıç geldi. Kemikleri de görev aldı.
bolumler: quests
ac: quests/koruyucu
ortam: {"dunya":"meydan","kip":0,"kontrol":["vur","canavar","gunluk","sohbet"],"varliklar":[["zombie",-3.5,13.5],["zombie",0.5,14.5],["zombie",4.5,13.5],["skeleton",-6.5,9.5],["skeleton",7.5,9.5],["skeleton",3.5,15]],"konum":[0.5,0.5],"canavar":"hafif"}

Üç zombiyi öldürdün ama ödül gelmedi. İki sebep vardı: görevin ödülü yoktu ve kimse görevi **teslim almadı**.

Mappet görevi normalde bir diyalogda teslim edilsin ister: muhtara dönersin, **Tamamla** dersin, ödülü verir. Teslim alacak kimse yoksa **Anında** kutusunu işaretlersin. O zaman son hedef tutunca görev kendini bitirir.

**Toplama hedefi** eşyayı yalnız saymaz: görev biterken istediği kadarını çantandan **alır**.

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}]}}}
```

```gorev
Göreve ikinci bir hedef ekle: **5 kemik** toplanacak. Ödül **1 demir kılıç** olsun ve son hedef tutunca kendiliğinden gelsin. Sonra görevi alıp bitir.
```

```adimlar
1. **+ Toplama hedefi ekle**: **Kemik**, `5`.
2. **Ödüller**, **+ Eşya yığını ödülü ekle**: **Demir kılıç**, `1`.
3. **Genel** bölümünde **Anında** kutusunu işaretle.
4. **▶ Görevi kabul et**, **Kapat**.
5. Zombileri ve iskeletleri yen, düşen kemiklerin üstünden geç.
```

```cozum
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3},{"tur":"topla","esya":{"id":"bone","n":5}}],"oduller":[{"id":"iron_sword","n":1}],"aninda":true};
yap("komut:/mp quest accept @p koruyucu");
yap("gorev:bitti:koruyucu");
```

```ipucu
Bu sayfada bir iskelet iki kemik düşürür: beş kemik için üç iskelet gerekir. Yetmezse **Canavar çağır**. Gerçek oyunda 0 ile 2 arası düşer.
```

```denetim
dene("İki hedef de duruyor", function (d) { var h = d.k.quests.koruyucu.hedefler, t = h.filter(function (x) { return x.tur === "topla"; })[0]; d.olsun(h.some(function (x) { return x.tur === "oldur"; }), "Zombi hedefi gitmiş. İkisi birlikte durmalı."); d.olsun(t, "Toplama hedefi yok."); d.olsun(t.esya.id === "bone", "Toplama hedefindeki eşya kemik olmalı."); d.olsun(t.esya.n === 5, "Toplanacak kemik sayısı 5 olmalı, şimdi " + t.esya.n + "."); });
dene("Bitince kılıç geliyor, kemikler gidiyor", function (d) { d.gorevAl("koruyucu"); d.oldurt("zombie", 3); d.olsun(!d.oyuncudaki("iron_sword"), "Kemik toplamadan kılıç geldi."); d.topla("bone", 5); d.olsun(!d.gorev("koruyucu"), d.k.quests.koruyucu.aninda ? "Bütün hedefler tuttu, görev hâlâ sürüyor." : "Bütün hedefler tuttu ama görev bitmedi: Anında kapalı, görev teslim edilmeyi bekliyor."); d.olsun(d.oyuncudaki("iron_sword") === 1, "Görev bitti, demir kılıç gelmedi. Ödüller bölümüne ekle."); d.olsun(!d.oyuncudaki("bone"), "Kemikler oyuncuda kaldı."); }, { varliklar: [] });
dene("Görevi bitirdin", function (d) { d.olsun(d.yapti(/^gorev:bitti:koruyucu/) || d.yapti(/^komut:\/?mp quest accept/), "Görevi al ve oyunda bitir."); });
dene("Oyunda sonuna kadar oynadın", function (d) { d.olsun(d.yapti(/^gorev:bitti:koruyucu/), "Görev sende ama daha bitmedi. Oyunda üç zombi devir, iskeletlerden beş kemik topla; kılıç kendiliğinden gelecek. Yakında canavar kalmazsa Canavar çağır düğmesine bas."); });
```

```yanlis
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3},{"tur":"topla","esya":{"id":"bone","n":5}}],"oduller":[{"id":"iron_sword","n":1}]};
yap("komut:/mp quest accept @p koruyucu");
```

```yanlis
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3},{"tur":"topla","esya":{"id":"bone","n":5}}],"aninda":true};
yap("komut:/mp quest accept @p koruyucu");
```

```yanlis
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"topla","esya":{"id":"bone","n":5}}],"oduller":[{"id":"iron_sword","n":1}],"aninda":true};
yap("komut:/mp quest accept @p koruyucu");
```

## Bitişi kutla
bravo: Başlık, ses ve itibar puanı. Görev paneli eşya verir, gerisini tetikleyici yapar.
bolumler: quests
ac: quests/koruyucu
ortam: {"dunya":"meydan","kip":0,"kontrol":["vur","canavar","gunluk","sohbet"],"varliklar":[["zombie",-3.5,13.5],["zombie",0.5,14.5],["zombie",4.5,13.5],["skeleton",-6.5,9.5],["skeleton",7.5,9.5],["skeleton",3.5,15]],"defterGoster":true,"konum":[0.5,0.5],"canavar":"hafif"}

**Ödüller** listesine yalnız eşya konur. Para, itibar, unvan, başlık ya da ses vermek için **Tamamlandığında** tetikleyicisini kullanırsın. Orada özne görevi bitiren oyuncudur.

Takipçideki satırları da güzelleştirebilirsin. **Özel hedef mesajı** kutusuna yazdığın metinde şu parçalar dolar:

| Parça | Öldürme hedefi | Toplama hedefi |
| --- | --- | --- |
| `${entity}` | yaratığın adı | |
| `${name}` | | eşyanın adı |
| `${count}` | şimdiye kadar | şimdiye kadar |
| `${total}` | istenen | istenen |

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Gece köye zombiler iniyor. Üçünü durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}, {"tur": "topla", "esya": {"id": "bone", "n": 5}}], "oduller": [{"id": "iron_sword", "n": 1}], "aninda": true}}}
```

```gorev
Görev bitince oyuncunun `itibar` durumu **10** artsın ve bir **ses** çalsın. Zombi hedefinin satırında kendi metnin görünsün: içinde `${count}` ve `${total}` olsun.
```

```adimlar
1. **Tetikleyiciler**, **Tamamlandığında**, **+ Ekle**, **Durum**: işlem **Ekle**, anahtar `itibar`, değer `10`, hedef **Özne**.
2. **+ Ekle**, **Ses olayı**: beğendiğin bir ses, hedef **Özne**. **Tamam**.
3. Zombi hedefinin **Özel hedef mesajı**: `§7Zombi: §f${count}§7/${total}`
4. **▶ Görevi kabul et** ve bitir.
```

```cozum
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"mesaj":"§7Zombi: §f${count}§7/${total}"},{"tur":"topla","esya":{"id":"bone","n":5},"mesaj":"§7Kemik: §f${count}§7/${total}"}],"oduller":[{"id":"iron_sword","n":1}],"aninda":true,"bitti":[{"tur":"command","siklik":1,"komut":"title @p title {\"text\":\"Köy güvende\",\"color\":\"gold\"}"},{"tur":"sound","siklik":1,"ses":"ui.toast.challenge_complete","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"itibar","deger":"10","hedef":"subject"}]};
yap("komut:/mp quest accept @p koruyucu");
yap("gorev:bitti:koruyucu");
```

```ipucu
Hedefi **Genel** bırakırsan puan sunucunun defterine yazılır: bir oyuncu kazanır, herkes kazanmış görünür.
```

```denetim
dene("Bitince itibar 10 artıyor", function (d) { d.gorevAl("koruyucu"); d.oldurt("zombie", 3); d.topla("bone", 5); d.olsun(!d.gorev("koruyucu"), "Görev bitmedi. Hedeflere ve Anında kutusuna dokunma."); d.olsun(d.puan("itibar") === 10, d.puan("itibar", true) ? "itibar sunucunun defterine yazıldı. Durum bloğunun hedefini Özne yap." : "Görevi bitiren oyuncunun itibar durumu " + d.puan("itibar") + ", 10 olmalı."); }, { varliklar: [] });
dene("Ses çalıyor", function (d) { var t = d.k.quests.koruyucu.bitti || []; d.olsun(t.some(function (x) { return x.tur === "sound" && x.ses; }), "Tamamlandığında tetikleyicisinde sesi seçilmiş bir Ses olayı yok."); });
dene("Zombi satırı senin metnin", function (d) { var h = d.k.quests.koruyucu.hedefler.filter(function (x) { return x.tur === "oldur"; })[0]; d.olsun(h && h.mesaj, "Zombi hedefinin Özel hedef mesajı boş."); d.olsun(/\$\{count\}/.test(h.mesaj) && /\$\{total\}/.test(h.mesaj), "Mesajda ${count} ya da ${total} yok; oyuncu kaç kaldığını göremez. Süslü parantezler de yazılmalı."); });
dene("Yeni haliyle aldın", function (d) { d.olsun(d.yapti(/^(komut:\/?mp quest accept|gorev:alindi)/), "Görevi ver ve takipçiye bak."); });
dene("Eski puan silinmiyor", function (d) { d.oyuncu.getStates().setNumber("itibar", 5); d.gorevAl("koruyucu"); d.oldurt("zombie", 3); d.topla("bone", 5); d.olsun(d.puan("itibar") === 15, "Oyuncunun itibarı 5 iken görev bitti, " + d.puan("itibar") + " oldu; 15 olmalıydı. Durum bloğunun işlemini Ekle yap."); }, { varliklar: [] });
dene("Kutlamayı oyunda gördün", function (d) { d.olsun(d.yapti(/^gorev:bitti:koruyucu/), "Görev sende ama daha bitmedi. Oyunda üç zombi devir, beş kemik topla; yazıyı gör, sesi duy."); });
```

```yanlis
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"mesaj":"§7Zombi: §f${count}§7/${total}"},{"tur":"topla","esya":{"id":"bone","n":5},"mesaj":"§7Kemik: §f${count}§7/${total}"}],"oduller":[{"id":"iron_sword","n":1}],"aninda":true,"bitti":[{"tur":"sound","siklik":1,"ses":"ui.toast.challenge_complete","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"itibar","deger":"10","hedef":"global"}]};
yap("komut:/mp quest accept @p koruyucu");
```

```yanlis
k.quests.koruyucu = {"baslik":"§6Köyün Koruyucusu","oyku":"Gece köye zombiler iniyor. Üçünü durdur.","hedefler":[{"tur":"oldur","varlik":"minecraft:zombie","n":3,"mesaj":"Zombi öldür"},{"tur":"topla","esya":{"id":"bone","n":5}}],"oduller":[{"id":"iron_sword","n":1}],"aninda":true,"bitti":[{"tur":"command","siklik":1,"komut":"title @p title {\"text\":\"Köy güvende\",\"color\":\"gold\"}"},{"tur":"sound","siklik":1,"ses":"ui.toast.challenge_complete","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"itibar","deger":"10","hedef":"subject"}]};
yap("komut:/mp quest accept @p koruyucu");
```

## Bu haydut, o köylü değil
bravo: Yalnız haydut sayıldı. NBT, görevin gözüne taktığın süzgeç gibi.
bolumler: quests
ac: quests/haydut_avi
ortam: {"dunya":"meydan","kip":0,"kontrol":["npcVur","gunluk","sohbet"],"konum":[0.5,0.5]}

Öldürme hedefinde varlık olarak **Mappet NPC** seçebilirsin. Ama bütün NPC'lerin türü aynıdır: demirci de haydut da `mappet:npc`. Böyle bırakırsan oyuncu bir köylüye vurup görevi bitirir.

**Eşleşen NBT** kutusu yaratığın içindeki bilgiye bakar. NPC'nin paneldeki kimliği şurada durur:

```text
{State:{Id:"haydut"}}
```

```kurulum
{"items": {"0": {"id": "stone_sword", "ad": "", "lore": []}}, "npcs": {"haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "enCokCan": 14, "dolas": true, "hiz": 1}}}, "koylu": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}", "enCokCan": 14, "hiz": 1, "bak": true}}}}, "canlilar": [{"npc": "haydut", "x": -2.5, "z": 9.5}, {"npc": "koylu", "x": 3.5, "z": 5.5}], "quests": {"haydut_avi": {"baslik": "§cHaydudu Yakala", "aninda": true, "oduller": [{"id": "emerald", "n": 3}], "hedefler": [{"tur": "oldur", "varlik": "mappet:npc", "n": 1, "nbt": "", "mesaj": "Haydudu yakala"}]}}}
```

```gorev
`haydut_avi` görevi yalnız `haydut` kimlikli NPC'yi saysın. Köylü sayılmasın. Sonra görevi al ve haydudu yakala.
```

```adimlar
1. Hedefin **Eşleşen NBT** kutusu: `{State:{Id:"haydut"}}`
2. **▶ Görevi kabul et**, **Kapat**.
3. Önce köylüye değil, hayduda vur.
```

```cozum
k.quests.haydut_avi = {"baslik":"§cHaydudu Yakala","aninda":true,"oduller":[{"id":"emerald","n":3}],"hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":1,"nbt":"{State:{Id:\"haydut\"}}","mesaj":"Haydudu yakala"}]};
yap("komut:/mp quest accept @p haydut_avi");
yap("gorev:bitti:haydut_avi");
```

```ipucu
Büyük küçük harf önemlidir: `State` ve `Id` büyük harfle başlar, kimlik paneldeki gibi yazılır.
```

```denetim
dene("Haydut sayılıyor", function (d) { d.gorevAl("haydut_avi"); d.oldurt("mappet:npc", 1, "haydut"); d.olsun(!d.gorev("haydut_avi"), "Haydut öldü ama görev saymadı. NBT'yi harfi harfine yaz: {State:{Id:\"haydut\"}}"); });
dene("Köylü sayılmıyor", function (d) { d.gorevAl("haydut_avi"); d.oldurt("mappet:npc", 1, "koylu"); d.olsun(d.gorev("haydut_avi"), "Köylü ölünce görev bitti. Eşleşen NBT kutusu boş ya da çok genel."); });
dene("Görevi aldın", function (d) { d.olsun(d.yapti(/^(komut:\/?mp quest accept|gorev:alindi)/), "Görevi ver ve hayduda vur."); });
dene("Haydudu yakaladın", function (d) { d.olsun(d.yapti(/^gorev:bitti:haydut_avi/), "Görev sende. Şimdi oyunda hayduda, düşene kadar vur."); });
```

```yanlis
k.quests.haydut_avi = {"baslik":"§cHaydudu Yakala","aninda":true,"oduller":[{"id":"emerald","n":3}],"hedefler":[{"tur":"oldur","varlik":"mappet:npc","n":1,"nbt":"{State:{Id:\"Haydut\"}}","mesaj":"Haydudu yakala"}]};
yap("komut:/mp quest accept @p haydut_avi");
```

```yanlis
yap("komut:/mp quest accept @p haydut_avi");
```

## Hangisi nereye?

Aynı görevin parçaları. Her biri görev panelinde hangi bölüme girer?

```gorev
Parçaları doğru bölüme koy.
```

```tasi
- Üç zombi öldür => Hedefler :: Öldürme hedefi.
- 1 demir kılıç ver => Ödüller :: Ödüller listesine yalnız eşya girer.
- 50 altın puanı ekle => Tamamlandığında :: Puan eşya değildir, durumdur. Durum tetikleyicisi yazar.
- Görevi alınca bir at doğur => Kabul edildiğinde :: Görev verildiği an çalışır; script ya da komut bloğu koyarsın.
- Vazgeçince atı geri al => Reddedildiğinde :: Oyuncu günlükten görevi bırakınca çalışır.
```

## Paneli değiştirdin, oyuncu ne görür?

Bir oyuncu `koruyucu` görevini aldı ve oynuyor. Sen panelde zombi sayısını 3'ten 10'a çıkarıp kaydettin. O oyuncunun takipçisinde ne yazar?

```secenek
- [x] Hâlâ 3 :: Evet. Oyuncu görevi alırken bir kopyasını yanına alır. Yeni hali, oyundan çıkıp girince ya da görevi bırakıp yeniden alınca gelir.
- [ ] Hemen 10 :: Panel kaydı değişti, ama oyuncunun elindeki kopya ayrı bir kâğıttır.
- [ ] Görev silinir :: Silinmez, eski haliyle sürer.
```

## Zor hali: köyün üç köşesi
bravo: Öldürmek yok, toplamak yok; yalnız gezmek. Durum hedefi aklına gelen her şeyi göreve çevirir.
bolumler: quests, regions
ac: quests
ortam: {"dunya":"meydan","kip":0,"kontrol":["yuru","gunluk","sohbet"],"konum":[0.5,0.5],"defterGoster":true,"yerler":[["Kuyuya yürü",0.5,9.8],["Batıdaki eve yürü",-10.5,12.5],["Doğudaki eve yürü",11.5,12.5]]}

Köye yeni gelen oyuncu köyü tanısın: kuyuya, batıdaki eve ve doğudaki eve uğrasın.

Üç bölge hazır ve her biri giren **oyuncunun** defterine bir satır yazıyor: `kose_kuyu`, `kose_bati`, `kose_dogu`.

**Durum hedefi** bir koşula bakar. Koşulu, koşul dersindeki gibi bloklarla kurarsın.

Bilmen gereken iki huyu var:

- Hedefin adını senin yazman gerekir. Mesaj kutusu boşsa takipçide boş bir satır görünür.
- Koşula yalnız **bir durum değişince** yeniden bakılır. Oyuncu görevi almadan kuyuya uğradıysa, hedef o an değil, bir sonraki durum değişikliğinde tutar.

```kurulum
{"quests": {}, "blocks": [{"id": "region", "ad": "Kuyu", "x": 0, "y": 64, "z": 10, "gecilir": true, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 3, "giris": [], "cikis": [], "tik": [], "durumYaz": true, "durum": "kose_kuyu", "hedef": "subject", "eklemeli": true, "birKez": true, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 2.5, "by": 2, "bz": 1.5}]}, {"id": "region", "ad": "Batı evi", "x": -11, "y": 64, "z": 12, "gecilir": true, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 3, "giris": [], "cikis": [], "tik": [], "durumYaz": true, "durum": "kose_bati", "hedef": "subject", "eklemeli": true, "birKez": true, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 2.5, "by": 2, "bz": 1.5}]}, {"id": "region", "ad": "Doğu evi", "x": 11, "y": 64, "z": 12, "gecilir": true, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 3, "giris": [], "cikis": [], "tik": [], "durumYaz": true, "durum": "kose_dogu", "hedef": "subject", "eklemeli": true, "birKez": true, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 2.5, "by": 2, "bz": 1.5}]}]}
```

```gorev
`koyu_tani` görevini kur: üç yere de uğranınca kendiliğinden bitsin ve **pusula** versin. Takipçide ne yapılacağı yazsın.
```

```adimlar
1. Görevi ekle, başlığını yaz, **Anında** kutusunu işaretle, ödüle **Pusula** koy.
2. **+ Durum hedefi ekle**, **Koşulu düzenle...**, **Durum** bloğu: `kose_kuyu`, `>=`, `1`, hedef **Özne**.
3. **Özel hedef mesajı**: `Kuyuya uğra`
4. Batı ve doğu için iki hedef daha ekle.
5. **▶ Görevi kabul et** ve köyü dolaş.
```

```cozum
k.quests.koyu_tani = {"baslik":"§bKöyü Tanı","oyku":"Kuyuya, batıdaki ve doğudaki eve uğra.","aninda":true,"oduller":[{"id":"compass","n":1}],"hedefler":[{"tur":"durum","mesaj":"Kuyuya uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_kuyu","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}},{"tur":"durum","mesaj":"Batıdaki eve uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_bati","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}},{"tur":"durum","mesaj":"Doğudaki eve uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_dogu","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}}]};
yap("komut:/mp quest accept @p koyu_tani");
```

```baska
k.quests.koyu_tani = {"baslik":"§bKöyü Tanı","oyku":"Kuyuya, batıdaki ve doğudaki eve uğra.","aninda":true,"oduller":[{"id":"compass","n":1}],"hedefler":[{"tur":"durum","mesaj":"Köyün üç köşesini gez","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_kuyu","kiyas":">=","deger":1,"metin":"","hedef":"subject"},{"tur":"state","degil":false,"veya":false,"id":"kose_bati","kiyas":">=","deger":1,"metin":"","hedef":"subject"},{"tur":"state","degil":false,"veya":false,"id":"kose_dogu","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}}]};
yap("komut:/mp quest accept @p koyu_tani");
```

```ipucu
Durum bloğunun hedefi **Genel** gelir, yani sunucunun defterine bakar. Bölgeler oyuncunun defterine yazıyor: hedefi **Özne** yap.
```

```denetim
dene("Üç yere uğrayınca pusula geliyor", function (d) { d.olsun((d.k.quests || {}).koyu_tani, "koyu_tani adında bir görev yok."); d.gorevAl("koyu_tani"); d.isinla(0.5, 9.8); d.bekle(5); d.isinla(-10.5, 12.5); d.bekle(5); d.olsun(!d.oyuncudaki("compass"), "İki yerden sonra pusula geldi."); d.isinla(11.5, 12.5); d.bekle(5); d.olsun(!d.gorev("koyu_tani"), "Üç yere de uğrandı, görev bitmedi. " + (d.k.quests.koyu_tani.aninda ? "Koşullardaki anahtarlara ve hedefin Özne olduğuna bak." : "Anında kutusu kapalı.")); d.olsun(d.oyuncudaki("compass") === 1, "Görev bitti, pusula gelmedi."); });
dene("Alınca hemen bitmiyor", function (d) { d.olsun((d.k.quests || {}).koyu_tani, "Önce görevi kur."); d.gorevAl("koyu_tani"); d.isinla(-10.5, 12.5); d.bekle(5); d.olsun(d.gorev("koyu_tani"), "Tek yere uğrayınca bitti. Üç yer de gerekli."); });
dene("Takipçide satır boş değil", function (d) { d.olsun((d.k.quests || {}).koyu_tani, "Önce görevi kur."); d.olsun(d.k.quests.koyu_tani.hedefler.length && d.k.quests.koyu_tani.hedefler.every(function (h) { return h.mesaj.trim(); }), "Durum hedefinin mesajı boş: oyuncu ne yapacağını göremez."); });
dene("Kuyu da gerekli", function (d) { d.olsun((d.k.quests || {}).koyu_tani, "Önce görevi kur."); d.gorevAl("koyu_tani"); d.isinla(-10.5, 12.5); d.bekle(5); d.isinla(11.5, 12.5); d.bekle(5); d.olsun(d.gorev("koyu_tani"), "Kuyuya uğramadan bitti. kose_kuyu koşulu da eklenmeli."); });
dene("Görevin başlığı var", function (d) { var q = (d.k.quests || {}).koyu_tani; d.olsun(q, "Önce görevi kur."); d.olsun(q.baslik.trim(), "Görevin başlığı boş. Takipçinin ilk satırında bu yazı durur."); });
```

```yanlis
k.quests.koyu_tani = {"baslik":"§bKöyü Tanı","oyku":"Kuyuya, batıdaki ve doğudaki eve uğra.","aninda":true,"oduller":[{"id":"compass","n":1}],"hedefler":[{"tur":"durum","mesaj":"Kuyuya uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_kuyu","kiyas":">=","deger":1,"metin":"","hedef":"global"}]}},{"tur":"durum","mesaj":"Batıdaki eve uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_bati","kiyas":">=","deger":1,"metin":"","hedef":"global"}]}},{"tur":"durum","mesaj":"Doğudaki eve uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_dogu","kiyas":">=","deger":1,"metin":"","hedef":"global"}]}}]};
yap("komut:/mp quest accept @p koyu_tani");
```

```yanlis
k.quests.koyu_tani = {"baslik":"§bKöyü Tanı","oyku":"Kuyuya, batıdaki ve doğudaki eve uğra.","aninda":true,"oduller":[{"id":"compass","n":1}],"hedefler":[{"tur":"durum","mesaj":"Kuyuya uğra","kosul":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"kose_kuyu","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}}]};
yap("komut:/mp quest accept @p koyu_tani");
```

## Kendi oyununda yap

Bu sayfadaki takipçi ve günlük temsilidir. Gerçeğini kendi dünyanda gör.

```liste
- Panelde **Görevler** bölümünü aç, `koruyucu` görevini kur ve oynat simgesine bas :: Panel açıkken takipçi görünmez. Kapatınca sağ üstte belirir.
- Toplama hedefine kemiği çantandan sürükle, sayısını 5 yap :: Eşya kutusuna tıklayınca çantan açılır.
- **J** ile günlüğü aç, **Görünür** kutusunu kapat :: Görev sürer, yalnız takipçiden kalkar. Çok görevi olan oyuncu ekranını böyle toplar.
- Görevi bitir, sonra `/mp state print @s` yaz :: `quests.koruyucu` satırı, görevi kaç kez bitirdiğini tutar.
- `/mp quest complete @s koruyucu` yaz, hedefler eksikken :: Komut hedeflere bakmaz, ödülü verir. Bir görevi elle düzeltmek için iyidir, oyuncuya açma.
```

## Son

Köyün ilk görevi hazır: ne istediğini, ne vereceğini, bitince ne yapacağını biliyor. Yalnız onu veren sensin.

Sırada görevi NPC'nin ağzına koymak var. Muhtar görevi verecek, teslim alacak ve ardından yenisini açacak.
