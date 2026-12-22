# NPC davranışı: nöbet, devriye, savaş
slug: npc-davranisi
seviye: orta
bolum: NPC ve konuşma
sure: 10
simge: iron_sword
ozet: Meydanda devriye gezen muhafız, vurunca karşılık veren ve öldükten sonra geri gelen haydut.
hedef: NPC'nin nerede duracağını, nasıl dövüşeceğini ve ölünce ne olacağını panelden ayarlayacaksın.

Ayla yerinde duruyordu. Köyün iki NPC'ye daha ihtiyacı var: meydanı dolaşan bir **muhafız** ve kuyunun arkasında bekleyen bir **haydut**.

Bu derste kod neredeyse yok. Yürümek, durmak, vurmak, ölmek ve geri gelmek panelde hazır. Sen hangi ayarın ne yaptığını, hangisinin ötekini susturduğunu öğreneceksin.

## Dört köşede devriye
bravo: Muhafız meydanı dönüyor. Durması için sebep yok; sen gidince de dönecek.
bolumler: npcs
ac: npcs/muhafiz
ortam: {"dunya":"meydan","kip":1,"kontrol":["cagir:muhafiz","yuru"],"yerler":[["1. köşeye yürü",-5.5,2.5],["2. köşeye yürü",6.5,2.5],["3. köşeye yürü",6.5,11.5],["4. köşeye yürü",-5.5,11.5]],"koy":[-5.5,2.5]}

**Devriye noktaları** NPC'nin sırayla gideceği yerlerdir. **Hareket** sekmesindedir. Sayı yazmak zorunda değilsin: köşeye yürü, paneli aç, **Nokta ekle**'ye bas. Bulunduğun yer eklenir.

Son noktaya varınca ne olacağını **Döngüsel devriye** belirler:

- **Kapalı:** geldiği yoldan geri döner. 1, 2, 3, 4, 3, 2, 1.
- **Açık:** başa geçer. 1, 2, 3, 4, 1, 2.

Muhafızın hızı 1, yani senin yürüyüşüne yakın. Yeni kayıtta bu sayı **3** gelir ve NPC koşturur.

Altta bir kolaylık var: **muhafiz: yeniden koy** eskisini siler, paneldeki kaydın son halinden yenisini koyar. Kalıp ve kurabiyeyi hatırla.

```kurulum
{"npcs": {"muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "devriye": [[-6, 64, 2, []], [6, 64, 2, []]]}}}}}
```

```gorev
Muhafızın iki köşesi hazır. **3. ve 4. köşeyi** ekle, devriyeyi **döngüsel** yap, sonra muhafızı yeniden koyup izle.
```

```adimlar
1. Paneli kapat, **3. köşeye yürü** düğmesine bas ve varmasını bekle.
2. Paneli aç, **Hareket** sekmesinde **+ Nokta ekle**.
3. Aynısını **4. köşe** için yap.
4. **Döngüsel devriye** kutusunu işaretle, **Kapat**.
5. **muhafiz: yeniden koy**.
```

```cozum
var h = k.npcs.muhafiz.durumlar["default"];
h.devriye.push([6, 64, 11, []], [-6, 64, 11, []]); h.dongu = true;
yap("cagir:muhafiz");
```

```baska
var h = k.npcs.muhafiz.durumlar["default"];
h.devriye.push([5, 64, 12, []], [-5, 64, 12, []]); h.dongu = true;
yap("cagir:muhafiz");
```

```ipucu
Nokta yanlış yere düştüyse X ve Z kutularını elle düzelt. 3. köşe x 6, z 11; 4. köşe x -6, z 11.
```

