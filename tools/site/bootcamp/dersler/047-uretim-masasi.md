# Üretim masası: kendi tariflerin
slug: uretim-masasi
seviye: orta
bolum: Görev, fraksiyon, üretim
sure: 12
simge: crafting_table
ozet: Demirci Ayla'nın tezgâhı: sekmeler, ustalıkla açılan tarif, sahte malzemeyi geri çeviren bir ocak.
hedef: Kendi tariflerini kuran, koşulla açılan ve diyalogdan kullanılan bir üretim masası yapacaksın.

Minecraft'ın çalışma masasına yeni tarif eklemek zordur. Mappet'in **üretim masası** ise bir ekrandır: solda tarifler, sağda ne istediği, altta tek düğme. Malzemeyi dizmek yok, düğmeye basmak var.

Bir tarif "şunları al, şunu ver" demektir. Üstüne koşul, ses ve script koyabilirsin; dükkân, büyü masası, takas tezgâhı da böyle yapılır.

## İlk tarif
bravo: Külçeler gitti, kılıç geldi. Kendi masan çalışıyor.
bolumler: crafting
ac: crafting
ortam: {"dunya":"demirci","kip":0,"kontrol":["sohbet"],"konum":[0.5,2.5]}

Çantanda altı demir külçe ve üç çubuk var. Tarif şöyle olsun:

```text
2 demir külçe + 1 çubuk = 1 demir kılıç
```

Masa oyunda kendiliğinden bir yerde durmaz, açılır. En kısa yolu:

```text
/mp crafting open @p demirci
```

Paneldeki **▶ Üretim masasını aç** düğmesi de bu komutu gönderir.

```kurulum
{"items": {"0": {"id": "iron_ingot", "n": 6, "ad": "", "lore": []}, "1": {"id": "stick", "n": 3, "ad": "", "lore": []}}, "crafting": {}}
```

```gorev
`demirci` adında bir masa oluştur. İçine **Demir Kılıç** tarifini koy: 2 demir külçe ve 1 çubuk, sonuç 1 demir kılıç. Masayı aç ve bir kılıç üret.
```

```adimlar
1. **+ Ekle**, ad `demirci`. Masanın başlığını yaz.
2. **+ Üretim tarifi ekle**. Tarifin başlığı: `Demir Kılıç`
3. **Malzemeler**: Demir külçe `2`, Çubuk `1`. **Sonuç**: Demir kılıç `1`.
4. **▶ Üretim masasını aç**. Panel kapanır, masa açılır.
5. Tarifi seç, **Üret**.
```

```cozum
k.crafting = { demirci: {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]}]} };
yap("uretildi:demirci:Demir Kılıç");
```

```ipucu
Üret düğmesi sönükse malzeme eksiktir. Kırmızı yazan satırda kaç tane istediğini ve kaç tane olduğunu görürsün.
```

```denetim
dene("Tarif kılıç veriyor", function (d) { var m = (d.k.crafting || {}).demirci; d.olsun(m, "demirci adında bir üretim masası yok."); d.olsun(m.tarif.length, "Masada tarif yok."); d.olsun(m.tarif[0].baslik.trim(), "Tarifin başlığı boş: listede boş bir satır görünür."); d.bosalt(); d.ver("iron_ingot", 2); d.ver("stick", 1); d.masa("demirci"); d.olsun(d.uret(0), "Malzemeler var, tarif üretmiyor. Malzemeler: 2 demir külçe, 1 çubuk."); d.olsun(d.oyuncudaki("iron_sword") === 1, "Üretimden sonra " + d.oyuncudaki("iron_sword") + " demir kılıç var, 1 olmalı."); });
dene("Tam iki külçe ve bir çubuk harcıyor", function (d) { var m = (d.k.crafting || {}).demirci, a, b; d.olsun(m && m.tarif.length, "Önce tarifi kur."); a = d.oyuncudaki("iron_ingot"); b = d.oyuncudaki("stick"); d.masa("demirci"); d.uret(0); d.olsun(a - d.oyuncudaki("iron_ingot") === 2, "Üretimde " + (a - d.oyuncudaki("iron_ingot")) + " külçe gitti, 2 olmalı."); d.olsun(b - d.oyuncudaki("stick") === 1, "Üretimde " + (b - d.oyuncudaki("stick")) + " çubuk gitti, 1 olmalı."); });
dene("Bir kılıç ürettin", function (d) { d.olsun(d.yapti(/^uretildi:demirci/), "Masayı aç, tarifi seç, Üret düğmesine bas."); });
```

