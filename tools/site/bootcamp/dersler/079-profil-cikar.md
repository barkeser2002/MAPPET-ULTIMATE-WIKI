# Ölç: /mp profile ile yavaş scripti bul
slug: profil-cikar
seviye: zor
bolum: Performans
sure: 13
simge: hopper
ozet: Tahminle hızlandırma. Mappet hangi işin ne kadar sürdüğünü sayıyor: ölç, en üsttekini düzelt, yeniden ölç.
hedef: Dolu sunucuda bir dakikalık profil çıkaracak, tabloyu okuyacak, en pahalı işi düzeltip yeniden ölçeceksin.

Elektrik faturan yüksek geldi. Hangi alet yakıyor? Bakarak anlayamazsın: gürültülü olan süpürge değil, sessizce yirmi dört saat çalışan eski buzdolabı olabilir.

Sunucu da öyle. "Uzun olan script yavaştır" tahmini çoğu zaman yanlıştır. Mappet'in sayacı var: **`/mp profile`**.

## Kronometreyi aç
bravo: Tablo önünde. En üstte bir bölge var, script bile değil.
bolumler: blocks, scripts, settings
ortam: {"kontrol": ["kalabalik:11", "ilerlet", "sohbet"], "varliklar": [["sheep", -2.6, 10.7], ["pig", -4.5, 2.8], ["pig", 0.6, 5.5], ["cow", -3.6, 8.4], ["chicken", 3.6, 11.9], ["chicken", -3.7, 13.1], ["chicken", 3.9, 4.3], ["chicken", -2.7, 12.4], ["chicken", -5.4, 9.3], ["pig", 0.1, 4.1], ["pig", -2.9, 13.3], ["chicken", -6.4, 5.5], ["chicken", 4.5, 8.1], ["pig", -1.0, 5.5], ["pig", -4.4, 5.7], ["cow", -5.4, 7.6], ["chicken", 0.2, 9.8], ["chicken", -4.6, 10.1], ["cow", -1.1, 4.4], ["pig", -2.9, 6.3], ["chicken", 1.7, 4.4], ["chicken", -5.2, 2.7], ["sheep", -2.9, 9.0], ["sheep", -4.9, 13.2], ["chicken", -0.5, 2.5], ["cow", 5.1, 13.5], ["chicken", -6.3, 5.5], ["sheep", 3.6, 6.9], ["cow", -2.7, 4.3], ["pig", -2.7, 5.0], ["sheep", -2.2, 2.1], ["cow", -0.6, 6.4], ["chicken", 6.5, 8.9], ["pig", 6.3, 7.1], ["sheep", -5.0, 2.7], ["sheep", 1.2, 13.6], ["cow", 0.6, 9.0], ["chicken", 6.5, 3.5], ["chicken", 3.6, 6.9], ["sheep", -0.3, 4.9], ["pig", -0.1, 4.6], ["pig", -3.3, 12.7], ["sheep", -0.0, 2.4], ["chicken", -3.2, 8.3], ["sheep", -1.1, 5.1], ["chicken", -5.8, 13.1], ["cow", 6.4, 6.8], ["cow", -0.1, 3.1]], "sunucuDefter": {"pazar_acik": 1}, "konum": [0.5, -3.5]}

Ölçüm üç komuttur:

```text
/mp profile start 60     60 saniye say, sonra kendin dur
/mp profile top 5        en pahalı 5 işi göster
/mp profile stop         süre yazmadıysan elle durdur
```

`start` eski sonuçları siler. `reset` de siler ama ölçüm sürüyorsa sürmeye devam eder. Sonuçlar bir sonraki ölçüme kadar durur.

Tuzak: **boş sunucuda ölçme.** Bölge her oyuncuya ayrı ayrı bakar, sohbet scripti yalnız konuşan varsa çalışır. Yalnızken ölçersen her şey hızlı görünür ve sorun akşam sekizde, herkes girince geri gelir.

Buradaki süreler temsilidir: kopya, yapılan işi sayıp süreye çevirir. Kendi sunucunda sayılar başka çıkar, okuma yolu aynıdır.

```kurulum
{"scripts": {"karsila": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p.isPlayer()) return;\n\n    p.sendActionBar(\"§ePazara hoş geldin\");\n}\n", "tezgah": "var X = -10,\n    Z = -2,\n    BOY = 20,\n    YUKSEK = 6;\n\nfunction main(c)\n{\n    var d = c.getWorld(),\n        n = 0,\n        x,\n        y,\n        z;\n\n    for (x = X; x < X + BOY; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 60 + YUKSEK; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wool\") n++;\n            }\n        }\n    }\n\n    c.getServer().getStates().setNumber(\"tezgah\", n);\n}\n", "sohbet": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"mesaj\", 1);\n}\n"}, "settings": {"server_tick": [{"tur": "script", "siklik": 300, "ad": "tezgah", "fonksiyon": "", "satirici": false, "kod": ""}], "player_chat": [{"tur": "script", "siklik": 1, "ad": "sohbet", "fonksiyon": "", "satirici": false, "kod": ""}]}, "blocks": [{"id": "region", "ad": "Pazar", "x": 0, "y": 64, "z": 8, "gecilir": true, "varlik": true, "etkin": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "pazar_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "bakim", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "savas", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}]}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "karsila", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 8, "by": 4, "bz": 7}]}], "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true}}}}, "canlilar": [{"npc": "ayla", "x": 4.5, "z": 2.5}], "kalabalikYeri": [0.5, 7.5]}
```

