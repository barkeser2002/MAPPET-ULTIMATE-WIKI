# Tetikleyici bloğu: basılan duvar
slug: tetikleyici-blogu
seviye: kolay
bolum: Oyuna bağla
sure: 6
simge: lever
ozet: Bir bloğu düğmeye çevir: tıklayana ses çal, elma ver, günde bir kezden fazlasını reddet.
hedef: Dünyadaki bir bloğa tıklanınca komut, ses, eşya ve script çalıştırabileceksin.

Geçen derste scripti bir **eşyaya** ve bir **olaya** bağladın. Bu derste dünyanın kendisine bağlıyorsun: duvardaki bir bloğa basılınca bir şeyler olacak. Kasa, asansör düğmesi, market tezgâhı, gizli kapı; hepsi aynı bloktan çıkar.

Blok yalnızca script çalıştırmaz. Ses çalmak ya da eşya vermek gibi küçük işler için kod yazmana hiç gerek yoktur.

## Basınca ses çalsın
bravo: Tek satır kod yazmadan çalışan bir düğme yaptın.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sag", "kip"], "bloklar": [["stonebrick",-2,64,4],["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",2,64,4],["stonebrick",-2,65,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",2,65,4],["stonebrick",-2,66,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4],["stonebrick",2,66,4]]}

Duvarın ortasındaki farklı görünen blok bir **tetikleyici bloğu**. Tıklamayı dinler ve içine koyduğun **tetikleyicileri** sırayla çalıştırır. Sol tık ve sağ tık için iki ayrı listesi vardır.

Gerçek oyunda bu blok **görünmezdir**: oyuncu onu değil, arkasındaki dekoru görür. Burada yerini bilesin diye çizildi.

Kim tıkladığına göre iki farklı şey olur:

- **Yaratıcı moddaki** oyuncu sağ tıklarsa bloğun **ayar ekranı** açılır.
- **Hayatta kalma modundaki** oyuncu sağ tıklarsa tetikleyiciler çalışır.

Yani önce yaratıcı modda kurar, sonra hayatta kalma modunda denersin.

```kurulum
{ "scripts": {}, "blocks": [{ "id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [], "carpisir": true }] }
```

```gorev
Bloğun **sağ tık** listesine bir **Ses olayı** ekle ve bir ses seç. Ekranı kapat, **hayatta kalma** moduna geç, bloğa sağ tıkla.
```

```adimlar
1. Duvardaki bloğa sağ tıkla (ya da oyunun altındaki **Bloğa sağ tıkla** düğmesi). Yaratıcı modda olduğun için ayar ekranı açılır.
2. **Sağ tıklamada olayı tetikle** satırındaki **Tetikleyicileri düzenle...** düğmesine bas.
3. **+ Ekle**, sonra **Ses olayı**. **Ses olayı** kutusundan `entity.player.levelup` seç.
4. **Tamam**, sonra **Kapat**. Ekran kapanınca kaydolur.
5. Oyunun altından **Mod: Hayatta kalma** seç ve bloğa yeniden sağ tıkla.
```

```cozum
k.blocks[0].sag.push({ tur: "sound", siklik: 1, ses: "entity.player.levelup", hedef: "global" });
yap("blok:sag");
```

```ipucu
Yanlış listeye eklediysen: **Sol** ve **Sağ** ayrı düğmelerdir. Sağdakini düzenle.
```

```ipucu
Bloğa basınca hep ayar ekranı açılıyorsa hâlâ yaratıcı moddasın.
```

```denetim
dene("Sağ tıklayınca ses çalıyor", function (d) {
  d.blokaTikla("sag");
  d.olsun(d.ses().length > 0, (d.k.blocks[0].sag || []).length ? "Sağ tık listesinde bir tetikleyici var ama ses çalmıyor. Ses olayı kutusundan bir ses seçtin mi?" : "Sağ tık listesi boş.");
});
dene("Hayatta kalma modunda denedin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Modu Hayatta kalma yap ve bloğa sağ tıkla."); });
```