```yanlis
k.crafting = { demirci: {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"","girdi":[{"id":"iron_ingot","n":1},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]}]} };
yap("uretildi:demirci:Demir Kılıç");
```

```yanlis
k.crafting = { demirci: {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[]}]} };
yap("uretildi:demirci:Demir Kılıç");
```

## Silah ve Zırh
bravo: Sekmeleri sen çizmedin. Kategori yazınca kendileri çıktı.
bolumler: crafting
ac: crafting/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["sohbet"],"konum":[0.5,2.5]}

Tarifler çoğalınca liste uzar. Her tarifin bir **Kategori** kutusu vardır; aynı kategoriyi yazan tarifler aynı **sekmede** toplanır. En başa "Tümü" gelir, kategorisi boş olanlar "Diğer" altında kalır.

Kategori düz yazıdır: `Zırh` ile `zırh` iki ayrı sekme olur.

```kurulum
{"items": {"0": {"id": "iron_ingot", "n": 9, "ad": "", "lore": []}, "1": {"id": "stick", "n": 3, "ad": "", "lore": []}}, "crafting": {"demirci": {"baslik": "§6Demirci Tezgâhı", "eylem": "", "tarif": [{"baslik": "Demir Kılıç", "kategori": "", "girdi": [{"id": "iron_ingot", "n": 2}, {"id": "stick", "n": 1}], "cikti": [{"id": "iron_sword", "n": 1}]}]}}}
```

```gorev
Kılıç tarifinin kategorisi **Silah** olsun. **Zırh** kategorisinde ikinci bir tarif ekle: 5 demir külçe, sonuç 1 **demir miğfer**. Masayı açıp sekmelere bak, miğferi üret.
```

```adimlar
1. `Demir Kılıç` tarifi: **Kategori** `Silah`.
2. **+ Üretim tarifi ekle**: `Demir Miğfer`, kategori `Zırh`, 5 demir külçe, sonuç demir miğfer.
3. **▶ Üretim masasını aç**. Panel kapanır, masa açılır.
4. **Zırh** sekmesi, miğfer, **Üret**.
```

```cozum
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]}]};
yap("uretildi:demirci:Demir Miğfer");
```

```ipucu
Yeni tarif eklemeden önce hangi tarifin seçili olduğuna bak: altındaki kutular hep seçili olanındır.
```

```denetim
dene("İki sekme çıkıyor", function (d) { var m = d.masa("demirci"), a = m.tarif.map(function (t) { return t.kategori; }); d.olsun(m.tarif.length >= 2, "Masada tek tarif var."); d.olsun(a.indexOf("Silah") >= 0, "Silah kategorisinde tarif yok. Yazılan kategoriler: " + a.join(", ")); d.olsun(a.indexOf("Zırh") >= 0, "Zırh kategorisinde tarif yok. Yazılan kategoriler: " + a.join(", ")); });
dene("Miğfer beş külçe", function (d) { var t = d.masa("demirci").tarif.filter(function (x) { return x.kategori === "Zırh"; })[0], a = d.oyuncudaki("iron_ingot"); d.olsun(t, "Zırh kategorisinde tarif yok."); d.olsun(d.uret(t.no), "9 külçeyle miğfer üretilemedi."); d.olsun(d.oyuncudaki("iron_helmet") === 1, "Sonuç demir miğfer değil."); d.olsun(a - d.oyuncudaki("iron_ingot") === 5, "Üretimde " + (a - d.oyuncudaki("iron_ingot")) + " külçe gitti, 5 olmalı."); });
dene("Kılıç tarifi hâlâ çalışıyor", function (d) { var t = d.masa("demirci").tarif.filter(function (x) { return x.kategori === "Silah"; })[0]; d.olsun(t && d.uret(t.no) && d.oyuncudaki("iron_sword") === 1, "Silah sekmesindeki tarif kılıç vermiyor. Üstüne yazmış olabilirsin."); });
dene("Miğferi ürettin", function (d) { d.olsun(d.yapti(/^uretildi:demirci/), "Masayı aç ve miğferi üret."); });
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]}]};
yap("uretildi:demirci:Demir Miğfer");
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]}]};
yap("uretildi:demirci:Demir Miğfer");
```