```denetim
dene("Dört nokta var", function (d) { var n = d.npcHal("muhafiz").devriye.length; d.olsun(n === 4, "Devriyede " + n + " nokta var, dört olmalı."); });
dene("3. ve 4. nokta meydanın arka köşelerinde", function (d) { var l = d.npcHal("muhafiz").devriye; d.olsun(l.length > 3, "Önce noktaları ekle."); d.olsun(Math.hypot(l[2][0] - 6, l[2][2] - 11) < 3, "3. nokta x " + l[2][0] + ", z " + l[2][2] + " konumunda. x 6, z 11 dolayında olmalı."); d.olsun(Math.hypot(l[3][0] + 6, l[3][2] - 11) < 3, "4. nokta x " + l[3][0] + ", z " + l[3][2] + " konumunda. x -6, z 11 dolayında olmalı."); });
dene("Son köşeden başa geçiyor", function (d) { d.olsun(d.npcHal("muhafiz").dongu, "Döngüsel devriye kapalı: muhafız 4. köşeden 3. köşeye geri döner."); var v = d.tazeNpc("muhafiz"); d.bekle(420); var l = d.olay("yapildi").filter(function (e) { return e.ad === "npc:nokta:muhafiz:0"; }); d.olsun(l.length > 1, "Muhafız turu tamamlayamadı. Noktalar yürünebilir yerde mi?"); });
dene("Muhafızı yeniden koydun", function (d) { d.olsun((d.k.canlilar || []).length, "Kayıt hazır. Şimdi muhafiz: yeniden koy düğmesine bas."); var c = d.k.canlilar[0]; d.olsun(c.hal.devriye.length === 4, "Dünyadaki muhafız eski kalıptan çıkmış. Yeniden koy."); });
```

```yanlis
var h = k.npcs.muhafiz.durumlar["default"];
h.devriye.push([6, 64, 11, []], [-6, 64, 11, []]);
yap("cagir:muhafiz");
```

```yanlis
var h = k.npcs.muhafiz.durumlar["default"];
h.devriye.push([0, 64, 0, []], [0, 64, 0, []]); h.dongu = true;
```

## Muhafız neden yürümüyor?
bravo: İki ayar kavga etmez; biri ötekini susturur. Artık hangisinin sustuğunu biliyorsun.
bolumler: npcs
ac: npcs/muhafiz
ortam: {"dunya":"meydan","kip":1,"kontrol":["cagir:muhafiz"],"koy":[-5.5,2.5]}

Biri muhafıza **nöbet noktası** vermiş. Nöbet noktası olan NPC yerinde durur, kovalamaya giderse sonra oraya döner. Devriye noktaları hâlâ dolu, ama muhafız kıpırdamıyor.

NPC aynı anda tek bir yürüyüş işi yapar. Mappet yukarıdan aşağı bakar ve ilk dolu olanı seçer:

| Sıra | Ayar | Ne yapar |
| --- | --- | --- |
| 1 | Hedefi takip et | Birinin peşinden gider |
| 2 | Nöbet noktası | Yerinde durur |
| 3 | Devriye noktaları | Noktaları dolaşır |

Dövüş üçünün de önündedir. Biter bitmez NPC kendi işine döner.

```kurulum
{"npcs": {"muhafiz": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hiz": 1, "devriye": [[-6, 64, 2, []], [6, 64, 2, []], [6, 64, 11, []], [-6, 64, 11, []]], "dongu": true, "nobet": true, "nobetYeri": [-6, 64, 2]}}}}, "canlilar": [{"npc": "muhafiz", "x": -5.5, "z": 2.5}]}
```

```gorev
Muhafız yeniden devriyeye çıksın. Devriye noktalarına dokunma.
```

```adimlar
1. **Hareket** sekmesinde **Nöbet noktası** işaretini kaldır.
2. **Kapat**, sonra **muhafiz: yeniden koy**.
```

```cozum
k.npcs.muhafiz.durumlar["default"].nobet = false;
k.canlilar[0].hal.nobet = false;
yap("cagir:muhafiz");
```

```ipucu
Tablodaki sıraya bak: devriyenin üstünde dolu olan ne var?
```

```denetim
dene("Devriye noktaları yerinde", function (d) { d.olsun(d.npcHal("muhafiz").devriye.length === 4, "Devriye noktaları silinmiş. Sorun onlarda değildi."); });
dene("Panelden gelen muhafız yürüyor", function (d) { var v = d.tazeNpc("muhafiz"); d.bekle(160); d.olsun(d.olay("yapildi").some(function (e) { return e.ad === "npc:nokta:muhafiz:1"; }), "Muhafız hâlâ yerinde. Devriyeden önce gelen bir ayar açık."); });
dene("Dünyadaki muhafız da yürüyor", function (d) { var c = (d.k.canlilar || [])[0]; d.olsun(c, "Dünyada muhafız kalmamış. Yeniden koy."); d.olsun(!c.hal.nobet && !c.hal.takip, "Kayıt düzeldi ama dünyadaki muhafız eski kalıptan. muhafiz: yeniden koy düğmesine bas."); });
```