```gorev
Oyuncular varken 60 saniyelik ölçüm yap ve ilk 5 satırı yazdır.
```

```adimlar
1. **11 oyuncu girsin** düğmesine bas.
2. Sohbete `/mp profile start 60` yaz.
3. **1 dakika ilerlet** düğmesine bas, ölçüm dolsun.
4. Sohbete `/mp profile top 5` yaz ve satırları oku.
```

```cozum
yap("kalabalik:11");
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5");
yap("profil:top:12:60");
```

```ipucu
"Kayıt yok" yazıyorsa ölçüm hiç başlamamıştır ya da süre daha ilerlememiştir.
```

```denetim
dene("Ölçümü başlattın", function (d) { d.olsun(d.yapti(/^komut:\/?mp profile start(\s+\d+)?\s*$/), "Önce ölçümü başlat: sohbete /mp profile start 60"); });
dene("Sunucu doluydu", function (d) { d.olsun(d.yapti(/^profil:top:([89]|\d\d):/), d.yapti(/^profil:top:/) ? "Tabloyu yazdırdın ama o sırada sunucuda 8'den az oyuncu vardı. Önce oyuncular girsin, sonra start yaz." : "Tabloyu daha yazdırmadın: /mp profile top 5"); });
dene("En az 30 saniye ölçtün", function (d) { d.olsun(d.yapti(/^profil:top:([89]|\d\d):([3-9]\d|\d{3,})/), "Dolu sunucuda en az 30 saniyelik bir ölçüm görünmüyor. start yazdıktan sonra 1 dakika ilerlet, sonra top yaz."); });
```

```baska
yap("kalabalik:11");
yap("komut:mp profile start");
yap("komut:/mp profile stop");
yap("komut:/mp profile top");
yap("profil:top:12:120");
```

```yanlis
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5");
yap("profil:top:1:60");
```

```yanlis
yap("kalabalik:11");
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5");
yap("profil:top:12:0");
```

```yanlis
yap("kalabalik:11");
yap("komut:/mp profile top 5");
yap("profil:top:12:0");
```

## Bir satırı oku
bravo: Altı sayı, altı ayrı soru. En çok işe yarayanı toplam.

Sohbette böyle satırlar gördün:

```text
1. tick region 0 64 8 (dim 0): 1200 çağrı, toplam 671.77 ms, ortalama 0.56 ms, en uzun 12.36 ms
4. script tezgah:main: 4 çağrı, toplam 393.88 ms, ortalama 98.47 ms, en uzun 102.27 ms
```

Baştaki sözcük işin **türü**: `script` (yanında fonksiyonu yazar), `event`, `function`, `expression`, `trigger` ve `tick`. Bölgeler, yayıcılar ve NPC'ler `tick` satırıdır. `tezgah:(load)` satırı scriptin yüklenmesidir.

Tuzak: süreler **iç içe** sayılır. Scripti çalıştıran tetikleyicinin süresinde scriptin süresi de vardır. Satırları toplayıp "sunucu şu kadar meşgul" deme, aynı işi iki kere sayarsın.

```gorev
Birinci satırın parçalarını anlamlarıyla eşleştir.
```

```tasi
- tick => İşin türü :: Bölge her tick bakılan bir bloktur; script değildir.
- region 0 64 8 => Hangi iş :: Bölge bloğunun koordinatı. Panelde Bölgeler bölümünde aynı sayıları görürsün.
- 1200 çağrı => Kaç kez çalıştı :: 60 saniye çarpı 20 tick: her tick çalışmış.
- toplam 671.77 ms => Sunucudan aldığı bütün süre :: Liste buna göre sıralanır.
- ortalama 0.56 ms => Bir seferi genelde ne sürüyor :: Toplam bölü çağrı sayısı.
- en uzun 12.36 ms => En kötü seferi :: 50 ms geçerse o tick gecikir, oyuncu takılma görür.
```

## Küçük ama birinci

Bir tabloda şu iki satır var, ölçüm 60 saniye:

```text
1. trigger state_changed: 96000 çağrı, toplam 9600.00 ms, ortalama 0.10 ms, en uzun 1.90 ms
2. script yedekle:main: 1 çağrı, toplam 210.00 ms, ortalama 210.00 ms, en uzun 210.00 ms
```

Ortalaması **0,1 ms** olan iş neden birinci?

```secenek
- [x] Saniyede binlerce kez çağrıldığı için. :: 96000 çağrı 60 saniyede, saniyede 1600 eder. Küçük iş çok kez yapılınca büyür. İkinci satır da kötüdür ama başka türlü: tek seferde 210 ms, yani anlık bir takılma.
- [ ] Mappet ortalaması küçük olanları üste koyduğu için. :: Sıralama toplam süreye göredir.
- [ ] Tetikleyiciler scriptlerden önce listelendiği için. :: Türün sırası yoktur. Bir script de birinci olabilir.
- [ ] Ölçüm yanlış; 0,1 ms sorun olamaz. :: Tek başına olamaz. Çağrı sayısıyla çarp: 96000 x 0,1 = 9600 ms.
```

## Görev: önce hangisi?
bravo: Sırayı tahminin değil, tablo belirledi.

İki çeşit yavaşlık vardır:

- **Sık ve ucuz**: toplamı büyük. Sunucu her tick biraz yorulur, TPS düşer.
- **Nadir ve pahalı**: en uzunu büyük. Arada bir herkes yarım an donar.

İkisi de yoksa o satıra dokunma. Hızlı işi hızlandırmak yalnız yeni hata üretir.