```yanlis
k.blocks[0].sol.push({ tur: "sound", siklik: 1, ses: "entity.player.levelup", hedef: "global" });
yap("blok:sag");
```

## Bir de elma versin
bravo: Önce ses, sonra elma. Liste yukarıdan aşağı çalışır.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sag", "kip"], "bloklar": [["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4]]}

Listeye istediğin kadar tetikleyici eklersin. İşine en çok yarayacaklar:

| Tür | Ne yapar |
| --- | --- |
| **Komut** | Sunucu komutu çalıştırır, `/` koymadan yazılır |
| **Ses olayı** | Oyunun ya da senin seslerinden birini çalar |
| **Eşya** | Eşya verir ya da **alır** |
| **Durum** | Deftere yazar: puan ekle, işaret koy |
| **Script** | Yazdığın scripti çalıştırır |
| **Diyalog**, **Olay**, **Morph** | Bunları orta seviyede göreceksin |

Eşya tetikleyicisinde bir tuzak var: **İşlem** kutusu **Al** olarak gelir. Öyle bırakırsan elma vermez, oyuncudan elma ister. Oyuncuda yoksa liste **orada durur**, altındakiler çalışmaz. Bu aslında işe yarar bir özelliktir: "anahtarın varsa al ve kapıyı aç" böyle kurulur.

```kurulum
{ "scripts": {}, "blocks": [{ "id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [{ "tur": "sound", "siklik": 1, "ses": "entity.player.levelup", "hedef": "global" }], "carpisir": true }] }
```

```gorev
Sesin altına bir **Eşya** tetikleyicisi ekle: oyuncuya **1 elma versin**. Sonra hayatta kalma modunda dene.
```

```adimlar
1. Yaratıcı moddayken bloğa sağ tıkla, sağ tık listesini aç.
2. **+ Ekle**, **Eşya**.
3. **İşlem** kutusunu **Ver** yap, **Eşya** kutusundan elmayı seç, adet 1 kalsın.
4. **Tamam**, **Kapat**, hayatta kalma modu, sağ tık.
```

```cozum
k.blocks[0].sag.push({ tur: "item", siklik: 1, mod: "ver", esya: { id: "apple", n: 1 }, hedef: "subject" });
yap("blok:sag");
```

```ipucu
Elma gelmiyorsa **İşlem** kutusuna bak: **Al** mı yazıyor?
```

```denetim
dene("Sağ tıklayan 1 elma alıyor", function (d) {
  d.blokaTikla("sag");
  d.olsun(d.esya("apple") === 1, d.esya("apple") ? "Oyuncu " + d.esya("apple") + " elma aldı, 1 olmalıydı." : "Elma gelmedi. Eşya tetikleyicisinde İşlem \"Ver\", eşya elma olmalı.");
});
dene("Ses de çalıyor", function (d) {
  d.blokaTikla("sag");
  d.olsun(d.ses().length > 0, "Ses çalmadı. Ses olayını silme; eşyanın üstünde kalsın.");
});
dene("Hayatta kalma modunda denedin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Modu Hayatta kalma yap ve bloğa sağ tıkla."); });
```

```yanlis
k.blocks[0].sag.push({ tur: "item", siklik: 1, mod: "al", esya: { id: "apple", n: 1 }, hedef: "subject" });
yap("blok:sag");
```

## Bloğum bozuldu mu?

Arkadaşın yazdı: "Bloğu kurdum, sağ tıklıyorum, ses çalmıyor. Hep ayar ekranı açılıyor."

Ne oluyor?