```yanlis
k.npcs.muhafiz.durumlar["default"].devriye = [];
```

```yanlis
k.npcs.muhafiz.durumlar["default"].nobet = false;
```

## Vurana karşılık veren haydut
bravo: Vurdun, kovaladı; kaçtın, kampına döndü. Oyuncunun kurtulma yolu olan düşman iyi düşmandır.
bolumler: npcs
ac: npcs/haydut
ortam: {"dunya":"meydan","kip":0,"kontrol":["cagir:haydut","npcVur","yuru"],"koy":[4.5,9.5],"yerler":[["Kaç!",0.5,-9.5],["Meydana dön",0.5,1.5]]}

Haydut kendisine vurulunca karşılık verir. Ne kadar tehlikeli olduğunu dört sayı belirler:

| Sekme | Ayar | Anlamı |
| --- | --- | --- |
| Can | Maks. HP | Kaç can. 20, oyuncu kadar demek |
| Hasar | Hasar | Bir vuruşun gücü. 2, bir kalp |
| Hasar | Hasar gecikmesi | İki vuruş arası, tik olarak |
| Hasar | Yedek mesafe | Nöbet yerinden en çok ne kadar uzağa kovalar |

**Yedek mesafe** yalnız **nöbet noktası** varken çalışır. Nöbeti olmayan NPC seni bırakmaz.

İki tuzak var. Haydut **yaratıcı moddaki** oyuncuya hiç saldırmaz; dövüşü hayatta kalma modunda dene. Bir de sen vurmadan sana saldırmaz: kendiliğinden saldıran düşman için **fraksiyon** gerekir, onun dersi birazdan geliyor.

```kurulum
{"npcs": {"haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1.2}}}}}
```

```gorev
Haydutu kur: **30** canı olsun, **4** vursun, vuruşları arasında **20** tik geçsin. Kampı **x 4, y 64, z 9**; oradan en çok **8** blok uzağa kovalasın. Sonra vur ve kaç.
```

```adimlar
1. **Can** sekmesi: Maks. HP `30`.
2. **Hasar** sekmesi: Hasar `4`, Hasar gecikmesi `20`, Yedek mesafe `8`.
3. **Hareket** sekmesi: **Nöbet noktası** işaretli, yeri `4`, `64`, `9`.
4. **Kapat**, **haydut: yeniden koy**, **haydut: vur**.
5. Birkaç vuruş ye, **Kaç!** düğmesine bas, haydutun geri dönüşünü izle.
```

```cozum
var h = k.npcs.haydut.durumlar["default"];
h.enCokCan = 30; h.hasar = 4; h.hasarGecikme = 20; h.yedek = 8; h.nobet = true; h.nobetYeri = [4, 64, 9];
yap("cagir:haydut");
```

```ipucu
Can sekmesinde bir de **Başlangıç HP** var. Mappet'in bu sürümü ona bakmıyor: NPC hep dolu canla gelir.
```

```denetim
dene("30 can, 4 hasar, 20 tik", function (d) { var h = d.npcHal("haydut"); d.olsun(h.enCokCan === 30, "Maks. HP " + h.enCokCan + ", 30 olmalı."); d.olsun(h.hasar === 4, "Hasar " + h.hasar + ", 4 olmalı."); d.olsun(h.hasarGecikme === 20, "Hasar gecikmesi " + h.hasarGecikme + ", 20 olmalı."); }, { kip: 0 });
dene("Vurunca karşılık veriyor", function (d) { var v = d.tazeNpc("haydut"); d.isinla(4.5, 7.5); d.bekle(80); d.vur(v); d.bekle(60); d.olsun(d.ben.can < 20, "Haydut vuruşa karşılık vermedi."); }, { kip: 0 });
dene("Uzağa kaçınca kampına dönüyor", function (d) { var h = d.npcHal("haydut"), v; d.olsun(h.nobet, "Nöbet noktası kapalı: haydut peşini hiç bırakmaz."); d.olsun(Math.hypot(h.nobetYeri[0] - 4, h.nobetYeri[2] - 9) < 2, "Nöbet yeri kampta değil. 4, 64, 9 yaz."); d.olsun(h.yedek === 8, "Yedek mesafe " + h.yedek + ", 8 olmalı."); v = d.tazeNpc("haydut"); d.isinla(4.5, 7.5); d.bekle(60); d.vur(v); d.bekle(10); d.isinla(0.5, -14); d.bekle(200); d.olsun(Math.hypot(v._.x - 4.5, v._.z - 9.5) < 3, "Haydut kampına dönmedi."); }, { kip: 0 });
dene("Haydutu dünyaya koydun", function (d) { var c = (d.k.canlilar || [])[0]; d.olsun(c, "Kayıt hazır. haydut: yeniden koy düğmesine bas."); d.olsun(c.hal.nobet && c.hal.enCokCan === 30, "Dünyadaki haydut eski kalıptan. Yeniden koy."); });
```