## Ustalık tarifi
bravo: İki kılıç döven çırak, ustanın tarifini gördü. Oyuncu bunu asla menüden öğrenemezdi.
bolumler: crafting
ac: crafting/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["sohbet"],"defterGoster":true,"konum":[0.5,2.5]}

Tarifin altında iki kapı var:

- **Üretim tetikleyicisi:** her üretimde çalışır. Ses, puan, script.
- **Görünür:** koşul tutmuyorsa tarif listede **hiç yoktur**. Boşsa herkes görür.

İkisini bağlayabilirsin: her kılıçta `ustalik` 1 artar, usta tarifi 2 ustalıkta görünür.

**Tuzak:** masa, koşullara yalnız **açılırken** bakar. Açıkken ikinci kılıcı dövsen de usta tarifi, masayı kapatıp yeniden açana kadar çıkmaz.

```kurulum
{"items": {"0": {"id": "iron_ingot", "n": 6, "ad": "", "lore": []}, "1": {"id": "stick", "n": 3, "ad": "", "lore": []}, "2": {"id": "diamond", "n": 2, "ad": "", "lore": []}}, "crafting": {"demirci": {"baslik": "§6Demirci Tezgâhı", "eylem": "", "tarif": [{"baslik": "Demir Kılıç", "kategori": "Silah", "girdi": [{"id": "iron_ingot", "n": 2}, {"id": "stick", "n": 1}], "cikti": [{"id": "iron_sword", "n": 1}]}, {"baslik": "Demir Miğfer", "kategori": "Zırh", "girdi": [{"id": "iron_ingot", "n": 5}], "cikti": [{"id": "iron_helmet", "n": 1}]}, {"baslik": "Usta Kılıcı", "kategori": "Silah", "girdi": [{"id": "iron_sword", "n": 1}, {"id": "diamond", "n": 2}], "cikti": [{"id": "diamond_sword", "n": 1}]}]}}}
```

```gorev
Demir kılıç her üretildiğinde bir **ses** çalsın ve oyuncunun `ustalik` durumu **1** artsın. **Usta Kılıcı** tarifi yalnız `ustalik` **2 ya da üstü** olan oyuncuya görünsün.
```

```adimlar
1. `Demir Kılıç`, **Üretim tetikleyicisi**, **+ Ekle**, **Ses olayı**: `block.anvil.land`, hedef **Özne**.
2. **+ Ekle**, **Durum**: işlem **Ekle**, anahtar `ustalik`, değer `1`, hedef **Özne**.
3. `Usta Kılıcı`, **Görünür** koşulu, **Durum** bloğu: `ustalik`, `>=`, `2`, hedef **Özne**.
4. Masayı aç, iki kılıç döv, kapat, yeniden aç.
```

```cozum
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}],"tetik":[{"tur":"sound","siklik":1,"ses":"block.anvil.land","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"ustalik","deger":"1","hedef":"subject"}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Usta Kılıcı","kategori":"Silah","girdi":[{"id":"iron_sword","n":1},{"id":"diamond","n":2}],"cikti":[{"id":"diamond_sword","n":1}],"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"ustalik","kiyas":">=","deger":2,"metin":"","hedef":"subject"}]}}]};
yap("uretildi:demirci:Demir Kılıç");
```

```ipucu
Durum bloğunun hedefi **Genel** gelir. Öyle bırakırsan bütün sunucunun ustalığı tek sayı olur: biri döver, herkes usta olur.
```

