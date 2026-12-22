# Durum bloğu, yayıcı ve koşullu model
slug: dunya-durumlari
seviye: orta
bolum: Bölge ve koşul
sure: 8
simge: iron_door
ozet: Bir şalter; açılan demir kapı, yanan lamba, kılıcını indiren heykel. Hepsi defterdeki tek satıra bakar.
hedef: Dünyadaki blokları deftere bağlayacaksın: defter değişince kapı, lamba ve heykel kendiliğinden değişecek.

Bir şalter indiriyorsun: demir kapı açılıyor, lamba yanıyor, kapıdaki muhafız kılıcını indiriyor. Dört ayrı şey, ama aralarında kablo yok. Hepsi defterdeki aynı satıra bakıyor.

Şalter yalnızca `kapi_acik` satırını 1 yapar. Kapı, lamba ve heykel o satırı izler. Yarın beşinci bir şey eklemek istersen şaltere dokunmazsın.

## Sunucunun defteri
bravo: Kapı açıldı, lamba yandı. Bunu yapan tek şey defterdeki bir satır.
bolumler: settings
ac: settings/durumlar
ortam: {"kip":1,"kontrol":[],"defterGoster":true,"konum":[1,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Kapının yanındaki kutu bir **yayıcı** blok. İçinde hazır bir koşul var: sunucunun defterinde `kapi_acik` 1 ise kızıltaş sinyali verir. Demir kapı da lamba da sinyalle çalışır.

Defterdeki satırları panelden görebilir ve elle değiştirebilirsin: **Sunucu ayarları**, **Durumlar**. Bir sistemi denerken en hızlı yol budur.

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Şalter", "sagYazi": "Şaltere sağ tık", "solYazi": "Şaltere sol tık", "x": 3, "y": 65, "z": 6, "sol": [], "sag": [], "carpisir": true}, {"id": "condition_model", "ad": "Muhafız heykeli", "x": -2, "y": 64, "z": 5, "yaw": 180, "siklik": 1, "modeller": [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "1"}}]}]}
```

```gorev
Sunucunun durumlarına `kapi_acik` adında bir satır ekle, değeri **1** olsun. Paneli kapatıp kapıya bak.
```

```adimlar
1. Açık olan panelde **Durumlar** seçili. Üstteki kutu **Sunucu durumları** kalsın.
2. Alttaki **Anahtar** kutusuna `kapi_acik`, yanındakine `1` yaz, **+ Ekle**.
3. **Kapat**: kapı açık, lamba yanıyor.
4. İstersen değeri 0 yap ve kapının kapandığını gör.
```

```cozum
yap("durum:~kapi_acik=1");
```

```ipucu
Kapı açılmadıysa adın yazılışına bak. `kapi_acik`: hepsi küçük harf, alt çizgili, Türkçe harfsiz.
```

```denetim
dene("Sunucunun defterinde kapi_acik 1 oldu", function (d) {
  if (d.yapti(/^durum:~kapi_acik=1$/)) return;
  d.olsun(!d.yapti(/^durum:kapi_acik=/), "Satırı oyuncunun defterine yazdın. Üstteki kutudan Sunucu durumları'nı seç.");
  d.olsun(!d.yapti(/^durum:~kapi_acik=/), "Satır var ama değeri 1 değil.");
  d.olsun(!d.yapti(/^durum:~/), "Satırın adı kapi_acik olmalı; harfi harfine.");
  d.olsun(false, "Anahtar kutusuna kapi_acik, değer kutusuna 1 yaz ve Ekle'ye bas.");
});
```

```yanlis
yap("durum:kapi_acik=1");
```

```yanlis
yap("durum:~kapı_açık=1");
```

## Yayıcı: defterden kızıltaşa
bravo: Defterle kızıltaşı bağladın. Bu sinyal kapıyı, lambayı, pistonu, her şeyi çalıştırır.
bolumler: settings
ortam: {"kip":1,"kontrol":["blok:0"],"defterGoster":true,"konum":[1,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Şimdi yayıcının içi boş. Boş koşul bölgede "hep açık" demekti; yayıcıda tersine **hiç çalışmaz**.

Yayıcının ekranında dört ayar var:

- **Sinyal koşulu:** ne zaman sinyal versin.
- **Yarıçap:** 0 ise koşul yalnız dünyaya bakar. Sayı yazarsan yakındaki oyuncuya da bakabilir.
- **Güncelleme sıklığı:** kaç tikte bir bakacak. 5, saniyede dört kez demektir.
- **Oyuncu uzaklaşınca kapat:** yarıçapla birlikte çalışır.

İfadede sunucunun defteri `~` ile gösterilir, komutlardaki gibi. `=` bir kutuya koymaktı; karşılaştırırken `==` yazılır.

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": ""}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Şalter", "sagYazi": "Şaltere sağ tık", "solYazi": "Şaltere sol tık", "x": 3, "y": 65, "z": 6, "sol": [], "sag": [], "carpisir": true}, {"id": "condition_model", "ad": "Muhafız heykeli", "x": -2, "y": 64, "z": 5, "yaw": 180, "siklik": 1, "modeller": [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "1"}}]}]}
```

```gorev
Yayıcının koşulunu yaz: sunucunun defterinde `kapi_acik` 1 ise sinyal versin. Sonra durumu panelden 1 yapıp dene.
```

```adimlar
1. **Yayıcı düzenle**. Sinyal koşulu yazı kutusu olarak açılır.
2. Şunu yaz: `state("kapi_acik", "~") == 1`
3. **Kapat**, **Paneli aç**, **Durumlar**: `kapi_acik` satırını `1` yap.
```

```cozum
k.blocks[0].kosul = {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"};
yap("durum:~kapi_acik=1");
```

```baska
k.blocks[0].kosul = {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\") == 1"};
yap("durum:~kapi_acik=1");
```

```baska
k.blocks[0].kosul = {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "kapi_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}], "ifade": ""};
yap("durum:~kapi_acik=1");
```

```ipucu
Kutunun altında turuncu bir yazı çıkıyorsa ifade okunamıyor demektir: tırnak, parantez ya da tek `=`.
```

```denetim
dene("kapi_acik 1 olunca kapı açılıyor", function (d) { d.is({ tur: "durum", hedef: "sunucu", anahtar: "kapi_acik", deger: 1 }); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), "Defterde kapi_acik 1 ama kapı kapalı. Koşulda sunucunun defterine bak: state(\"kapi_acik\", \"~\") == 1"); });
dene("Lamba da yanıyor", function (d) { d.is({ tur: "durum", hedef: "sunucu", anahtar: "kapi_acik", deger: 1 }); d.bekle(12); d.olsun(d.blok(1, 66, 6) === "lit_redstone_lamp", "Yayıcı sinyal vermiyor, lamba sönük."); });
dene("0 olunca kapanıyor", function (d) { d.is({ tur: "durum", hedef: "sunucu", anahtar: "kapi_acik", deger: 1 }); d.bekle(12); d.is({ tur: "durum", hedef: "sunucu", anahtar: "kapi_acik", deger: 0 }); d.bekle(12); d.olsun(!d.kapiAcik(0, 64, 6), "kapi_acik 0 iken kapı açık kaldı. Koşul değeri 1 ile karşılaştırmalı."); });
dene("Dünyada denedin", function (d) { d.olsun(d.yapti(/^durum:~kapi_acik=1$/), "Şimdi Durumlar'dan kapi_acik satırını 1 yap ve kapıya bak."); });
```

```yanlis
k.blocks[0].kosul = {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"@p\") == 1"};
yap("durum:~kapi_acik=1");
```

```yanlis
k.blocks[0].kosul = {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") = 1"};
yap("durum:~kapi_acik=1");
```

```yanlis
k.blocks[0].kosul = {"kip": "ifade", "bloklar": [], "ifade": "1"};
yap("durum:~kapi_acik=1");
```

## Şalter
bravo: Şalter kapıyı tanımıyor, kapı şalteri tanımıyor. Aralarında yalnız defter var.
bolumler: settings
ortam: {"kip":1,"kontrol":["blok:1","sol:1","kip"],"defterGoster":true,"konum":[1,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Her seferinde paneli açacak değiliz. Duvardaki tetikleyici bloğu şalter olacak: sağ tık açar, sol tık kapatır.

Tetikleyici listesinde bunun için hazır bir tür var: **Durum**. Script gerekmez.

| İşlem | Yaptığı |
| --- | --- |
| Ayarla | Satırı bu değer yapar |
| Ekle | Üstüne ekler; sayaç için |
| Kaldır | Satırı siler |

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Şalter", "sagYazi": "Şaltere sağ tık", "solYazi": "Şaltere sol tık", "x": 3, "y": 65, "z": 6, "sol": [], "sag": [], "carpisir": true}, {"id": "condition_model", "ad": "Muhafız heykeli", "x": -2, "y": 64, "z": 5, "yaw": 180, "siklik": 1, "modeller": [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "1"}}]}]}
```

```gorev
Sağ tık listesine `kapi_acik` = **1**, sol tık listesine `kapi_acik` = **0** koy. Hayatta kalma modunda ikisini de dene.
```

```adimlar
1. **Şalter düzenle**, **Sağ tıklamada olayı tetikle**, **+ Ekle**, **Durum**.
2. İşlem **Ayarla**, anahtar `kapi_acik`, değer `1`, hedef **Genel**.
3. Aynısını **Sol tıklamada** listesine yap, değer `0`.
4. **Kapat**, modu **Hayatta kalma** yap, sonra **Şaltere sağ tık** ve **Şaltere sol tık**.
```

```cozum
k.blocks[1].sag.push({"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "1", "hedef": "global"});
k.blocks[1].sol.push({"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "0", "hedef": "global"});
yap("blok:sag"); yap("blok:sol");
```

```ipucu
Kapı herkes için aynı kapıdır, o yüzden hedef **Genel**. **Özne** seçersen satır tıklayanın defterine yazılır ve yayıcı onu görmez.
```

```denetim
dene("Sağ tık kapıyı açıyor", function (d) { d.blokaTikla("sag", 1); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), d.durum("kapi_acik", false) !== null ? "Satır oyuncunun defterine yazıldı. Hedefi Genel yap." : d.durum("kapi_acik") === null ? "Sağ tık deftere kapi_acik yazmıyor." : "Satır yazıldı ama değeri 1 değil: " + d.durum("kapi_acik")); });
dene("Sol tık kapatıyor", function (d) { d.blokaTikla("sag", 1); d.bekle(12); d.blokaTikla("sol", 1); d.bekle(12); d.olsun(!d.kapiAcik(0, 64, 6), "Sol tıktan sonra kapı hâlâ açık. Sol tık listesine değeri 0 olan bir Durum ekle."); d.olsun(d.durum("kapi_acik") !== null || d.k.blocks[1].sol.length > 0, "Sol tık listesi boş."); });
dene("İki kez sağ tıklamak kapıyı bozmuyor", function (d) { d.blokaTikla("sag", 1); d.blokaTikla("sag", 1); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), "İkinci sağ tıkta kapi_acik " + d.durum("kapi_acik") + " oldu ve kapı kapandı. İşlem Ekle değil Ayarla olmalı."); });
dene("İkisini de denedin", function (d) { d.olsun(d.yapti(/^blok:sag/) && d.yapti(/^blok:sol/), "Modu Hayatta kalma yap, şaltere bir sağ bir sol tıkla."); });
```

```yanlis
k.blocks[1].sag.push({"tur": "state", "siklik": 1, "mod": "ekle", "anahtar": "kapi_acik", "deger": "1", "hedef": "global"});
k.blocks[1].sol.push({"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "0", "hedef": "global"});
yap("blok:sag"); yap("blok:sol");
```

```yanlis
k.blocks[1].sag.push({"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "1", "hedef": "subject"});
k.blocks[1].sol.push({"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "0", "hedef": "subject"});
yap("blok:sag"); yap("blok:sol");
```

## Muhafız heykeli
bravo: Listenin sırası bir kural: altta ve doğru olan kazanır.
bolumler: condition_models, settings
ortam: {"kip":1,"kontrol":["blok:2","blok:1","sol:1","kip"],"defterGoster":true,"konum":[1,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Kapıdaki muhafız bir NPC değil, bir **koşullu model** bloğu. İçinde görünüm listesi vardır; her görünümün bir koşulu olur. Mappet listeyi **yukarıdan aşağı** okur ve koşulu tutan **son** görünümü gösterir.

Listede tek görünüm var: kılıcı havada. Koşulu `1`. Bu "her zaman doğru" demektir. Boş bıraksaydık hiç görünmezdi.

Genel hal en üste, özel hal altına yazılır. Ters koyarsan genel hal özelin üstüne biner ve özel hiç görünmez.

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Şalter", "sagYazi": "Şaltere sağ tık", "solYazi": "Şaltere sol tık", "x": 3, "y": 65, "z": 6, "sol": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "0", "hedef": "global"}], "sag": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "1", "hedef": "global"}], "carpisir": true}, {"id": "condition_model", "ad": "Muhafız heykeli", "x": -2, "y": 64, "z": 5, "yaw": 180, "siklik": 1, "modeller": [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "1"}}]}]}
```

```gorev
İkinci bir görünüm ekle: kapı açıkken muhafız **kılıcını indirsin**.
```

```adimlar
1. **Muhafız heykeli düzenle**, **+ Model ekle**.
2. 2. modelin görünümü **Muhafız, kılıcı inik**.
3. Koşuluna bir **Durum** bloğu ekle: `kapi_acik`, `==`, `1`, hedef **Genel**. İstersen ifadeyle yaz.
4. **Kapat**, hayatta kalma moduna geç, şaltere sağ tıkla.
```

```cozum
k.blocks[2].modeller.push({"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_inik\"}", "kosul": {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "kapi_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}], "ifade": ""}});
yap("blok:sag");
```

```baska
k.blocks[2].modeller = [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\") == 0"}}, {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_inik\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}}];
yap("blok:sag");
```

```ipucu
Kılıç hiç inmiyorsa sıraya bak: `1` koşullu görünüm **üstte** olmalı. **Yukarı** ve **Aşağı** düğmeleri yerini değiştirir.
```

```denetim
dene("Kapı kapalıyken kılıç havada", function (d) { d.bekle(5); d.olsun(/kilic_havada/.test(d.gorunum(0)), d.gorunum(0) ? "Kapı kapalı ama kılıç inik." : "Kapı kapalıyken heykel hiç görünmüyor. Birinci görünümün koşulu 1 kalsın."); });
dene("Kapı açılınca kılıç iniyor", function (d) { d.blokaTikla("sag", 1); d.bekle(12); d.olsun(/kilic_inik/.test(d.gorunum(0)), d.k.blocks[2].modeller.length < 2 ? "Listede tek görünüm var. Bir model daha ekle." : /kilic_inik/.test(JSON.stringify(d.k.blocks[2].modeller)) ? "Kılıç inmedi. Sıra ters olabilir (özel görünüm altta olmalı) ya da koşulu tutmuyor." : "İkinci görünüm olarak kılıcı inik muhafızı seç."); });
dene("Kapanınca kılıç yine kalkıyor", function (d) { d.blokaTikla("sag", 1); d.bekle(12); d.blokaTikla("sol", 1); d.bekle(12); d.olsun(/kilic_havada/.test(d.gorunum(0)), "Kapı kapandı ama kılıç inik kaldı."); });
dene("Şalteri indirdin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Hayatta kalma modunda şaltere sağ tıkla ve heykele bak."); });
```

```yanlis
k.blocks[2].modeller.unshift({"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_inik\"}", "kosul": {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "kapi_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}], "ifade": ""}});
yap("blok:sag");
```

```yanlis
k.blocks[2].modeller.push({"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_inik\"}", "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}});
yap("blok:sag");
```

## Kimin defteri?

Her satırın bir sahibi var: ya sunucu ya da bir oyuncu. Kendine şunu sor: **iki oyuncu bunu aynı anda farklı görebilir mi?**

```gorev
Her satırı doğru deftere koy.
```

```tasi
- Köy kapısı açık mı => Sunucunun defteri :: Kapı dünyada bir tane. Herkes aynısını görür.
- Oyuncunun puanı => Oyuncunun defteri :: Herkesin puanı ayrı.
- Ejderha öldürüldü mü => Sunucunun defteri :: Bir kez olur, bütün sunucu için olur.
- Bugünkü ödülünü aldı mı => Oyuncunun defteri :: Biri alınca öbürünün hakkı bitmemeli.
- Yarışın bitmesine kaç saniye kaldı => Sunucunun defteri :: Bütün yarışçılar aynı saate bakar.
- Muhtarla daha önce konuştu mu => Oyuncunun defteri :: Muhtar her oyuncuyu ayrı tanır.
```

## Kapı değişince haber ver
bravo: Kapıyı kim, nasıl açarsa açsın haber gidiyor. Şaltere, komuta, panele ayrı ayrı kod yazmadın.
bolumler: settings, scripts
ortam: {"kip":0,"kontrol":["blok:1","sol:1","kip","sohbet"],"defterGoster":true,"konum":[1,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["stonebrick",3,66,6],["stonebrick",3,67,6],["stonebrick",4,64,6],["stonebrick",4,65,6],["stonebrick",4,66,6],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["stonebrick",5,65,6],["stonebrick",5,66,6],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Kapı şalterle, komutla ya da panelden açılabilir. Hepsine ayrı ayrı "haber ver" eklemek yerine **deftere** kulak ver. **Mappet: durum değişti** olayı herhangi bir satır değişince çalışır ve üç bilgi getirir:

```javascript
c.getValue("key")        // hangi satır
c.getValue("current")    // yeni değeri
c.getValue("previous")   // eski değeri
```

`haber` scripti hazır ama bir kusuru var: hangi satırın değiştiğine bakmıyor. Birinin puanı değişince bile "Kapı kapandı" diye duyuruyor.

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"kapi_acik\", \"~\") == 1"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Şalter", "sagYazi": "Şaltere sağ tık", "solYazi": "Şaltere sol tık", "x": 3, "y": 65, "z": 6, "sol": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "0", "hedef": "global"}], "sag": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "kapi_acik", "deger": "1", "hedef": "global"}], "carpisir": true}, {"id": "condition_model", "ad": "Muhafız heykeli", "x": -2, "y": 64, "z": 5, "yaw": 180, "siklik": 1, "modeller": [{"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_havada\"}", "kosul": {"kip": "ifade", "bloklar": [], "ifade": "1"}}, {"morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\",Pose:\"kilic_inik\"}", "kosul": {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "kapi_acik", "kiyas": "==", "deger": 1, "metin": "", "hedef": "global"}], "ifade": ""}}]}], "scripts": {"haber": "function main(c)\n{\n    if (c.getValue(\"current\") === 1)\n    {\n        duyur(c, \"§aKapı açıldı!\");\n    }\n    else\n    {\n        duyur(c, \"§cKapı kapandı.\");\n    }\n}\n\nfunction duyur(c, yazi)\n{\n    var hepsi = c.getServer().getAllPlayers();\n\n    for (var i = 0; i < hepsi.size(); i++)\n    {\n        hepsi.get(i).send(yazi);\n    }\n}\n"}}
```

```gorev
`haber` scriptini **Mappet: durum değişti** olayına bağla ve yalnız `kapi_acik` değişince konuşacak şekilde düzelt.
```

```adimlar
1. **Paneli aç**, **Sunucu ayarları**, **Mappet: durum değişti**. Tetikleyicilere **Script**, `haber` ekle.
2. **Scriptler**, `haber`: `main` fonksiyonunun en başına bir `if` koy. Satır `kapi_acik` değilse `return`.
3. **Kaydet**, **Kapat**. Şaltere tıkla, sonra sohbete `/mp state add @s puan 5` yaz: bu kez kimse konuşmamalı.
```

```cozum
k.settings = { state_changed: [{"tur": "script", "siklik": 1, "ad": "haber", "fonksiyon": "", "satirici": false, "kod": ""}] };
k.scripts.haber = "function main(c)\n{\n    if (c.getValue(\"key\") !== \"kapi_acik\")\n    {\n        return;\n    }\n\n    if (c.getValue(\"current\") === 1)\n    {\n        duyur(c, \"§aKapı açıldı!\");\n    }\n    else\n    {\n        duyur(c, \"§cKapı kapandı.\");\n    }\n}\n\nfunction duyur(c, yazi)\n{\n    var hepsi = c.getServer().getAllPlayers();\n\n    for (var i = 0; i < hepsi.size(); i++)\n    {\n        hepsi.get(i).send(yazi);\n    }\n}\n";
yap("blok:sag"); yap("komut:/mp state add @s puan 5");
```

```baska
k.settings = { state_changed: [{"tur": "script", "siklik": 1, "ad": "haber", "fonksiyon": "", "satirici": false, "kod": ""}] };
k.scripts.haber = "function main(c)\n{\n    if (c.getValue(\"key\") === \"kapi_acik\" && c.getValue(\"current\") === 1)\n    {\n        duyur(c, \"§aKapı açıldı!\");\n    }\n    else if (c.getValue(\"key\") === \"kapi_acik\")\n    {\n        duyur(c, \"§cKapı kapandı.\");\n    }\n}\n\nfunction duyur(c, yazi)\n{\n    var hepsi = c.getServer().getAllPlayers();\n\n    for (var i = 0; i < hepsi.size(); i++)\n    {\n        hepsi.get(i).send(yazi);\n    }\n}\n";
yap("blok:sag"); yap("komut:/mp state add @s puan 5");
```

```ipucu
`if (c.getValue("key") !== "kapi_acik")` ve içinde `return;`
```

```denetim
dene("Kapı açılınca herkes duyuyor", function (d) { var a = d.baskasi("Ayşe", 3, 64, 3); d.blokaTikla("sag", 1); d.olsun(d.gordu("açıldı"), ((d.k.settings || {}).state_changed || []).length ? "Olay bağlı ama kapı açılınca yazı gelmedi." : "haber scriptini Mappet: durum değişti olayına ekle."); d.olsun(d.gordu("açıldı", a), "Yazıyı yalnız tıklayan gördü."); });
dene("Kapanınca da duyuyor", function (d) { d.blokaTikla("sag", 1); d.temizle(); d.blokaTikla("sol", 1); d.olsun(d.gordu("kapandı"), "Kapı kapandı ama yazı gelmedi."); });
dene("Puan değişince kimse konuşmuyor", function (d) { d.is({ tur: "komut", yazi: "/mp state add @s puan 5" }); d.olsun(!d.gordu("kapı"), "Puan değişti, script kapıdan söz etti. key değerine bak."); });
dene("İkisini de denedin", function (d) { d.olsun(d.yapti(/^blok:sag/), "Şaltere tıkla."); d.olsun(d.yapti(/^komut:\/mp state (add|set)/), "Sohbete /mp state add @s puan 5 yaz."); });
```

```yanlis
k.settings = { state_changed: [{"tur": "script", "siklik": 1, "ad": "haber", "fonksiyon": "", "satirici": false, "kod": ""}] };
yap("blok:sag"); yap("komut:/mp state add @s puan 5");
```

```yanlis
k.scripts.haber = "function main(c)\n{\n    if (c.getValue(\"key\") !== \"kapi_acik\")\n    {\n        return;\n    }\n\n    if (c.getValue(\"current\") === 1)\n    {\n        duyur(c, \"§aKapı açıldı!\");\n    }\n    else\n    {\n        duyur(c, \"§cKapı kapandı.\");\n    }\n}\n\nfunction duyur(c, yazi)\n{\n    var hepsi = c.getServer().getAllPlayers();\n\n    for (var i = 0; i < hepsi.size(); i++)\n    {\n        hepsi.get(i).send(yazi);\n    }\n}\n";
yap("blok:sag"); yap("komut:/mp state add @s puan 5");
```

## Zor hali: üç şalterin sırası
bravo: Üç satır defterle bir bulmaca yaptın. Kapı, lamba ve heykel hiçbir şey bilmeden sana uydu.
bolumler: scripts, settings
ortam: {"kip":0,"kontrol":["blok:1","blok:2","blok:3"],"defterGoster":true,"konum":[2.5,-0.5],"bloklar":[["stonebrick",-6,64,6],["stonebrick",-6,65,6],["stonebrick",-6,66,6],["stonebrick",-6,67,6],["stonebrick",-6,68,6],["stonebrick",-5,64,6],["stonebrick",-5,65,6],["stonebrick",-5,66,6],["stonebrick",-5,67,6],["stonebrick",-4,64,6],["stonebrick",-4,65,6],["stonebrick",-4,66,6],["stonebrick",-4,67,6],["stonebrick",-4,68,6],["stonebrick",-3,64,6],["stonebrick",-3,65,6],["stonebrick",-3,66,6],["stonebrick",-3,67,6],["stonebrick",-2,64,6],["stonebrick",-2,65,6],["stonebrick",-2,66,6],["stonebrick",-2,67,6],["stonebrick",-2,68,6],["stonebrick",-1,64,6],["stonebrick",-1,65,6],["stonebrick",-1,66,6],["stonebrick",-1,67,6],["stonebrick",0,66,6],["stonebrick",0,67,6],["stonebrick",0,68,6],["stonebrick",1,64,6],["stonebrick",1,67,6],["stonebrick",2,64,6],["stonebrick",2,65,6],["stonebrick",2,66,6],["stonebrick",2,67,6],["stonebrick",2,68,6],["stonebrick",3,64,6],["wool",3,66,6,5],["stonebrick",3,67,6],["stonebrick",4,64,6],["wool",4,66,6,14],["stonebrick",4,67,6],["stonebrick",4,68,6],["stonebrick",5,64,6],["wool",5,66,6,11],["stonebrick",5,67,6],["stonebrick",6,64,6],["stonebrick",6,65,6],["stonebrick",6,66,6],["stonebrick",6,67,6],["stonebrick",6,68,6],["iron_door",0,64,6],["iron_door",0,65,6],["redstone_lamp",1,66,6],["stonebrick",-3,64,7],["stonebrick",3,64,7],["stonebrick",-3,65,7],["stonebrick",3,65,7],["stonebrick",-3,66,7],["stonebrick",3,66,7],["planks",-3,67,7],["planks",-2,67,7],["planks",-1,67,7],["planks",0,67,7],["planks",1,67,7],["planks",2,67,7],["planks",3,67,7],["stonebrick",-3,64,8],["stonebrick",3,64,8],["stonebrick",-3,65,8],["stonebrick",3,65,8],["stonebrick",-3,66,8],["stonebrick",3,66,8],["planks",-3,67,8],["planks",-2,67,8],["planks",-1,67,8],["planks",0,67,8],["planks",1,67,8],["planks",2,67,8],["planks",3,67,8],["stonebrick",-3,64,9],["stonebrick",3,64,9],["stonebrick",-3,65,9],["stonebrick",3,65,9],["stonebrick",-3,66,9],["stonebrick",3,66,9],["planks",-3,67,9],["planks",-2,67,9],["planks",-1,67,9],["planks",0,67,9],["planks",1,67,9],["planks",2,67,9],["planks",3,67,9],["stonebrick",-3,64,10],["stonebrick",3,64,10],["stonebrick",-3,65,10],["stonebrick",3,65,10],["stonebrick",-3,66,10],["stonebrick",3,66,10],["planks",-3,67,10],["planks",-2,67,10],["planks",-1,67,10],["planks",0,67,10],["planks",1,67,10],["planks",2,67,10],["planks",3,67,10],["stonebrick",-3,64,11],["stonebrick",3,64,11],["stonebrick",-3,65,11],["stonebrick",3,65,11],["stonebrick",-3,66,11],["stonebrick",3,66,11],["planks",-3,67,11],["planks",-2,67,11],["planks",-1,67,11],["planks",0,67,11],["planks",1,67,11],["planks",2,67,11],["planks",3,67,11],["stonebrick",-3,64,12],["stonebrick",-3,65,12],["stonebrick",-3,66,12],["stonebrick",-2,64,12],["stonebrick",-2,65,12],["stonebrick",-2,66,12],["stonebrick",-1,64,12],["stonebrick",-1,65,12],["stonebrick",-1,66,12],["stonebrick",0,64,12],["stonebrick",0,65,12],["stonebrick",0,66,12],["stonebrick",1,64,12],["stonebrick",1,65,12],["stonebrick",1,66,12],["stonebrick",2,64,12],["stonebrick",2,65,12],["stonebrick",2,66,12],["stonebrick",3,64,12],["stonebrick",3,65,12],["stonebrick",3,66,12],["gold_block",-1,64,11],["diamond_block",0,64,11],["gold_block",1,64,11],["glowstone",0,65,11],["glowstone",-2,66,8],["glowstone",2,66,8]]}

Kapı bu kez üç şalter istiyor ve **sırayla**: yeşil, kırmızı, mavi. Yanlış sırada basan baştan başlar.

Yayıcı hazır: `sira` 3 olunca kapıyı açıyor. Şalterler de bağlı; her biri `bas` fonksiyonunu kendi numarasıyla çağırıyor. Eksik olan `bas` fonksiyonunun içi.

Defterdeki `sira`, şimdiye kadar kaç şalterin doğru indirildiğidir. Hiç basılmadıysa 0'dır ve sıradaki doğru şalter 1 numaradır.

```kurulum
{"blocks": [{"id": "emitter", "ad": "Yayıcı", "x": 1, "y": 65, "z": 6, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "state(\"sira\", \"~\") == 3"}, "yaricap": 0, "siklik": 5, "kapat": false}, {"id": "trigger", "ad": "Yeşil", "sagYazi": "Yeşil şalter", "solYazi": "", "x": 3, "y": 65, "z": 6, "sol": [], "sag": [{"tur": "script", "siklik": 1, "ad": "salter", "fonksiyon": "yesil", "satirici": false, "kod": ""}], "carpisir": true}, {"id": "trigger", "ad": "Kırmızı", "sagYazi": "Kırmızı şalter", "solYazi": "", "x": 4, "y": 65, "z": 6, "sol": [], "sag": [{"tur": "script", "siklik": 1, "ad": "salter", "fonksiyon": "kirmizi", "satirici": false, "kod": ""}], "carpisir": true}, {"id": "trigger", "ad": "Mavi", "sagYazi": "Mavi şalter", "solYazi": "", "x": 5, "y": 65, "z": 6, "sol": [], "sag": [{"tur": "script", "siklik": 1, "ad": "salter", "fonksiyon": "mavi", "satirici": false, "kod": ""}], "carpisir": true}], "scripts": {"salter": "// Doğru sıra: yeşil, kırmızı, mavi\nfunction yesil(c)\n{\n    bas(c, 1);\n}\n\nfunction kirmizi(c)\n{\n    bas(c, 2);\n}\n\nfunction mavi(c)\n{\n    bas(c, 3);\n}\n\nfunction bas(c, no)\n{\n    var defter = c.getServer().getStates();\n    var sira = defter.getNumber(\"sira\");   // kaç şalter doğru indirildi\n\n    // Sıradaki doğru şalter mi? Değilse baştan başlasın.\n}\n"}}
```

```gorev
`bas` fonksiyonunu tamamla. Sonra şalterlere önce yanlış, sonra doğru sırayla bas.
```

```adimlar
1. **Paneli aç**, **Scriptler**, `salter`.
2. `bas` içinde karar ver: gelen `no` sıradaki numaraysa `sira` artık `no` olur, değilse 0.
3. **Kaydet**, **Kapat**, üç şalteri dene ve defterdeki `sira` satırını izle.
```

```cozum
k.scripts.salter = "// Doğru sıra: yeşil, kırmızı, mavi\nfunction yesil(c)\n{\n    bas(c, 1);\n}\n\nfunction kirmizi(c)\n{\n    bas(c, 2);\n}\n\nfunction mavi(c)\n{\n    bas(c, 3);\n}\n\nfunction bas(c, no)\n{\n    var defter = c.getServer().getStates();\n    var sira = defter.getNumber(\"sira\");   // kaç şalter doğru indirildi\n\n    if (no === sira + 1)\n    {\n        defter.setNumber(\"sira\", no);\n    }\n    else\n    {\n        defter.setNumber(\"sira\", 0);\n    }\n}\n";
yap("blok:sag");
```

```baska
k.scripts.salter = "// Doğru sıra: yeşil, kırmızı, mavi\nfunction yesil(c)\n{\n    bas(c, 1);\n}\n\nfunction kirmizi(c)\n{\n    bas(c, 2);\n}\n\nfunction mavi(c)\n{\n    bas(c, 3);\n}\n\nfunction bas(c, no)\n{\n    var defter = c.getServer().getStates();\n    var sira = defter.getNumber(\"sira\");   // kaç şalter doğru indirildi\n\n    defter.setNumber(\"sira\", no === sira + 1 ? no : no === 1 ? 1 : 0);\n}\n";
yap("blok:sag");
```

```ipucu
Sıradaki numara, `sira` değerinin bir fazlasıdır.
```

```ipucu
`if (no === sira + 1)` doğruysa `defter.setNumber("sira", no)`, değilse `defter.setNumber("sira", 0)`.
```

```denetim
dene("Yeşil, kırmızı, mavi açıyor", function (d) { d.blokaTikla("sag", 1); d.blokaTikla("sag", 2); d.blokaTikla("sag", 3); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), "Doğru sırayla basıldı, sira " + d.durum("sira") + " oldu ama kapı açılmadı. 3 olmalıydı."); });
dene("Yanlış sıra açmıyor", function (d) { d.blokaTikla("sag", 2); d.blokaTikla("sag", 1); d.blokaTikla("sag", 3); d.bekle(12); d.olsun(!d.kapiAcik(0, 64, 6), "Kırmızı, yeşil, mavi sırası da kapıyı açtı. Basılan sayıyı değil, sırayı denetle."); });
dene("Yanlışta baştan başlıyor", function (d) { d.blokaTikla("sag", 1); d.blokaTikla("sag", 3); d.blokaTikla("sag", 2); d.blokaTikla("sag", 3); d.bekle(12); d.olsun(!d.kapiAcik(0, 64, 6), "Yeşil, mavi, kırmızı, mavi basınca kapı açıldı. Yanlış basınca sira 0 olmalı."); });
dene("Hatadan sonra yeniden denenebiliyor", function (d) { d.blokaTikla("sag", 3); d.blokaTikla("sag", 1); d.blokaTikla("sag", 2); d.blokaTikla("sag", 3); d.bekle(12); d.olsun(d.kapiAcik(0, 64, 6), "Bir yanlıştan sonra doğru sıra kapıyı açmadı."); });
dene("Şalterlere bastın", function (d) { d.olsun(d.yapti(/^blok:sag/), "Paneli kapat ve şalterlere bas."); });
```

```yanlis
k.scripts.salter = "// Doğru sıra: yeşil, kırmızı, mavi\nfunction yesil(c)\n{\n    bas(c, 1);\n}\n\nfunction kirmizi(c)\n{\n    bas(c, 2);\n}\n\nfunction mavi(c)\n{\n    bas(c, 3);\n}\n\nfunction bas(c, no)\n{\n    var defter = c.getServer().getStates();\n    var sira = defter.getNumber(\"sira\");   // kaç şalter doğru indirildi\n\n    defter.setNumber(\"sira\", sira + 1);\n}\n";
yap("blok:sag");
```

```yanlis
k.scripts.salter = "// Doğru sıra: yeşil, kırmızı, mavi\nfunction yesil(c)\n{\n    bas(c, 1);\n}\n\nfunction kirmizi(c)\n{\n    bas(c, 2);\n}\n\nfunction mavi(c)\n{\n    bas(c, 3);\n}\n\nfunction bas(c, no)\n{\n    var defter = c.getServer().getStates();\n    var sira = defter.getNumber(\"sira\");   // kaç şalter doğru indirildi\n\n    if (no === sira + 1)\n    {\n        defter.setNumber(\"sira\", no);\n    }\n}\n";
yap("blok:sag");
```

## Kendi oyununda yap

```liste
- Yayıcıyı demir kapının yanına koyup koşulunu yazdım :: Yayıcı yanındaki altı bloğa güç verir. Uzaktaki kapıya kızıltaş tozuyla taşı.
- Durumu panelden, sonra komutla değiştirdim :: `/mp state set ~ kapi_acik 1`. Buradaki `~` sunucudur.
- Koşullu modele iki görünüm koyup sırasını değiştirdim :: Görünümü seçme ekranı Metamorph'undur; kendi skinini de kullanabilirsin. **Morph** dersinde ayrıntısı var.
- İkinci bir oyuncuyla heykele aynı anda baktım :: Koşullu model her oyuncuya ayrı hesaplanır. Hedefi Özne olan bir koşulla iki kişi iki farklı heykel görür.
- Özel işlev bloğunu denedim :: `/give @p mappet:custom_functionality`. Bölge, tetikleyici, yayıcı ve koşullu modeli tek blokta toplar; küçük yerde dört blok koymaktan kurtarır.
```

## Son

- Durum, dünyadaki şeyleri birbirine bağlayan ortak defterdir: yazan ile okuyan birbirini tanımaz.
- Yayıcı koşulu doğruyken kızıltaş sinyali verir. Boş koşul: hiç vermez.
- Koşullu modelde genel görünüm üstte, özel görünüm altta durur; koşulu tutan son satır kazanır.
- Herkes aynısını görecekse sunucunun, kişiye özelse oyuncunun defteri.
- `state_changed` her satır için çalışır; ilk iş `key` değerine bakmaktır.