Bir arkadaşının sunucusu, 60 saniye, 14 oyuncu:

```text
1. tick region 12 64 -40 (dim 0): 1200 çağrı, toplam 9480.20 ms, ortalama 7.90 ms, en uzun 14.20 ms
2. trigger server_tick: 1200 çağrı, toplam 3130.75 ms, ortalama 2.61 ms, en uzun 6.10 ms
3. script sayac:main: 1200 çağrı, toplam 3012.40 ms, ortalama 2.51 ms, en uzun 5.90 ms
4. trigger player_chat: 84 çağrı, toplam 61.10 ms, ortalama 0.73 ms, en uzun 2.10 ms
5. script selam:main: 84 çağrı, toplam 55.30 ms, ortalama 0.66 ms, en uzun 1.90 ms
```

```gorev
Her satırı doğru kutuya koy.
```

```tasi
- tick region 12 64 -40 => İlk iş :: Tek başına ötekilerin toplamından büyük. Her tickin 50 ms hakkından 8 ms yiyor.
- script sayac:main => İkinci iş: aynı işin iki satırı :: Düzeltilecek olan bu. Düzelince üstündeki tetikleyici de kendiliğinden iner.
- trigger player_chat => Şimdilik dokunma :: Dakikada 61 ms: bir dakikanın binde biri.
- trigger server_tick => İkinci iş: aynı işin iki satırı :: Tetikleyici sayac scriptini çalıştırıyor. 3130 ms içinde scriptin 3012 ms süresi de var.
- script selam:main => Şimdilik dokunma :: Oyuncu sayısı on katına çıksa da listenin altında kalır.
```

## Birinciyi düzelt, yeniden ölç
bravo: Bölge listenin altına indi, karşılama hâlâ çalışıyor. Düzeltmeyi kanıtlayan şey ikinci tablodur.
bolumler: regions, blocks
ortam: {"kontrol": ["kalabalik:11", "ilerlet", "sohbet"], "varliklar": [["sheep", -2.6, 10.7], ["pig", -4.5, 2.8], ["pig", 0.6, 5.5], ["cow", -3.6, 8.4], ["chicken", 3.6, 11.9], ["chicken", -3.7, 13.1], ["chicken", 3.9, 4.3], ["chicken", -2.7, 12.4], ["chicken", -5.4, 9.3], ["pig", 0.1, 4.1], ["pig", -2.9, 13.3], ["chicken", -6.4, 5.5], ["chicken", 4.5, 8.1], ["pig", -1.0, 5.5], ["pig", -4.4, 5.7], ["cow", -5.4, 7.6], ["chicken", 0.2, 9.8], ["chicken", -4.6, 10.1], ["cow", -1.1, 4.4], ["pig", -2.9, 6.3], ["chicken", 1.7, 4.4], ["chicken", -5.2, 2.7], ["sheep", -2.9, 9.0], ["sheep", -4.9, 13.2], ["chicken", -0.5, 2.5], ["cow", 5.1, 13.5], ["chicken", -6.3, 5.5], ["sheep", 3.6, 6.9], ["cow", -2.7, 4.3], ["pig", -2.7, 5.0], ["sheep", -2.2, 2.1], ["cow", -0.6, 6.4], ["chicken", 6.5, 8.9], ["pig", 6.3, 7.1], ["sheep", -5.0, 2.7], ["sheep", 1.2, 13.6], ["cow", 0.6, 9.0], ["chicken", 6.5, 3.5], ["chicken", 3.6, 6.9], ["sheep", -0.3, 4.9], ["pig", -0.1, 4.6], ["pig", -3.3, 12.7], ["sheep", -0.0, 2.4], ["chicken", -3.2, 8.3], ["sheep", -1.1, 5.1], ["chicken", -5.8, 13.1], ["cow", 6.4, 6.8], ["cow", -0.1, 3.1]], "sunucuDefter": {"pazar_acik": 1}, "konum": [0.5, -3.5]}

Birinci satır pazar bölgesiydi. Sebebi iki ayardır:

- **Varlıkları kontrol et** açık: bölge oyuncuların yanında bütün ineklere, tavuklara ve yerdeki eşyalara da bakıyor.
- **Güncelleme sıklığı** 1: bunu her tick yapıyor. 20 yazarsan saniyede bir bakar.

Bölgenin **Etkin** koşulu için ayrı satır çıkmaz; koşulun süresi `tick region` satırının içindedir. Bu yüzden bakılan her varlık koşulu da çalıştırır.

Tuzak: hız için **işi** bozma. `Güncelleme sıklığı` 1200 olursa tablo tertemiz görünür, karşılama yazısı da bir dakika sonra gelir.

```kurulum
{"scripts": {"karsila": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p.isPlayer()) return;\n\n    p.sendActionBar(\"§ePazara hoş geldin\");\n}\n", "tezgah": "var X = -20,\n    Z = -12,\n    BOY = 40,\n    YUKSEK = 14;\n\nfunction main(c)\n{\n    var d = c.getWorld(),\n        n = 0,\n        x,\n        y,\n        z;\n\n    for (x = X; x < X + BOY; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 60 + YUKSEK; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wool\") n++;\n            }\n        }\n    }\n\n    c.getServer().getStates().setNumber(\"tezgah\", n);\n}\n", "sohbet": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"mesaj\", 1);\n}\n"}, "settings": {"server_tick": [{"tur": "script", "siklik": 300, "ad": "tezgah", "fonksiyon": "", "satirici": false, "kod": ""}], "player_chat": [{"tur": "script", "siklik": 1, "ad": "sohbet", "fonksiyon": "", "satirici": false, "kod": ""}]}, "blocks": [{"id": "region", "ad": "Pazar", "x": 0, "y": 64, "z": 8, "gecilir": true, "varlik": true, "etkin": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "pazar_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "bakim", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "savas", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}]}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "karsila", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 8, "by": 4, "bz": 7}]}], "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true}}}}, "canlilar": [{"npc": "ayla", "x": 4.5, "z": 2.5}], "kalabalikYeri": [0.5, 7.5]}
```