```yanlis
var h = k.npcs.haydut.durumlar["default"];
h.enCokCan = 30; h.hasar = 4; h.hasarGecikme = 20; h.yedek = 8;
yap("cagir:haydut");
```

```yanlis
var h = k.npcs.haydut.durumlar["default"];
h.can = 30; h.hasar = 4; h.hasarGecikme = 20; h.yedek = 8; h.nobet = true; h.nobetYeri = [4, 64, 9];
yap("cagir:haydut");
```

## Ölsün, ödül versin, geri gelsin
bravo: Haydut bir kere yenilip bitmiyor. Yarım dakikada bir gelen, her yenişte sayılan bir av oldu.
bolumler: npcs
ac: npcs/haydut
ortam: {"dunya":"meydan","kip":0,"kontrol":["cagir:haydut","npcVur"],"koy":[4.5,9.5],"defterGoster":true,"konum":[4.5,5.5]}

Ölen NPC gider. Köyde her oyuncunun haydut avlayabilmesi için üç ayar daha var:

- **Yeniden doğma** sekmesi: işaretlenince NPC, **Gecikme** kadar tik sonra geri gelir. Nerede öldüyse orada doğar; **Koordinatlarda yeniden doğma** ile yerini sen seçersin.
- **Genel** sekmesi, **NPC'den düşenler:** ölünce yere düşen eşyalar. Şans 1 ise hep düşer, 0.25 ise dörtte bir.
- **Davranış** sekmesi, **NPC ölüm tetikleyicisi:** ölünce çalışacak işler.

Ölüm tetikleyicisinde **Özne** ölen NPC'dir, **Nesne** onu öldüren. Avı sayan satırı oyuncunun defterine yazmak istiyorsan hedef **Nesne** olmalı.

Bir tuzak: Gecikme yeni kayıtta 0'dır. Süreyi yazmazsan haydut öldüğü anda dirilir.

```kurulum
{"npcs": {"haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1.2, "enCokCan": 14, "hasar": 4, "hasarGecikme": 20, "nobet": true, "nobetYeri": [4, 64, 9], "yedek": 8}}}}}
```

```gorev
Haydut ölünce **1** adet `gold_ingot` düşürsün. Öldürenin defterindeki `haydut_avi` satırı **1** artsın. Haydut **30 saniye** sonra kampında (**4, 64, 9**) yeniden doğsun. Sonra birini avla.
```

```adimlar
1. **Genel**: **+ Eşya ekle**, eşya `gold_ingot`, adet 1, şans 1.
2. **Davranış**: ölüm tetikleyicisine bir **Durum** bloğu. İşlem **Ekle**, anahtar `haydut_avi`, değer `1`, hedef **Nesne**.
3. **Yeniden doğma**: işaretle, Gecikme `600`. 30 saniye çarpı 20 tik.
4. **Koordinatlarda yeniden doğma** işaretli, yeri `4`, `64`, `9`.
5. **Kapat**, yeniden koy, iki kez vur. Defterine bak ve bekle.
```

```cozum
var h = k.npcs.haydut.durumlar["default"];
h.dusen = [{ esya: { id: "gold_ingot", n: 1 }, sans: 1 }];
h.oldu = [{ tur: "state", mod: "ekle", anahtar: "haydut_avi", deger: "1", hedef: "object" }];
h.dogar = true; h.dogGecikme = 600; h.dogKoordinat = true; h.dogYeri = [4, 64, 9];
yap("cagir:haydut"); yap("npc:oldu:haydut");
```