```denetim
dene("Her kılıç bir ustalık", function (d) { var t = d.masa("demirci").tarif.filter(function (x) { return x.baslik === "Demir Kılıç"; })[0]; d.olsun(t, "Demir Kılıç tarifi görünmüyor. Koşul onda değil, Usta Kılıcı'nda olmalı."); d.uret(t.no); d.olsun(!d.puan("ustalik", true), "ustalik sunucunun defterine yazıldı. Durum bloğunun hedefini Özne yap."); d.olsun(d.puan("ustalik") === 1, "Bir kılıçtan sonra ustalik " + d.puan("ustalik") + ", 1 olmalı."); d.uret(t.no); d.olsun(d.puan("ustalik") === 2, "İki kılıçtan sonra ustalik " + d.puan("ustalik") + ", 2 olmalı. İşlem Ayarla değil Ekle."); });
dene("Ses çalıyor", function (d) { var t = d.k.crafting.demirci.tarif.filter(function (x) { return x.baslik === "Demir Kılıç"; })[0]; d.olsun(t.tetik.some(function (x) { return x.tur === "sound" && x.ses; }), "Demir Kılıç tarifinin üretim tetikleyicisinde sesi seçilmiş bir Ses olayı yok."); });
dene("Çırak usta tarifini görmüyor", function (d) { d.oyuncu.getStates().setNumber("ustalik", 1); d.olsun(!d.masa("demirci").tarif.some(function (x) { return x.baslik === "Usta Kılıcı"; }), "Ustalığı 1 olan oyuncu Usta Kılıcı tarifini görüyor."); });
dene("Usta görüyor", function (d) { d.oyuncu.getStates().setNumber("ustalik", 2); d.olsun(d.masa("demirci").tarif.some(function (x) { return x.baslik === "Usta Kılıcı"; }), "Ustalığı 2 olan oyuncu tarifi görmüyor. Koşul >= 2 ve hedefi Özne olmalı."); });
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}],"tetik":[{"tur":"sound","siklik":1,"ses":"block.anvil.land","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"ustalik","deger":"1","hedef":"subject"}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Usta Kılıcı","kategori":"Silah","girdi":[{"id":"iron_sword","n":1},{"id":"diamond","n":2}],"cikti":[{"id":"diamond_sword","n":1}],"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"ustalik","kiyas":">=","deger":2,"metin":"","hedef":"global"}]}}]};
yap("uretildi:demirci:Demir Kılıç");
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}],"tetik":[{"tur":"sound","siklik":1,"ses":"block.anvil.land","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ayarla","anahtar":"ustalik","deger":"1","hedef":"subject"}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Usta Kılıcı","kategori":"Silah","girdi":[{"id":"iron_sword","n":1},{"id":"diamond","n":2}],"cikti":[{"id":"diamond_sword","n":1}],"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"ustalik","kiyas":">=","deger":2,"metin":"","hedef":"subject"}]}}]};
yap("uretildi:demirci:Demir Kılıç");
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}],"tetik":[{"tur":"sound","siklik":1,"ses":"block.anvil.land","hedef":"subject"},{"tur":"state","siklik":1,"mod":"ekle","anahtar":"ustalik","deger":"1","hedef":"subject"}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Usta Kılıcı","kategori":"Silah","girdi":[{"id":"iron_sword","n":1},{"id":"diamond","n":2}],"cikti":[{"id":"diamond_sword","n":1}]}]};
yap("uretildi:demirci:Demir Kılıç");
```

## Sahte malzeme
bravo: Sıradan demir geri çevrildi. Yıldız Demiri artık gerçekten değerli.
bolumler: crafting
ac: crafting/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["sohbet"],"konum":[0.5,2.5]}

Bir hazineden **Yıldız Demiri** çıkıyor: örste adı değiştirilmiş, açık mavi yazılı bir demir külçe. Tarif onu istiyor, ama oyuncular sıradan külçeyle de yapıyor.

Sebep **NBT'yi yoksay** kutusu. Eşyanın adı, açıklaması, büyüsü **NBT** denen etikette durur. Kutu işaretliyken masa yalnız türe bakar: "demir külçe mi? Tamam." Yeni tariflerde bu kutu **işaretli gelir**.

Kutuyu kaldırınca eşya **tıpatıp** aynı olmalıdır: adındaki renk kodu bile.

```kurulum
{"items": {"0": {"id": "iron_ingot", "n": 3, "ad": "", "lore": []}, "1": {"id": "iron_ingot", "n": 1, "ad": "§bYıldız Demiri", "lore": []}, "2": {"id": "stick", "n": 3, "ad": "", "lore": []}}, "crafting": {"demirci": {"baslik": "§6Demirci Tezgâhı", "eylem": "", "tarif": [{"baslik": "Demir Kılıç", "kategori": "Silah", "girdi": [{"id": "iron_ingot", "n": 2}, {"id": "stick", "n": 1}], "cikti": [{"id": "iron_sword", "n": 1}]}, {"baslik": "Demir Miğfer", "kategori": "Zırh", "girdi": [{"id": "iron_ingot", "n": 5}], "cikti": [{"id": "iron_helmet", "n": 1}]}, {"baslik": "Yıldız Kılıcı", "kategori": "Silah", "girdi": [{"id": "iron_ingot", "n": 1, "ad": "§bYıldız Demiri"}, {"id": "stick", "n": 1}], "cikti": [{"id": "diamond_sword", "n": 1, "ad": "§bYıldız Kılıcı"}]}]}}}
```