```gorev
Bölgenin yükünü düşür: 12 kişiyle 10 saniyelik ölçümde 40 ms altına insin, giren oyuncu en geç 2 saniyede karşılansın. Sonra yeniden ölç.
```

```adimlar
1. İstersen önce bugünkü hali ölç: **11 oyuncu girsin**, `/mp profile start 60`, **1 dakika ilerlet**, `/mp profile top 5`.
2. **Paneli aç ( = )**, **Bölgeler** bölümünde **Pazar** bölgesini seç.
3. **Varlıkları kontrol et** ile **Güncelleme sıklığı** ayarlarına bak. Birini ya da ikisini değiştir, **Kaydet**.
4. Paneli kapat, oyuncular varken aynı ölçümü bir daha yap: `start 60`, bir dakika, `top 5`.
5. Oyunun altındaki iki tabloyu karşılaştır.
```

```cozum
k.blocks[0].varlik = false;
k.blocks[0].siklik = 20;
yap("kalabalik:11");
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5");
yap("profil:top:12:60");
```

```ipucu
İki ayar da işe yarar. **Varlıkları kontrol et** kapanınca 48 hayvan listeden çıkar; sıklık 20 olunca iş yirmide bire iner.
```

```denetim
dene("Bölge artık ucuz", function (d) { d.kalabalik(11); var t = d.sure(d.profil(10), /^tick region/); d.olsun(t < 40, "12 oyuncuyla 10 saniyede bölge " + Math.round(t) + " ms sürdü; 40 ms altına inmeli. Bakılan varlık sayısını ya da bakma sıklığını azalt."); });
dene("Giren hâlâ karşılanıyor", function (d) { d.bekle(25); d.isinla(3.5, 10.5); d.bekle(40); d.olsun(d.aksiyon().some(function (m) { return m.indexOf("Pazara hoş geldin") >= 0; }), "Pazara giren oyuncu 2 saniye içinde 'Pazara hoş geldin' yazısını görmedi. Güncelleme sıklığı çok seyrek olabilir ya da giriş tetikleyicisi gitmiş."); }, { konum: [0.5, -3.5] });
dene("Kapalı pazarda yazı yok", function (d) { d.isinla(3.5, 10.5); d.bekle(60); d.olsun(!d.aksiyon().length, "pazar_acik 0 iken de karşılama yazısı çıktı. Etkin koşulu kalmalı; süre ondan değil, ona kaç kez bakıldığından geliyor."); }, { konum: [0.5, -3.5], sunucuDefter: { pazar_acik: 0 } });
dene("Yeniden ölçtün", function (d) { var y = d.k.yapilan || [], k = y.lastIndexOf("kaydet"), s = y.slice(k + 1); d.olsun(s.some(function (x) { return /^profil:top:([89]|\d\d):([3-9]\d|\d{3,})/.test(x); }) && (k < 0 || s.some(function (x) { return /^komut:\/?mp profile start/.test(x); })), "Düzeltmeyi ölçümle göster: oyuncular varken start 60, bir dakika, top 5."); });
```

```baska
k.blocks[0].siklik = 20;
yap("kalabalik:11");
yap("profil:top:12:60");
```

```baska
k.blocks[0].varlik = false;
k.blocks[0].siklik = 10;
yap("kalabalik:11");
yap("profil:top:12:60");
```

```yanlis
yap("kalabalik:11");
yap("profil:top:12:60");
```

```yanlis
k.blocks[0].siklik = 1200;
yap("kalabalik:11");
yap("profil:top:12:60");
```

```yanlis
k.blocks[0].varlik = false;
k.blocks[0].siklik = 20;
k.blocks[0].etkin.bloklar = [];
yap("kalabalik:11");
yap("profil:top:12:60");
```

```yanlis
k.blocks[0].varlik = false;
k.blocks[0].siklik = 20;
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5");
yap("profil:top:1:60");
```

## Nadir ama pahalı
bravo: Takılma bitti. Sıklığa dokunmadan, işin kendisini küçülttün.
bolumler: scripts, logs, settings
ortam: {"kontrol": ["ilerlet", "sohbet"], "varliklar": [], "sunucuDefter": {"pazar_acik": 1}, "konum": [0.5, -3.5], "bloklar": [["planks", -9, 64, 4], ["planks", -8, 64, 4], ["planks", -7, 64, 4], ["log", -9, 65, 4], ["log", -7, 65, 4], ["wool", -9, 66, 4, 14], ["wool", -8, 66, 4, 14], ["wool", -7, 66, 4, 14], ["planks", -9, 64, 9], ["planks", -8, 64, 9], ["planks", -7, 64, 9], ["log", -9, 65, 9], ["log", -7, 65, 9], ["wool", -9, 66, 9, 14], ["wool", -8, 66, 9, 14], ["wool", -7, 66, 9, 14], ["planks", 8, 64, 4], ["planks", 9, 64, 4], ["planks", 10, 64, 4], ["log", 8, 65, 4], ["log", 10, 65, 4], ["wool", 8, 66, 4, 4], ["wool", 9, 66, 4, 4], ["wool", 10, 66, 4, 4]]}