```secenek
- [x] Yaratıcı modda. Hayatta kalma moduna geçmeli ya da eğilerek tıklamalı. :: Yaratıcı modda ayakta sağ tık düzenlemek içindir. Shift basılıyken tıklarsa tetikleyiciler çalışır.
- [ ] Kaydetmeyi unutmuş. :: Blok, ayar ekranı kapanınca kendiliğinden kaydolur.
- [ ] Ses dosyası eksik. :: Ses eksik olsa bile ayar ekranı açılmazdı; ekran açılıyorsa tıklama düzenleme sayılıyor.
```

## Günde bir elma
bravo: Panel işi yapar, script karar verir. İkisi birlikte bir sistem oldu.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sag", "kip", "gun"], "bloklar": [["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4]], "defterGoster": true}

Şu haliyle duvar sınırsız elma dağıtıyor. "Bugün aldı mı" sorusunu hazır tetikleyiciler soramaz; bunun için script gerekir.

Deftere yazılan bir satıra **süre** verebilirsin. Süre dolunca satır kendiliğinden silinir, sunucu kapalıyken bile:

```javascript
defter.setNumber("duvar_elma", 1);       // satırı yaz
defter.setExpiry("duvar_elma", 86400);   // 86400 saniye = 1 gün sonra sil
defter.has("duvar_elma")                 // satır duruyor mu
```

`setExpiry` yeni Mappet sürümündedir. Script hazır; bakmadan veriyor. Sen kararı ekle ve bloğa bağla.

```kurulum
{ "scripts": { "elma_ver": "function main(c)\n{\n    var p = c.getSubject();\n    var defter = p.getStates();\n\n    defter.setNumber(\"duvar_elma\", 1);\n    defter.setExpiry(\"duvar_elma\", 86400);\n\n    p.giveItem(mappet.createItem(\"minecraft:apple\", 1));\n}\n" }, "blocks": [{ "id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [{ "tur": "sound", "siklik": 1, "ses": "entity.player.levelup", "hedef": "global" }, { "tur": "item", "siklik": 1, "mod": "ver", "esya": { "id": "apple", "n": 1 }, "hedef": "subject" }], "carpisir": true }] }
```

```gorev
1. Paneldeki `elma_ver` scriptine kontrol ekle: defterde `duvar_elma` satırı **varsa** `Bugünkü hakkın bitti` yaz ve dur.
2. Bloğun sağ tık listesinden **Eşya** tetikleyicisini kaldır, yerine **Script** ekle: `elma_ver`.
3. İki kez tıkla. Sonra **Ertesi güne geç** düğmesiyle yarını dene.
```

```adimlar
1. **Paneli aç**, `elma_ver` scriptinde `var defter` satırının altına şunu ekle:
   `if (defter.has("duvar_elma")) { p.send("§cBugünkü hakkın bitti"); return; }`
2. Paneli kapat, bloğa sağ tıkla, sağ tık listesini aç.
3. **Eşya: Elma ver** satırını seç, **Kaldır**.
4. **+ Ekle**, **Script**, script olarak `elma_ver` seç. **Tamam**, **Kapat**.
5. Hayatta kalma moduna geç, iki kez sağ tıkla.
```

```cozum
k.scripts.elma_ver = k.scripts.elma_ver.replace('getStates();\n', 'getStates();\n\n    if (defter.has("duvar_elma"))\n    {\n        p.send("§cBugünkü hakkın bitti");\n        return;\n    }\n');
k.blocks[0].sag[1] = { tur: "script", siklik: 1, ad: "elma_ver", fonksiyon: "", satirici: false, kod: "" };
yap("blok:sag");
```

```ipucu
Kontrol, deftere yazan satırlardan **önce** gelmeli. Yoksa kendi yazdığı satırı görür ve hiç elma vermez.
```

```ipucu
İlk tıklamada iki elma geliyorsa eski Eşya tetikleyicisi hâlâ listede.
```