```baska
var h = k.npcs.haydut.durumlar["default"];
h.dusen = [{ esya: { id: "minecraft:gold_ingot", n: 1 }, sans: 1 }];
h.oldu = [{ tur: "state", mod: "ekle", anahtar: "haydut_avi", deger: "1", hedef: "player" }];
h.dogar = true; h.dogGecikme = 600; h.dogKoordinat = true; h.dogYeri = [4, 64, 9];
yap("cagir:haydut"); yap("npc:oldu:haydut");
```

```ipucu
Defterde `haydut_avi` görünmüyorsa bloğun hedefine bak. **Özne** seçiliyse satır ölen haydutun defterine yazılır ve onunla gider.
```

```denetim
dene("Altın düşüyor", function (d) { var v = d.tazeNpc("haydut"); d.vur(v, 99); d.olsun(!d.npc("haydut"), "Haydut öldüğü anda dirildi. Yeniden doğma gecikmesi 0 mı?"); d.olsun(d.ortam.varliklar.some(function (x) { return x._.esya && x._.esya._.id === "gold_ingot"; }), "Yere altın düşmedi. Genel sekmesinde NPC'den düşenler'e gold_ingot ekle, şansı 1 olsun."); }, { kip: 0 });
dene("Av öldürenin defterine sayılıyor", function (d) { d.vur(d.tazeNpc("haydut"), 99); d.vur(d.tazeNpc("haydut"), 99); var n = d.puan("haydut_avi"); d.olsun(!d.puan("haydut_avi", true), "Satır sunucunun defterine yazıldı. Hedef Nesne olmalı."); d.olsun(n, "Öldürenin defterinde haydut_avi yok. Ölüm tetikleyicisindeki Durum bloğunun hedefi Nesne mi?"); d.olsun(n === 2, "İki av sonunda haydut_avi " + n + " oldu. İşlem Ekle, değer 1 olmalı."); }, { kip: 0 });
dene("30 saniye sonra kampında doğuyor", function (d) { var h = d.npcHal("haydut"); d.olsun(h.dogar, "Yeniden doğma işaretli değil."); d.olsun(h.dogGecikme === 600, "Gecikme " + h.dogGecikme + ". 30 saniye 600 tik eder."); d.vur(d.tazeNpc("haydut"), 99); d.bekle(560); d.olsun(!d.npc("haydut"), "Haydut 30 saniye dolmadan geldi."); d.bekle(60); var v = d.npc("haydut"); d.olsun(v, "30 saniye geçti, haydut gelmedi."); d.olsun(h.dogKoordinat && Math.hypot(h.dogYeri[0] - 4, h.dogYeri[2] - 9) < 2, "Haydut öldüğü yerde doğuyor. Koordinatlarda yeniden doğma'yı işaretle ve 4, 64, 9 yaz."); }, { kip: 0 });
dene("Bir haydut avladın", function (d) { d.olsun(d.yapti(/^npc:oldu:haydut$/), "Haydutu yeniden koy ve canı bitene kadar vur."); });
```

```yanlis
var h = k.npcs.haydut.durumlar["default"];
h.dusen = [{ esya: { id: "gold_ingot", n: 1 }, sans: 1 }];
h.oldu = [{ tur: "state", mod: "ekle", anahtar: "haydut_avi", deger: "1", hedef: "subject" }];
h.dogar = true; h.dogGecikme = 600; h.dogKoordinat = true; h.dogYeri = [4, 64, 9];
yap("cagir:haydut"); yap("npc:oldu:haydut");
```

```yanlis
var h = k.npcs.haydut.durumlar["default"];
h.dusen = [{ esya: { id: "gold_ingot", n: 1 }, sans: 1 }];
h.oldu = [{ tur: "state", mod: "ekle", anahtar: "haydut_avi", deger: "1", hedef: "object" }];
h.dogar = true; h.dogGecikme = 30;
yap("cagir:haydut"); yap("npc:oldu:haydut");
```

## Hangi ayar?

Köyden istekler geldi. Her birini çözecek ayara taşı.

```gorev
İstekleri doğru ayara taşı.
```