Oyuncular "arada bir donuyor" diyor. Suçlu, toplam süreye göre dikkat çekmeyen bir script: `tezgah`. 15 saniyede bir çalışıyor ve bir seferi yaklaşık **100 ms** sürüyor. Bir tickin hakkı 50 ms.

Bunu yakalamak için başında durman gerekmez. **Yavaş çağrı uyarısı (ms)** ayarı (`profiler.slow_call_ms`, ilk değeri 50) bu kadar süren her işi Loglar bölümüne yazar.

Script pazardaki yünleri sayıyor ve 40 x 40 x 14 kutuluk alana bakıyor: 22400 blok. Oysa tezgâhların yünleri yalnız **64, 65 ve 66** yüksekliğinde.

Tuzak: "Daha seyrek çalışsın" bu işi çözmez. Dakikada bir donmak da donmaktır.

```kurulum
{"scripts": {"karsila": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p.isPlayer()) return;\n\n    p.sendActionBar(\"§ePazara hoş geldin\");\n}\n", "tezgah": "var X = -20,\n    Z = -12,\n    BOY = 40,\n    YUKSEK = 14;\n\nfunction main(c)\n{\n    var d = c.getWorld(),\n        n = 0,\n        x,\n        y,\n        z;\n\n    for (x = X; x < X + BOY; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 60 + YUKSEK; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wool\") n++;\n            }\n        }\n    }\n\n    c.getServer().getStates().setNumber(\"tezgah\", n);\n}\n", "sohbet": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"mesaj\", 1);\n}\n"}, "settings": {"server_tick": [{"tur": "script", "siklik": 300, "ad": "tezgah", "fonksiyon": "", "satirici": false, "kod": ""}], "player_chat": [{"tur": "script", "siklik": 1, "ad": "sohbet", "fonksiyon": "", "satirici": false, "kod": ""}]}, "blocks": [{"id": "region", "ad": "Pazar", "x": 0, "y": 64, "z": 8, "gecilir": true, "varlik": true, "etkin": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "pazar_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "bakim", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}, {"tur": "state", "degil": true, "veya": false, "id": "savas", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}]}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "karsila", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0, "bx": 8, "by": 4, "bz": 7}]}], "npcs": {"ayla": {"durumlar": {"default": {"morph": "{Name:\"minecraft:villager\"}", "yenilmez": true}}}}, "canlilar": [{"npc": "ayla", "x": 4.5, "z": 2.5}], "kalabalikYeri": [0.5, 7.5], "profil": {"yavas": 50}, "araclar": ["bul"]}
```

```gorev
`tezgah` scriptinin bir seferi 50 ms altına insin. Yünler yalnız y = 64, 65 ve 66 yüksekliğinde. Sayı doğru kalsın ve yine 15 saniyede bir yenilensin. Sonra yeniden ölç.
```

```adimlar
1. **1 dakika ilerlet**, sonra paneli açıp **Loglar** bölümündeki WARNING satırını oku.
2. **Scriptler** bölümünde `tezgah` scriptini aç.
3. Bakılan yüksekliği daralt, **Kaydet**.
4. Paneli kapat, `/mp profile start 60`, **1 dakika ilerlet**, `/mp profile top 5 script` ile en uzun sütununa bak.
```

```cozum
k.scripts.tezgah = k.scripts.tezgah.replace("YUKSEK = 14", "YUKSEK = 3").replace("y = 60; y < 60 + YUKSEK", "y = 64; y < 64 + YUKSEK");
yap("komut:/mp profile start 60");
yap("komut:/mp profile top 5 script");
yap("profil:top:1:60");
```

```ipucu
Döngü 60'tan başlayıp 73'e kadar gidiyor. Yün 64'ten 66'ya kadar var: üç kat yeter.
```

```denetim
dene("Bir seferi 50 ms altında", function (d) { d.profil(1); var t = d.profil(31).filter(function (r) { return r.tur === "script" && /^tezgah:/.test(r.id) && r.id !== "tezgah:(load)"; }), n = t.reduce(function (e, r) { return Math.max(e, r.enUzun); }, 0); d.olsun(t.length, "31 saniyede tezgah scripti hiç çalışmadı. 15 saniyede bir çalışmalı."); d.olsun(n < 50, "tezgah scriptinin en uzun çağrısı " + Math.round(n) + " ms sürdü. Bir seferde baktığın blok sayısını azalt."); });
dene("Sayı doğru", function (d) { d.bekle(640); d.olsun(d.durum("tezgah") === 11, "Pazarda 11 yün var, sunucunun defterinde tezgah = " + d.durum("tezgah") + ". Alanın köşelerini ve 64, 65, 66 yüksekliklerini atlamadığından emin ol."); }, { bloklar: [["wool", -20, 64, -12], ["wool", 19, 66, 27], ["wool", -20, 66, 27], ["wool", 19, 64, -12], ["wool", 5, 65, 5], ["wool", 6, 65, 5], ["wool", 7, 65, 5], ["wool", -9, 66, 9], ["wool", -8, 66, 9], ["wool", -7, 66, 9], ["wool", 3, 64, 20], ["planks", 3, 65, 20]] });
dene("15 saniyede bir yenileniyor", function (d) { d.bekle(640); delete d.ortam.bloklar["5,65,5"]; d.bekle(640); d.olsun(d.durum("tezgah") === 1, "Bir yün kaldırıldı ama 30 saniye sonra defterde " + d.durum("tezgah") + " yazıyor, 1 olmalı. Script 15 saniyede bir yeniden saymalı."); }, { bloklar: [["wool", 5, 65, 5], ["wool", 6, 65, 5]] });
dene("Sıklık aynı kaldı", function (d) { d.profil(1); var n = d.profil(31).filter(function (r) { return r.tur === "script" && /^tezgah:/.test(r.id) && r.id !== "tezgah:(load)"; }).reduce(function (e, r) { return e + r.cagri; }, 0); d.olsun(n >= 2, "31 saniyede tezgah " + n + " kez çalıştı, en az 2 olmalıydı. Sıklık 300 kalsın; seyrek donmak da donmaktır."); });
dene("Yeniden ölçtün", function (d) { var y = d.k.yapilan || [], k = y.lastIndexOf("kaydet"), s = y.slice(k + 1); d.olsun(s.some(function (x) { return /^profil:top:\d+:([3-9]\d|\d{3,})/.test(x); }) && (k < 0 || s.some(function (x) { return /^komut:\/?mp profile start/.test(x); })), "Düzeltmeyi ölçümle göster: start 60, bir dakika ilerlet, top 5 script."); });
```