```denetim
dene("İlk tıklamada 1 elma geliyor", function (d) {
  d.blokaTikla("sag");
  d.olsun(d.esya("apple") === 1, d.esya("apple") ? d.esya("apple") + " elma geldi. Eski Eşya tetikleyicisini kaldır." : "Elma gelmedi. Script bloğa bağlı mı, kontrol yazan satırlardan önce mi?");
});
dene("İkinci tıklama elma vermiyor, nedenini söylüyor", function (d) {
  d.blokaTikla("sag"); d.temizle(); d.blokaTikla("sag");
  d.olsun(d.esya("apple") === 1, "İkinci tıklamada bir elma daha geldi. defter.has(\"duvar_elma\") ile bakıp return ile dur.");
  d.olsun(d.ekranda(/hakkin bitti/), "Oyuncu neden elma alamadığını görmüyor. \"Bugünkü hakkın bitti\" yaz.");
});
dene("Ertesi gün yeniden veriyor", function (d) {
  d.blokaTikla("sag"); d.gunAtla(1); d.bekle(21); d.blokaTikla("sag");
  d.olsun(d.esya("apple") === 2, "Bir gün sonra elma vermedi. setExpiry satırı duruyor mu?");
});
dene("Denedin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Modu Hayatta kalma yap ve bloğa sağ tıkla."); });
```

```yanlis
k.scripts.elma_ver = k.scripts.elma_ver.replace('getStates();\n', 'getStates();\n\n    if (defter.has("duvar_elma")) return;\n');
k.blocks[0].sag.push({ tur: "script", siklik: 1, ad: "elma_ver", fonksiyon: "", satirici: false, kod: "" });
yap("blok:sag");
```