```tasi
- Bekçi kapının önünde dursun, kovaladıktan sonra yerine dönsün => Nöbet noktası :: Nöbet yeri bir ev gibidir: işi biten NPC oraya döner.
- Muhafız dört kuleyi sırayla dolaşsın => Devriye noktaları :: Nöbet kapalı olmalı, yoksa devriye susar.
- Köpek sahibinin peşinden gelsin => Hedefi takip et :: Takip, nöbetin de devriyenin de önündedir.
- Ejderha ölünce bütün sunucuya haber versin => Ölüm tetikleyicisi :: Ölünce çalışacak her iş oraya konur.
```

## Geri gelen aynı haydut mu?

Haydutun kendi defterinde `kizgin` satırı 3 yazıyor. Bir oyuncu onu öldürüyor, yarım dakika sonra haydut yeniden doğuyor. Hangisi doğru?

```secenek
- [x] Defteri ve adı duruyor, ama UUID'si değişti :: Evet. UUID ile bulduğun NPC doğunca kaybolur. **Aynı UUID ile yeniden doğma** bunun için vardır.
- [ ] Her şeyi sıfırlandı :: Hayır. Mappet yeniden doğan NPC'ye defterini ve adını geri verir.
- [ ] UUID'si aynı kaldı, defteri silindi :: Tam tersi: defter durur, kimlik numarası yenilenir.
```

## Zor hali: kaçan haydut
bravo: Tek bir script, iki durum. Büyük boss dövüşleri de tam olarak böyle kurulur.
bolumler: npcs, scripts
ac: scripts/haydut_yara
ortam: {"dunya":"meydan","kip":0,"kontrol":["cagir:haydut","npcVur"],"koy":[4.5,9.5],"konum":[4.5,5.5]}

Canı yarının altına inen haydut dövüşü bırakıp saklandığı yere kaçsın.

Kaçmak diye bir ayar yok, ama elindekiler yeter. İkinci bir **durum** kur: `kacis`. Nöbet yeri saklandığı yer, **yedek mesafesi** küçük olsun. Nöbet yerinden uzaktaki hedefi bırakır, sonra nöbet yerine koşar. Bu, dışarıdan kaçmak gibi görünür.

Durumu script değiştirir:

```javascript
npc.getHp();                 // şimdiki canı
npc.getMaxHp();              // en çok canı
npc.setNpcState("kacis");    // paneldeki kacis durumuna geçer
```

Script **NPC hasar alma tetikleyicisi**'nden çalışacak. Orada yalnız `c.getSubject()` vardır; vuranı söylemez.

```kurulum
{"scripts": {"haydut_yara": "function main(c)\n{\n    var npc = c.getSubject();\n    // Canı yarıdan çoksa: return\n\n\n}"}, "npcs": {"haydut": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", "hiz": 1.2, "enCokCan": 30, "hasar": 4, "hasarGecikme": 20, "nobet": true, "nobetYeri": [4, 64, 9], "yedek": 8, "hasarAldi": [{"tur": "script", "ad": "haydut_yara", "fonksiyon": ""}]}}}}}
```

```gorev
`haydut_yara` scriptini yaz ve `kacis` durumunu kur. Haydutun saklandığı yer **x -12, y 64, z 4**. Kaçarken hızı **1.8**, yedek mesafesi **3** olsun.
```

```adimlar
1. Scriptte: `if (npc.getHp() > npc.getMaxHp() / 2) return;` sonra `npc.setNpcState("kacis");`
2. **haydut** kaydında **Durum: default**, **Bu durumu kopyala**, ad `kacis`.
3. `kacis` durumunda **Hareket**: hız `1.8`, nöbetin yeri `-12`, `64`, `4`.
4. **Hasar**: Yedek mesafe `3`.
5. **Kapat**, yeniden koy, kaçana kadar vur.
```

```cozum
k.scripts.haydut_yara = "function main(c)\n{\n    var npc = c.getSubject();\n    if (npc.getNpcState() === \"kacis\") return;\n    if (npc.getHp() > npc.getMaxHp() / 2) return;\n\n    npc.setNpcState(\"kacis\");\n}";
var h = JSON.parse(JSON.stringify(k.npcs.haydut.durumlar["default"]));
h.hiz = 1.8; h.nobetYeri = [-12, 64, 4]; h.yedek = 3;
k.npcs.haydut.durumlar.kacis = h;
yap("cagir:haydut");
```