```baska
k.scripts["tezgah"] = "var X = -20,\n    Z = -12,\n    BOY = 40,\n    DILIM = 10;\n\nfunction main(c)\n{\n    say(c, 0, 0);\n}\n\nfunction say(c, ilk, n)\n{\n    var d = c.getWorld(),\n        x,\n        y,\n        z;\n\n    for (x = X + ilk; x < X + ilk + DILIM; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 64; y < 67; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wool\") n++;\n            }\n        }\n    }\n\n    if (ilk + DILIM >= BOY)\n    {\n        c.getServer().getStates().setNumber(\"tezgah\", n);\n        return;\n    }\n\n    c.scheduleScript(1, function (olay)\n    {\n        say(olay, ilk + DILIM, n);\n    });\n}\n";
yap("profil:top:1:60");
```

```yanlis
k.settings.server_tick[0].siklik = 1200;
```

```yanlis
k.scripts.tezgah = k.scripts.tezgah.replace("BOY = 40", "BOY = 20");
```

```yanlis
k.scripts.tezgah = k.scripts.tezgah.replace("YUKSEK = 14", "YUKSEK = 5");
```

## Zor hali: üç yavaş iş
bravo: Üçü de yavaştı, üçü de ayrı sebepten. Çözümü tablo söylemedi ama nereye bakacağını söyledi.
bolumler: scripts, settings
ortam: {"kontrol": ["kalabalik:11", "ilerlet", "sohbet"], "varliklar": [["cow", 3.5, 3.5], ["cow", 5.5, 4.5], ["cow", 4.5, 6.5], ["cow", 6.5, 6.5], ["cow", 2.5, 8.5], ["sheep", -2.6, 10.7], ["pig", -4.5, 2.8], ["pig", 0.6, 5.5], ["cow", -3.6, 8.4], ["chicken", 3.6, 11.9], ["chicken", -3.7, 13.1], ["chicken", 3.9, 4.3], ["chicken", -2.7, 12.4], ["chicken", -5.4, 9.3], ["pig", 0.1, 4.1], ["pig", -2.9, 13.3], ["chicken", -6.4, 5.5], ["chicken", 4.5, 8.1], ["pig", -1.0, 5.5]], "bloklar": [["wheat", -7, 64, 4, 7], ["wheat", -7, 64, 5, 7], ["wheat", -7, 64, 6, 7], ["wheat", -7, 64, 7, 7], ["wheat", -7, 64, 8, 7], ["wheat", -6, 64, 4, 7], ["wheat", -6, 64, 5, 7], ["wheat", -6, 64, 6, 7], ["wheat", -6, 64, 7, 7], ["wheat", -6, 64, 8, 7], ["wheat", -5, 64, 4, 7], ["wheat", -5, 64, 5, 7], ["wheat", -5, 64, 6, 7], ["wheat", -5, 64, 7, 7], ["wheat", -5, 64, 8, 7], ["wheat", -4, 64, 4, 7], ["wheat", -4, 64, 5, 7], ["wheat", -4, 64, 6, 7], ["wheat", -4, 64, 7, 7], ["wheat", -4, 64, 8, 7]], "konum": [0.5, -1.5]}

Bu çiftlikte üç iş de gereksiz yere pahalı ve her birinin sebebi başka. Hangisi sık çalışıyor, hangisi tek seferde ağır, hangisi her çalışmada baştan yükleniyor? Tablo söyler.

Hatırla: `script ad:(load)` satırı yüklemedir. Çağrı sayısı büyüyorsa script her seferinde yeniden yükleniyordur. Modül olmayan bir scriptte bunun sebebi **Benzersiz** kutusunun kapalı olmasıdır.

Tuzak: üç düzeltmeyi birden yapıp bir kez ölçme. Birini yap, ölç, sonra ötekine geç. Yoksa hangisinin işe yaradığını bilemezsin.