## Zor hali: üçte bir ve satır içi kod
bravo: Sıklık sayıyor, satır içi kod konuşuyor. Ayrı script dosyası bile açmadın.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["sol", "sag", "kip"], "bloklar": [["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4]]}

İki küçük araç daha:

- **Sıklık**: her tetikleyicinin altında durur. `3` yazarsan o tetikleyici yalnız her **üçüncü** tıklamada çalışır. Sayaç bloğundur; üç ayrı oyuncu birer kez tıklasa da üçüncüsü alır.
- **Satır içi**: Script tetikleyicisinde bu kutuyu işaretlersen kodu oraya yazarsın. Fonksiyon gerekmez, `c` hazırdır. Bir iki satırlık işler için iyidir; uzarsa panele taşı.

```javascript
c.getSubject().sendActionBar("§7Dokunma!");
```

```kurulum
{ "scripts": {}, "blocks": [{ "id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [], "carpisir": true }] }
```

```gorev
**Sol tık** listesini kur: her tıklamada **satır içi** kodla ekranın altına `Dokunma!` yazsın; her **üçüncü** tıklamada ayrıca **1 altın parçası** versin. Hayatta kalma modunda en az üç kez vur.
```

```adimlar
1. Yaratıcı moddayken bloğa sağ tıkla, **Sol tıklamada olayı tetikle** listesini aç.
2. **+ Ekle**, **Script**, **Satır içi** kutusunu işaretle, kodu yaz: `c.getSubject().sendActionBar("§7Dokunma!");`
3. **+ Ekle**, **Eşya**: İşlem **Ver**, eşya **altın parçası**, **Sıklık** 3.
4. **Tamam**, **Kapat**, hayatta kalma moduna geç, üç kez sol tıkla.
```

```cozum
k.blocks[0].sol.push({ tur: "script", siklik: 1, ad: "", fonksiyon: "", satirici: true, kod: 'c.getSubject().sendActionBar("§7Dokunma!");' });
k.blocks[0].sol.push({ tur: "item", siklik: 3, mod: "ver", esya: { id: "gold_nugget", n: 1 }, hedef: "subject" });
yap("blok:sol"); yap("blok:sol"); yap("blok:sol");
```

```ipucu
Sıklık yalnız Eşya tetikleyicisinde 3 olacak; Script tetikleyicisinde 1 kalsın.
```

```denetim
dene("Her vuruşta \"Dokunma!\" yazıyor", function (d) {
  d.blokaTikla("sol"); d.blokaTikla("sol");
  d.olsun(d.aksiyon().filter(function (m) { return sade(m).indexOf("dokunma") >= 0; }).length === 2, "İki vuruşta " + d.aksiyon().length + " kez yazdı. sendActionBar ile yaz, sıklığı 1 bırak.");
});
dene("Üçüncü vuruşta 1 altın parçası geliyor", function (d) {
  d.blokaTikla("sol"); d.blokaTikla("sol");
  d.olsun(d.esya("gold_nugget") === 0, "Altın üçüncüden önce geldi. Eşya tetikleyicisinin sıklığı 3 olmalı.");
  d.blokaTikla("sol");
  d.olsun(d.esya("gold_nugget") === 1, "Üç vuruştan sonra " + d.esya("gold_nugget") + " altın parçası var, 1 olmalıydı.");
});
dene("Altıncı vuruşta ikincisi geliyor", function (d) {
  for (var i = 0; i < 6; i++) d.blokaTikla("sol");
  d.olsun(d.esya("gold_nugget") === 2, "Altı vuruştan sonra " + d.esya("gold_nugget") + " altın parçası var, 2 olmalıydı.");
});
dene("Kendin denedin", function (d) { d.olsun(d.yapti(/^blok:sol/), "Hayatta kalma modunda bloğa sol tıkla."); });
```

```yanlis
k.blocks[0].sol.push({ tur: "script", siklik: 3, ad: "", fonksiyon: "", satirici: true, kod: 'c.getSubject().sendActionBar("§7Dokunma!");' });
k.blocks[0].sol.push({ tur: "item", siklik: 3, mod: "ver", esya: { id: "gold_nugget", n: 1 }, hedef: "subject" });
yap("blok:sol");
```

## Kendi oyununda yap

```liste
- Yaratıcı moddaki listeden **tetikleyici bloğunu** alıp duvara koydum :: Mappet'in kendi sekmesindedir. Bulamazsan arama sekmesine `trigger` yaz ya da `/give @p mappet:trigger` kullan.
- Sağ tıklayıp ses ve eşya ekledim, ekranı kapattım :: Ekran kapanınca kaydolur; ayrı bir kaydet düğmesi yok.
- `/gamemode 0` yazıp bloğu denedim :: Geri dönmek için `/gamemode 1`. Yaratıcı modda kalıp Shift basılıyken tıklamak da olur.
- Görünmez bloğu dekorun önüne koydum :: Blok oyunda görünmez, o yüzden bir düğmenin, tabelanın ya da kasanın önüne konur. Nereye koyduğunu görmek için yaratıcı modda **F3**'e bas: bloğun yerinde sarı bir küp belirir.
- Tıklanacak alanı ayarladım :: Ayar ekranındaki **Sınırlayıcı kutu**, tıklanan alanın boyudur (**1. konum**, **2. konum**; **Sıfırla** eski hâline döndürür). **Çarpışabilir** kapalıysa oyuncu içinden geçer.
- Scriptimi bloğa bağladım ve ikinci tıklamada reddettiğini gördüm :: Panelde `elma_ver` scriptini oluştur, blokta **Script** tetikleyicisiyle seç.
```

## Son

- Tetikleyici bloğunun iki listesi var: sol tık ve sağ tık. Liste yukarıdan aşağı çalışır.
- Yaratıcı modda sağ tık düzenler; hayatta kalma modunda ya da Shift ile çalışır.
- Blok oyunda görünmez: dekorun önüne konur, F3 ile yeri bulunur.
- **Eşya** tetikleyicisi **Al** olarak gelir. Eşya yetmezse arkasındakiler çalışmaz.
- **Sıklık** 3: her üçüncü tıklamada.
- Basit işler hazır tetikleyiciyle, karar isteyen işler scriptle.