```baska
k.scripts.haydut_yara = "function main(c)\n{\n    var npc = c.getSubject();\n    if (npc.getHp() / npc.getMaxHp() < 0.5)\n    {\n        npc.setNpcState(\"kacis\");\n    }\n}";
k.npcs.haydut.durumlar.kacis = { morph: "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/haydut.png\"}", enCokCan: 30, hiz: 1.8, nobet: true, nobetYeri: [-12, 64, 4], yedek: 3 };
yap("cagir:haydut");
```

```ipucu
Haydut kaçmayıp dövüşmeye devam ediyorsa `kacis` durumunun yedek mesafesine bak: sen o mesafenin içindeysen hedefi bırakmaz.
```

```denetim
dene("kacis durumu doğru kurulmuş", function (d) { var h = d.npcHal("haydut", "kacis"); d.olsun(h.morph, "kacis durumunun görünümü boş: haydut kaçarken görünmez olur."); d.olsun(h.nobet && Math.hypot(h.nobetYeri[0] + 12, h.nobetYeri[2] - 4) < 2, "kacis durumunun nöbet yeri -12, 64, 4 olmalı."); d.olsun(h.yedek === 3, "kacis durumunun yedek mesafesi " + h.yedek + ", 3 olmalı."); }, { kip: 0 });
dene("Canı yarıdan çokken dövüşüyor", function (d) { var v = d.tazeNpc("haydut"); d.isinla(4.5, 7.5); d.vur(v); d.bekle(15); d.vur(v); d.olsun(v.getNpcState() === "default", "Haydutun " + v.getHp() + " canı var, yarıdan çok, ama kaçtı."); }, { kip: 0 });
dene("Yarının altında kaçıyor", function (d) { var v = d.tazeNpc("haydut"); d.isinla(4.5, 7.5); d.vur(v, 16); d.olsun(v.getNpcState() === "kacis", "Canı " + v.getHp() + " kaldı, hâlâ default durumunda."); d.bekle(240); d.olsun(Math.hypot(v._.x + 11.5, v._.z - 4.5) < 4, "Durum değişti ama haydut saklandığı yere varmadı."); }, { kip: 0 });
dene("Kaçarken canı dolmuyor", function (d) { var v = d.tazeNpc("haydut"); d.vur(v, 16); d.olsun(v.getHp() < 15, "Haydut kaçarken canı doldu."); }, { kip: 0 });
```

```yanlis
k.scripts.haydut_yara = "function main(c)\n{\n    c.getSubject().setNpcState(\"kacis\");\n}";
var h = JSON.parse(JSON.stringify(k.npcs.haydut.durumlar["default"]));
h.hiz = 1.8; h.nobetYeri = [-12, 64, 4]; h.yedek = 3;
k.npcs.haydut.durumlar.kacis = h;
```

```yanlis
k.scripts.haydut_yara = "function main(c)\n{\n    var npc = c.getSubject();\n    if (npc.getNpcState() === \"kacis\") return;\n    if (npc.getHp() > npc.getMaxHp() / 2) return;\n\n    npc.setNpcState(\"kacis\");\n}";
```

## Kendi oyununda yap

Dövüşü gerçek oyunda görmeden ayarlamak zordur. Sayıları kendi dünyanda dene.

```liste
- Bir muhafız kur, dört köşe ver, hızını 1 yap ve izle :: Takılıyorsa noktaların arasında kapı ya da çit var mı bak.
- Aynı kayıtta nöbet noktasını aç, NPC'yi yeniden koy, yürümediğini gör :: Sırayı unutma: takip, nöbet, devriye.
- `/gamemode 0` yaz, hayduta vur, yedek mesafesinin dışına kaç :: Yaratıcı modda sana hiç saldırmaz.
- Haydutu öldür, 30 saniye say, defterindeki `haydut_avi` satırına bak :: `/mp state print @p` defterini gösterir.
```

## Son

Muhafız dönüyor, haydut kampında bekliyor. İkisi de panelde birkaç sayı.

Ama henüz kimse kimseyle konuşmuyor. Sıradaki derste demirciye gerçek bir konuşma kuracaksın: sorular, yanıtlar ve oyuncuyu hatırlayan cümleler.