```kurulum
{"araclar": ["ayar", "bul"], "betik": {"saat": {"benzersiz": false}}, "scripts": {"agil": "function main(c)\n{\n    var l = c.getServer().getAllPlayers(),\n        i,\n        j,\n        n,\n        v,\n        pos;\n\n    for (i = 0; i < l.length; i++)\n    {\n        n = 0;\n        pos = l[i].getPosition();\n        v = c.getWorld().getEntities(pos.x, pos.y, pos.z, 12);\n\n        for (j = 0; j < v.length; j++)\n        {\n            if (v[j].getEntityId() === \"minecraft:cow\") n++;\n        }\n\n        l[i].sendActionBar(\"§aYakında \" + n + \" inek\");\n    }\n}\n", "saat": "function main(c)\n{\n    c.getServer().getStates().add(\"acik_saniye\", 1);\n}\n", "ekin": "var X = -20,\n    Z = -12,\n    BOY = 40;\n\nfunction main(c)\n{\n    var d = c.getWorld(),\n        n = 0,\n        x,\n        y,\n        z;\n\n    for (x = X; x < X + BOY; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 74; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wheat\") n++;\n            }\n        }\n    }\n\n    c.getServer().getStates().setNumber(\"ekin\", n);\n}\n"}, "settings": {"server_tick": [{"tur": "script", "siklik": 1, "ad": "agil", "fonksiyon": "", "satirici": false, "kod": ""}, {"tur": "script", "siklik": 20, "ad": "saat", "fonksiyon": "", "satirici": false, "kod": ""}, {"tur": "script", "siklik": 300, "ad": "ekin", "fonksiyon": "", "satirici": false, "kod": ""}]}, "kalabalikYeri": [0.5, 7.5]}
```

```gorev
Üç işi de hızlandır, hiçbirini bozma: `agil` 12 kişiyle 10 saniyede 120 ms altına insin ama inek yazısı ekranda kesilmesin, `saat` bir kez yüklensin, `acik_saniye` her saniye artsın, `ekin` bir seferde 50 ms altında kalsın ve bütün tarlayı saysın.
```

```adimlar
1. **11 oyuncu girsin**, `/mp profile start 60`, **1 dakika ilerlet**, `/mp profile top 10`.
2. Çağrı sayısı çok olan scripti bul: **Sunucu ayarları**, **Sunucu: tik**, tetikleyicinin **Sıklık** alanı.
3. `(load)` satırı şişen scripti bul: **Scriptler**, **Benzersiz**.
4. En uzun çağrısı 50 ms üstünde olan scripti dilimlere böl ya da başka bir yolla hafiflet.
5. Her düzeltmeden sonra yeniden ölç.
```

```cozum
k.settings.server_tick[0].siklik = 20;
k.betik.saat.benzersiz = true;
k.scripts["ekin"] = "var X = -20,\n    Z = -12,\n    BOY = 40,\n    DILIM = 8;\n\nfunction main(c)\n{\n    say(c, 0, 0);\n}\n\nfunction say(c, ilk, n)\n{\n    var d = c.getWorld(),\n        son = Math.min(ilk + DILIM, BOY),\n        x,\n        y,\n        z;\n\n    for (x = X + ilk; x < X + son; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 74; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wheat\") n++;\n            }\n        }\n    }\n\n    if (son === BOY)\n    {\n        c.getServer().getStates().setNumber(\"ekin\", n);\n        return;\n    }\n\n    c.scheduleScript(1, function (olay)\n    {\n        say(olay, son, n);\n    });\n}\n";
```

```ipucu
İnek yazısı 3 saniye durur. Saniyede bir yollamak yeter: Sıklık 20.
```

```ipucu
Alan daralmıyor, çünkü tarla gerçekten o kadar yüksek. İşi ticklere yay: her tickte 8 sütun say, kalanı `c.scheduleScript(1, ...)` ile sürdür, toplam bitince deftere yaz.
```

```denetim
dene("Sık olan ucuzladı", function (d) { d.kalabalik(11); var t = d.sure(d.profil(10), /^script agil:/); d.olsun(t < 120, "agil scripti 12 oyuncuyla 10 saniyede " + Math.round(t) + " ms sürdü; 120 ms altına inmeli. Bu yazı ekranda 3 saniye durur, her tick yollamak gerekmez."); d.temizle(); d.bekle(200); d.olsun(d.aksiyon().length >= 4, "10 saniyede inek yazısı " + d.aksiyon().length + " kez geldi. 3 saniyede kaybolur; ekranda kesilmesin diye en az 4 kez gelmeli."); });
dene("Yüklenen artık bir kez yükleniyor", function (d) { d.profil(3); var l = d.profil(10).filter(function (r) { return r.id === "saat:(load)"; })[0]; d.olsun(!l, "saat scripti 10 saniyede " + (l || {}).cagri + " kez baştan yüklendi. Script ayarlarına bak."); });
dene("Saniye sayacı doğru", function (d) { d.bekle(400); var n = d.puan("acik_saniye", true); d.olsun(n >= 19 && n <= 21, "20 saniyede acik_saniye " + n + " oldu, 20 olmalı."); });
dene("Ağır olan donduramıyor", function (d) { d.profil(1); var n = d.profil(31).filter(function (r) { return r.tur === "script" && /^ekin:/.test(r.id) && r.id !== "ekin:(load)"; }).reduce(function (e, r) { return Math.max(e, r.enUzun); }, 0); var h = d.olay("scripthatasi")[0]; d.olsun(!h, "ekin scripti hata verdi: " + (h || { hata: {} }).hata.mesaj); d.olsun(n > 0 && n < 50, n ? "ekin scriptinin en uzun çağrısı " + Math.round(n) + " ms. Bir tickte 50 ms altında kalmalı." : "ekin scripti 31 saniyede hiç çalışmadı."); d.olsun(d.durum("ekin") === 7, "Tarlanın 40 x 40 x 14 kutuluk alanında 7 ekin var, defterde ekin = " + d.durum("ekin") + ". Alanın her köşesi sayılmalı."); }, { bloklar: [["wheat", -20, 60, -12, 7], ["wheat", 19, 73, 27, 7], ["wheat", -20, 73, 27, 7], ["wheat", 19, 60, -12, 7], ["wheat", 0, 64, 6, 7], ["wheat", 11, 66, 6, 7], ["wheat", -3, 64, 6, 7]] });
```