```gorev
**Yıldız Kılıcı** tarifi yalnız Yıldız Demiri ile yapılabilsin. **Demir Kılıç** ise her demir külçeyi kabul etmeye devam etsin.
```

```adimlar
1. `Yıldız Kılıcı` tarifini seç.
2. **NBT'yi yoksay** kutusunun işaretini kaldır.
3. Masayı aç, Yıldız Kılıcı'nı üret.
```

```cozum
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Yıldız Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":1,"ad":"§bYıldız Demiri"},{"id":"stick","n":1}],"cikti":[{"id":"diamond_sword","n":1,"ad":"§bYıldız Kılıcı"}],"yoksay":false}]};
yap("uretildi:demirci:Yıldız Kılıcı");
```

```ipucu
Kutu her tarif için ayrıdır. Demir Kılıç'ınkini kaldırırsan Yıldız Demiri ile sıradan kılıç yapılamaz; bu bazen istediğin şeydir, burada değil.
```

```denetim
dene("Sıradan demir kabul edilmiyor", function (d) { var t; d.bosalt(); d.ver("iron_ingot", 5); d.ver("stick", 1); t = d.masa("demirci").tarif.filter(function (x) { return x.baslik === "Yıldız Kılıcı"; })[0]; d.olsun(t, "Yıldız Kılıcı tarifi yok."); d.olsun(!d.uret(t.no), "Sıradan demir külçeyle Yıldız Kılıcı üretildi."); });
dene("Yıldız Demiri kabul ediliyor", function (d) { var t; d.bosalt(); d.verAdli("iron_ingot", "§bYıldız Demiri", 1); d.ver("stick", 1); t = d.masa("demirci").tarif.filter(function (x) { return x.baslik === "Yıldız Kılıcı"; })[0]; d.olsun(t && d.uret(t.no), "Yıldız Demiri ile üretilemedi. Tarifteki malzemenin adı bozulmuş olabilir; listeden \"(özel)\" yazanı seç."); });
dene("Demir Kılıç eskisi gibi", function (d) { var t; d.bosalt(); d.verAdli("iron_ingot", "§eParlak Demir", 2); d.ver("stick", 1); t = d.masa("demirci").tarif.filter(function (x) { return x.baslik === "Demir Kılıç"; })[0]; d.olsun(t && d.uret(t.no), "Demir Kılıç artık adlı külçeyi kabul etmiyor. Onun kutusu işaretli kalmalıydı."); });
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}],"yoksay":false},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Yıldız Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":1,"ad":"§bYıldız Demiri"},{"id":"stick","n":1}],"cikti":[{"id":"diamond_sword","n":1,"ad":"§bYıldız Kılıcı"}],"yoksay":false}]};
yap("uretildi:demirci:Yıldız Kılıcı");
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Yıldız Kılıcı","kategori":"Silah","girdi":[{"id":"iron_ingot","n":1},{"id":"stick","n":1}],"cikti":[{"id":"diamond_sword","n":1,"ad":"§bYıldız Kılıcı"}],"yoksay":false}]};
yap("uretildi:demirci:Yıldız Kılıcı");
```

## Tezgâh Ayla'da
bravo: Konuş, sor, üret. Masa artık köyün bir parçası.
bolumler: dialogues, crafting
ac: dialogues/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["npc","sohbet"],"konum":[0.5,2.5]}

Oyuncu komut yazamaz. Masa bir diyaloğun içinden açılsın: Diyalog düzenleyicisinde **Üretim masası** düğümü var. Görev düğümü gibi, **yanıtın** altına bağlanır.

Masadaki **Geri**, bu düğümün altına bağladığın düğümü açar. Altı boşsa konuşma kapanır.

Bir de tuzak var: masa Ayla'dan açılınca tariflerin tetikleyicisinde **Özne** oyuncu değil, Ayla'dır. Ustalık puanını oyuncuya yazacaksan Durum bloğunun hedefini **Oyuncu** yap.