```baska
k.settings.server_tick[0].siklik = 40;
k.betik = {};
k.scripts["ekin"] = "var X = -20,\n    Z = -12,\n    BOY = 40,\n    DILIM = 5;\n\nfunction main(c)\n{\n    say(c, 0, 0);\n}\n\nfunction say(c, ilk, n)\n{\n    var d = c.getWorld(),\n        son = Math.min(ilk + DILIM, BOY),\n        x,\n        y,\n        z;\n\n    for (x = X + ilk; x < X + son; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 74; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wheat\") n++;\n            }\n        }\n    }\n\n    if (son === BOY)\n    {\n        c.getServer().getStates().setNumber(\"ekin\", n);\n        return;\n    }\n\n    c.scheduleScript(1, function (olay)\n    {\n        say(olay, son, n);\n    });\n}\n";
```

```yanlis
k.settings.server_tick[0].siklik = 200;
k.betik.saat.benzersiz = true;
k.scripts["ekin"] = "var X = -20,\n    Z = -12,\n    BOY = 40,\n    DILIM = 8;\n\nfunction main(c)\n{\n    say(c, 0, 0);\n}\n\nfunction say(c, ilk, n)\n{\n    var d = c.getWorld(),\n        son = Math.min(ilk + DILIM, BOY),\n        x,\n        y,\n        z;\n\n    for (x = X + ilk; x < X + son; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 74; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wheat\") n++;\n            }\n        }\n    }\n\n    if (son === BOY)\n    {\n        c.getServer().getStates().setNumber(\"ekin\", n);\n        return;\n    }\n\n    c.scheduleScript(1, function (olay)\n    {\n        say(olay, son, n);\n    });\n}\n";
```

```yanlis
k.settings.server_tick[0].siklik = 20;
k.settings.server_tick[1].siklik = 200;
k.scripts["ekin"] = "var X = -20,\n    Z = -12,\n    BOY = 40,\n    DILIM = 8;\n\nfunction main(c)\n{\n    say(c, 0, 0);\n}\n\nfunction say(c, ilk, n)\n{\n    var d = c.getWorld(),\n        son = Math.min(ilk + DILIM, BOY),\n        x,\n        y,\n        z;\n\n    for (x = X + ilk; x < X + son; x++)\n    {\n        for (z = Z; z < Z + BOY; z++)\n        {\n            for (y = 60; y < 74; y++)\n            {\n                if (d.getBlock(x, y, z).getBlockId() === \"minecraft:wheat\") n++;\n            }\n        }\n    }\n\n    if (son === BOY)\n    {\n        c.getServer().getStates().setNumber(\"ekin\", n);\n        return;\n    }\n\n    c.scheduleScript(1, function (olay)\n    {\n        say(olay, son, n);\n    });\n}\n";
```

```yanlis
k.settings.server_tick[0].siklik = 20;
k.betik.saat.benzersiz = true;
k.scripts.ekin = k.scripts.ekin.replace("y = 60; y < 74", "y = 64; y < 67");
```

```yanlis
k.settings.server_tick[0].siklik = 20;
k.betik.saat.benzersiz = true;
k.settings.server_tick[2].siklik = 1200;
```

## Kendi oyununda yap

Ölçüm hiçbir şeyi değiştirmez, güvenle deneyebilirsin. En doğru sonucu oyuncu varken alırsın. `/mp` komutları için operatör olman gerekir.

```liste
- Kalabalık bir saatte `/mp profile start 60` yaz, bir dakika bekle, sonra `/mp profile top 10`. :: Süre dolunca ölçüm kendi durur. Sohbette en çok 30, sunucu konsolunda en çok 100 satır yazar.
- Listenin ilk üç satırını ve toplam sürelerini bir yere not et. :: Bu senin "öncesi" tablon.
- Her biri için karar ver: sık ve ucuz mu, nadir ve pahalı mı, yoksa dokunmaya değmez mi? :: Toplama ve en uzuna ayrı ayrı bak.
- Birincisini düzelt, aynı saatte ve benzer kalabalıkta yeniden ölç. :: Boş sunucunun tablosunu dolu sunucununkiyle karşılaştırma.
- Loglar bölümünde `slow` diye ara. :: 50 ms üstündeki işler uyarı bırakır. Aynı iş için en çok 10 saniyede bir satır yazılır.
```

## Son
Artık tahmin etmiyorsun: ölçüyorsun, en üsttekini düzeltiyorsun, yeniden ölçüyorsun.

- Toplam büyükse iş **çok sık** yapılıyordur. En uzun büyükse iş **tek seferde ağırdır**.
- Süreler iç içedir: tetikleyicinin satırında scriptin süresi de vardır.
- Boş sunucuda ölçülen tablo yalan söylemez ama yanlış sorunun cevabıdır.

Sıradaki ders güvenlik bölümünü açıyor: **Oyuncudan gelene güvenme**. Hızlı script yetmez, kandırılamayan script gerekir.