```kurulum
{"items": {"0": {"id": "iron_ingot", "n": 7, "ad": "", "lore": []}, "1": {"id": "stick", "n": 3, "ad": "", "lore": []}}, "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/demirci.png\"}", "yenilmez": true, "bak": true, "baslatma": [{"tur": "script", "satirici": true, "kod": "c.getSubject().setName(\"§6Demirci Ayla\");"}], "etkilesim": [{"tur": "dialogue", "ad": "demirci"}]}}}}, "canlilar": [{"npc": "ayla", "x": 0.5, "z": 5.5}], "dialogues": {"demirci": {"ana": 1, "dugum": [{"no": 1, "tur": "tepki", "x": 190, "y": 10, "metin": "Hoş geldin ${player_name}. Ocak sıcak."}, {"no": 2, "tur": "yanit", "x": 20, "y": 110, "metin": "Tezgâhı kullanabilir miyim?"}, {"no": 3, "tur": "yanit", "x": 360, "y": 110, "metin": "Sonra gelirim."}], "bag": [[1, 2], [1, 3]]}}, "crafting": {"demirci": {"baslik": "§6Demirci Tezgâhı", "eylem": "", "tarif": [{"baslik": "Demir Kılıç", "kategori": "Silah", "girdi": [{"id": "iron_ingot", "n": 2}, {"id": "stick", "n": 1}], "cikti": [{"id": "iron_sword", "n": 1}]}, {"baslik": "Demir Miğfer", "kategori": "Zırh", "girdi": [{"id": "iron_ingot", "n": 5}], "cikti": [{"id": "iron_helmet", "n": 1}]}]}}}
```

```gorev
"Tezgâhı kullanabilir miyim?" yanıtından sonra `demirci` masası açılsın. Ayla ile konuş ve bir şey üret.
```

```adimlar
1. "Tezgâhı kullanabilir miyim?" kutusunu seç, **Düğüm ekle...**, **Üretim masası**: `demirci`.
2. Yanıtın altındaki yuvarlağa bas, sonra yeni kutuya bas.
3. **Kapat**, Ayla'ya sağ tıkla, soruyu seç, üret.
```

```cozum
k.dialogues.demirci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"demirci"}],"bag":[[1,2],[1,3],[2,4]]};
yap("uretildi:demirci:Demir Kılıç");
```

```ipucu
Diyalog ile masa ayrı kayıtlardır, adlarının aynı olması rastlantı. Düğümdeki kutu üretim masalarını listeler.
```

```denetim
dene("Soruyu sorunca masa açılıyor", function (d) { d.konus("ayla"); var g = d.konusma(); d.olsun(g && !g.masa, "Masa, soru sorulmadan açılıyor. Düğümü tepkiye değil yanıta bağla."); g = d.yanitla("Tezgâhı"); d.olsun(g && g.masa, d.k.dialogues.demirci.dugum.some(function (x) { return x.tur === "masa"; }) ? "Üretim masası düğümü var, yanıta bağlı değil ya da içinde masa seçilmemiş." : "Yanıttan sonra masa açılmadı. Üretim masası düğümü ekle."); });
dene("Ayla'nın tezgâhında üretiliyor", function (d) { d.konus("ayla"); d.yanitla("Tezgâhı"); d.olsun(d.uret("Demir Kılıç"), "Diyalogdan açılan masada kılıç üretilemedi."); d.olsun(d.oyuncudaki("iron_sword") === 1, "Kılıç gelmedi."); });
dene("Ayla'da bir şey ürettin", function (d) { d.olsun(d.yapti(/^uretildi:demirci/), "Ayla ile konuş, soruyu seç, bir şey üret."); });
```

```yanlis
k.dialogues.demirci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"demirci"}],"bag":[[1,2],[1,3]]};
yap("uretildi:demirci:Demir Kılıç");
```

```yanlis
k.dialogues.demirci = {"ana":1,"dugum":[{"no":1,"tur":"tepki","x":190,"y":10,"metin":"Hoş geldin ${player_name}. Ocak sıcak."},{"no":2,"tur":"yanit","x":20,"y":110,"metin":"Tezgâhı kullanabilir miyim?"},{"no":3,"tur":"yanit","x":360,"y":110,"metin":"Sonra gelirim."},{"no":4,"tur":"masa","x":20,"y":220,"masa":"demirci"}],"bag":[[1,2],[1,3],[1,4]]};
yap("uretildi:demirci:Demir Kılıç");
```

## Hangi yol, hangi iş?

Masayı üç yerden açabilirsin.

```gorev
Her isteği en uygun yola koy.
```

```tasi
- Demirciyle konuşunca açılsın => Diyalog düğümü :: Konuşmanın içinde açılır, oyuncu komut yazmaz.
- Büyülü örs bloğuna sağ tıklayınca açılsın => Komut tetikleyicisi :: Tetikleyici bloğuna komut koyarsın: mp crafting open @p demirci
- Panelde tarifi yeni yazdın, hemen deneyeceksin => Panelin ▶ düğmesi :: Komutu senin yerine gönderir.
- Haftada bir gelen tüccar NPC'si satış yapsın => Diyalog düğümü :: Dükkân da bir üretim masasıdır: malzeme zümrüt, sonuç mal.
```

## Zor hali: koruyucunun kalkanı
bravo: Görev, koşul ve üretim aynı işin içinde. Üç panel, tek ödül.
bolumler: crafting, quests
ac: crafting/demirci
ortam: {"dunya":"demirci","kip":0,"kontrol":["sohbet","gunluk"],"defterGoster":true,"konum":[0.5,2.5]}

`Koruyucu Kalkanı` tarifini yalnız `koruyucu` görevini **bitirmiş** oyuncu görsün. Görevi yeni almış, hâlâ zombi kovalayan oyuncu görmesin.

Koşulu nasıl kuracağın sana kalmış. Görev dersindeki `quests.` satırlarını ve koşul dersindeki **Görev** bloğunu hatırla.

Denemek için sohbete sırayla şunları yaz:

```text
/mp quest accept @p koruyucu
/mp quest complete @p koruyucu
```

```kurulum
{"items": {"0": {"id": "shield", "n": 1, "ad": "", "lore": []}, "1": {"id": "gold_ingot", "n": 2, "ad": "", "lore": []}, "2": {"id": "iron_ingot", "n": 7, "ad": "", "lore": []}, "3": {"id": "stick", "n": 1, "ad": "", "lore": []}}, "quests": {"koruyucu": {"baslik": "§6Köyün Koruyucusu", "oyku": "Üç zombiyi durdur.", "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [], "aninda": true}}, "crafting": {"demirci": {"baslik": "§6Demirci Tezgâhı", "eylem": "", "tarif": [{"baslik": "Demir Kılıç", "kategori": "Silah", "girdi": [{"id": "iron_ingot", "n": 2}, {"id": "stick", "n": 1}], "cikti": [{"id": "iron_sword", "n": 1}]}, {"baslik": "Demir Miğfer", "kategori": "Zırh", "girdi": [{"id": "iron_ingot", "n": 5}], "cikti": [{"id": "iron_helmet", "n": 1}]}, {"baslik": "Koruyucu Kalkanı", "kategori": "Zırh", "girdi": [{"id": "shield", "n": 1}, {"id": "gold_ingot", "n": 2}], "cikti": [{"id": "shield", "n": 1, "ad": "§6Koruyucu Kalkanı"}], "yoksay": false}]}}}
```

```gorev
**Koruyucu Kalkanı** tarifi `koruyucu` görevini bitirene görünsün, almamış ya da sürdürene görünmesin. Görevi bitirip kalkanı üret.
```

```adimlar
1. `Koruyucu Kalkanı`, **Görünür** koşulu, **Görev** bloğu: `koruyucu`, **Tamamlandı**, hedef **Özne**.
2. Masayı aç: tarif yok.
3. İki komutu yaz, masayı yeniden aç, kalkanı üret.
```

```cozum
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Koruyucu Kalkanı","kategori":"Zırh","girdi":[{"id":"shield","n":1},{"id":"gold_ingot","n":2}],"cikti":[{"id":"shield","n":1,"ad":"§6Koruyucu Kalkanı"}],"yoksay":false,"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"quest","degil":false,"veya":false,"id":"koruyucu","durum":"completed","hedef":"subject"}]}}]};
yap("uretildi:demirci:Koruyucu Kalkanı");
```

```baska
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Koruyucu Kalkanı","kategori":"Zırh","girdi":[{"id":"shield","n":1},{"id":"gold_ingot","n":2}],"cikti":[{"id":"shield","n":1,"ad":"§6Koruyucu Kalkanı"}],"yoksay":false,"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"state","degil":false,"veya":false,"id":"quests.koruyucu","kiyas":">=","deger":1,"metin":"","hedef":"subject"}]}}]};
yap("uretildi:demirci:Koruyucu Kalkanı");
```

```ipucu
**Mevcut**, görev şu an elinde demektir. Teslim edince elinden çıkar ve koşul bozulur.
```

```denetim
dene("Görevi almamış görmüyor", function (d) { d.olsun(!d.masa("demirci").tarif.some(function (x) { return x.baslik === "Koruyucu Kalkanı"; }), "Görevi hiç almamış oyuncu tarifi görüyor."); });
dene("Sürdüren görmüyor", function (d) { d.gorevAl("koruyucu"); d.olsun(!d.masa("demirci").tarif.some(function (x) { return x.baslik === "Koruyucu Kalkanı"; }), "Görevi süren oyuncu tarifi görüyor. Koşul Tamamlandı olmalı."); });
dene("Bitiren görüyor ve üretiyor", function (d) { d.gorevAl("koruyucu"); d.sistem.gorevVer(d.oyuncu, "koruyucu"); d.olsun(d.masa("demirci").tarif.some(function (x) { return x.baslik === "Koruyucu Kalkanı"; }), "Görevi bitiren oyuncu tarifi görmüyor. Görev kimliğine ve hedefin Özne olduğuna bak."); d.olsun(d.uret("Koruyucu Kalkanı"), "Tarif görünüyor ama üretmiyor."); });
dene("Kalkanı ürettin", function (d) { d.olsun(d.yapti(/^uretildi:demirci:.*Koruyucu/), "Görevi komutla bitir, masayı yeniden aç ve kalkanı üret."); });
dene("Başkasının görevi sana yetmiyor", function (d) { var a = d.baskasi("Ece", 3, 64, 3); d.sistem.gorevAl(a, "koruyucu"); d.sistem.gorevVer(a, "koruyucu"); d.olsun(!d.masa("demirci").tarif.some(function (x) { return x.baslik === "Koruyucu Kalkanı"; }), "Görevi Ece bitirdi, tarif sana göründü. Koşulun hedefi Özne olmalı."); });
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Koruyucu Kalkanı","kategori":"Zırh","girdi":[{"id":"shield","n":1},{"id":"gold_ingot","n":2}],"cikti":[{"id":"shield","n":1,"ad":"§6Koruyucu Kalkanı"}],"yoksay":false,"gorunur":{"kip":"kosul","ifade":"","bloklar":[{"tur":"quest","degil":false,"veya":false,"id":"koruyucu","durum":"present","hedef":"subject"}]}}]};
yap("uretildi:demirci:Koruyucu Kalkanı");
```

```yanlis
k.crafting.demirci = {"baslik":"§6Demirci Tezgâhı","eylem":"","tarif":[{"baslik":"Demir Kılıç","kategori":"Silah","girdi":[{"id":"iron_ingot","n":2},{"id":"stick","n":1}],"cikti":[{"id":"iron_sword","n":1}]},{"baslik":"Demir Miğfer","kategori":"Zırh","girdi":[{"id":"iron_ingot","n":5}],"cikti":[{"id":"iron_helmet","n":1}]},{"baslik":"Koruyucu Kalkanı","kategori":"Zırh","girdi":[{"id":"shield","n":1},{"id":"gold_ingot","n":2}],"cikti":[{"id":"shield","n":1,"ad":"§6Koruyucu Kalkanı"}],"yoksay":false}]};
yap("uretildi:demirci:Koruyucu Kalkanı");
```

## Kendi oyununda yap

```liste
- **Üretim masaları** bölümünde `demirci` masasını kur, iki tarif yaz :: Malzeme kutusuna tıklayınca çantan açılır; eşyayı oradan seç, sayısını yaz.
- `/mp crafting open @s demirci` ile aç :: Tarif listesi boşsa Görünür koşullarına bak.
- Bir külçeye örste ad ver, onu isteyen bir tarif yaz :: NBT'yi yoksay kutusunu kaldırmayı unutma.
- Tarife bir **kısayol tuşu** ver :: Masa açıkken o tuş tarifi üretir. Seri üretimde rahat.
- Demirci diyaloğuna **Üretim masası** düğümü koy :: Oyuncuların komut yetkisi yoktur, onlar masaya hep diyalog ya da tetikleyiciyle gelir.
```

## Son

Görev, taraf ve tezgâh: köyün düzeni kuruldu. Oyuncu iş alıyor, itibar kazanıyor, topladığını işe yarar bir şeye çeviriyor.

Sırada görünüş var. **Morph** ile bir iksir içip kurda dönüşecek, sonra kazasız belasız insan olacaksın.
