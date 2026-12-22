# Koşul: kod yazmadan "eğer"
slug: kosul-kur
seviye: orta
bolum: Bölge ve koşul
sure: 7
simge: torch
ozet: Meşalesi olmayanı madene sokma. Şartı bloklarla kur, sonra tek satırda yaz.
hedef: Bir şeyin ne zaman çalışacağını kod yazmadan söyleyeceksin: eldeki eşyaya, saate ya da puana göre.

Kodda `if` yazarak "eğer" dersin. Mappet'in panellerinde aynı işi **koşul** yapar. Bölgede, yayıcıda, koşullu modelde, diyalogda, görev zincirinde, üretim masasında hep aynı koşul kutusu çıkar; burada öğrendiğin her yerde geçer.

Önünde eski bir maden var. Karanlık, içeride ne olduğu belli değil. Kimin girebileceğine sen karar vereceksin.

## Meşalesiz giremezsin
bravo: Meşalesi olmayan görünmez bir duvara çarpıyor. Kapı koymadın, kod yazmadın.
bolumler: regions, scripts
ortam: {"kip":1,"kontrol":["yuru","blok:0","el"],"yerler":[["Madene yürü",0.5,10.5],["Geri dön",0.5,0.5]],"esyalar":[null,"torch"],"bloklar":[["stone",-7,64,7],["stone",-7,64,8],["stone",-7,64,10],["stone",-7,64,11],["stone",-7,64,13],["stone",-7,64,14],["stone",-6,64,6],["coal_ore",-6,65,6],["stone",-6,64,7],["stone",-6,65,7],["stone",-6,64,8],["stone",-6,65,8],["stone",-6,64,9],["stone",-6,65,9],["cobblestone",-6,64,10],["stone",-6,65,10],["stone",-6,64,11],["stone",-6,65,11],["stone",-6,64,12],["cobblestone",-6,65,12],["coal_ore",-6,64,13],["stone",-6,65,13],["stone",-6,64,14],["stone",-6,65,14],["stone",-5,64,6],["cobblestone",-5,65,6],["stone",-5,66,6],["stone",-5,64,7],["stone",-5,65,7],["stone",-5,66,7],["stone",-5,64,8],["stone",-5,65,8],["cobblestone",-5,66,8],["coal_ore",-5,64,9],["stone",-5,65,9],["stone",-5,66,9],["stone",-5,64,10],["stone",-5,65,10],["stone",-5,66,10],["stone",-5,64,11],["stone",-5,65,11],["stone",-5,66,11],["stone",-5,64,12],["stone",-5,65,12],["stone",-5,66,12],["stone",-5,64,13],["stone",-5,65,13],["stone",-5,66,13],["stone",-5,64,14],["stone",-5,65,14],["stone",-5,66,14],["stone",-4,64,6],["stone",-4,65,6],["stone",-4,66,6],["stone",-4,67,6],["stone",-4,64,7],["stone",-4,65,7],["stone",-4,66,7],["coal_ore",-4,67,7],["stone",-4,64,8],["stone",-4,65,8],["stone",-4,66,8],["stone",-4,67,8],["cobblestone",-4,64,9],["stone",-4,65,9],["stone",-4,66,9],["stone",-4,67,9],["stone",-4,64,10],["stone",-4,65,10],["stone",-4,66,10],["stone",-4,67,10],["stone",-4,64,11],["cobblestone",-4,65,11],["stone",-4,66,11],["stone",-4,67,11],["stone",-4,64,12],["stone",-4,65,12],["stone",-4,66,12],["stone",-4,67,12],["stone",-4,64,13],["stone",-4,65,13],["cobblestone",-4,66,13],["stone",-4,67,13],["stone",-4,64,14],["stone",-4,65,14],["coal_ore",-4,66,14],["stone",-4,67,14],["stone",-3,64,6],["stone",-3,65,6],["stone",-3,66,6],["stone",-3,67,6],["stone",-3,68,6],["stone",-3,64,7],["stone",-3,65,7],["cobblestone",-3,66,7],["stone",-3,67,7],["stone",-3,68,7],["stone",-3,64,8],["stone",-3,65,8],["stone",-3,66,8],["stone",-3,67,8],["stone",-3,68,8],["stone",-3,64,9],["stone",-3,65,9],["stone",-3,66,9],["cobblestone",-3,67,9],["stone",-3,68,9],["stone",-3,64,10],["stone",-3,65,10],["coal_ore",-3,66,10],["stone",-3,67,10],["stone",-3,68,10],["stone",-3,64,11],["stone",-3,65,11],["stone",-3,66,11],["stone",-3,67,11],["cobblestone",-3,68,11],["stone",-3,64,12],["stone",-3,65,12],["stone",-3,66,12],["stone",-3,67,12],["stone",-3,68,12],["stone",-3,64,13],["stone",-3,65,13],["stone",-3,66,13],["stone",-3,67,13],["stone",-3,68,13],["cobblestone",-3,64,14],["stone",-3,65,14],["stone",-3,66,14],["stone",-3,67,14],["stone",-3,68,14],["stone",-2,64,6],["stone",-2,65,6],["coal_ore",-2,66,6],["stone",-2,67,6],["stone",-2,68,6],["stone",-2,64,7],["stone",-2,65,7],["stone",-2,66,7],["stone",-2,67,7],["stone",-2,68,7],["cobblestone",-2,64,8],["stone",-2,65,8],["stone",-2,66,8],["stone",-2,67,8],["stone",-2,68,8],["stone",-2,64,9],["stone",-2,65,9],["stone",-2,66,9],["stone",-2,67,9],["stone",-2,68,9],["stone",-2,64,10],["cobblestone",-2,65,10],["stone",-2,66,10],["stone",-2,67,10],["stone",-2,68,10],["stone",-2,64,11],["stone",-2,65,11],["stone",-2,66,11],["stone",-2,67,11],["stone",-2,68,11],["stone",-2,64,12],["stone",-2,65,12],["cobblestone",-2,66,12],["stone",-2,67,12],["stone",-2,68,12],["stone",-2,64,13],["coal_ore",-2,65,13],["stone",-2,66,13],["stone",-2,67,13],["stone",-2,68,13],["stone",-2,64,14],["stone",-2,65,14],["stone",-2,66,14],["cobblestone",-2,67,14],["stone",-2,68,14],["stone",-1,67,6],["stone",-1,68,6],["stone",-1,67,7],["stone",-1,68,7],["cobblestone",-1,67,8],["stone",-1,68,8],["stone",-1,67,9],["stone",-1,68,9],["stone",-1,67,10],["cobblestone",-1,68,10],["stone",-1,67,11],["coal_ore",-1,68,11],["stone",-1,67,12],["stone",-1,68,12],["stone",-1,67,13],["stone",-1,68,13],["stone",-1,64,14],["stone",-1,65,14],["stone",-1,66,14],["stone",-1,67,14],["stone",-1,68,14],["stone",0,67,6],["stone",0,68,6],["stone",0,67,7],["coal_ore",0,68,7],["stone",0,67,8],["stone",0,68,8],["stone",0,67,9],["stone",0,68,9],["stone",0,67,10],["stone",0,68,10],["stone",0,67,11],["stone",0,68,11],["stone",0,67,12],["stone",0,68,12],["cobblestone",0,67,13],["stone",0,68,13],["stone",0,64,14],["diamond_ore",0,65,14],["stone",0,66,14],["coal_ore",0,67,14],["stone",0,68,14],["stone",1,67,6],["stone",1,68,6],["cobblestone",1,67,7],["stone",1,68,7],["stone",1,67,8],["stone",1,68,8],["stone",1,67,9],["cobblestone",1,68,9],["coal_ore",1,67,10],["stone",1,68,10],["stone",1,67,11],["stone",1,68,11],["stone",1,67,12],["stone",1,68,12],["stone",1,67,13],["stone",1,68,13],["diamond_ore",1,64,14],["cobblestone",1,65,14],["stone",1,66,14],["stone",1,67,14],["stone",1,68,14],["cobblestone",2,64,6],["stone",2,65,6],["stone",2,66,6],["coal_ore",2,67,6],["stone",2,68,6],["stone",2,64,7],["stone",2,65,7],["stone",2,66,7],["stone",2,67,7],["stone",2,68,7],["stone",2,64,8],["cobblestone",2,65,8],["stone",2,66,8],["stone",2,67,8],["stone",2,68,8],["stone",2,64,9],["stone",2,65,9],["stone",2,66,9],["stone",2,67,9],["stone",2,68,9],["stone",2,64,10],["stone",2,65,10],["cobblestone",2,66,10],["stone",2,67,10],["stone",2,68,10],["stone",2,64,11],["stone",2,65,11],["stone",2,66,11],["stone",2,67,11],["stone",2,68,11],["stone",2,64,12],["stone",2,65,12],["stone",2,66,12],["cobblestone",2,67,12],["stone",2,68,12],["stone",2,64,13],["stone",2,65,13],["coal_ore",2,66,13],["stone",2,67,13],["stone",2,68,13],["stone",2,64,14],["stone",2,65,14],["stone",2,66,14],["stone",2,67,14],["cobblestone",2,68,14],["stone",3,64,6],["stone",3,65,6],["stone",3,66,6],["cobblestone",3,67,6],["stone",3,68,6],["stone",3,64,7],["stone",3,65,7],["stone",3,66,7],["stone",3,67,7],["stone",3,68,7],["stone",3,64,8],["stone",3,65,8],["stone",3,66,8],["stone",3,67,8],["cobblestone",3,68,8],["stone",3,64,9],["stone",3,65,9],["coal_ore",3,66,9],["stone",3,67,9],["stone",3,68,9],["stone",3,64,10],["stone",3,65,10],["stone",3,66,10],["stone",3,67,10],["stone",3,68,10],["cobblestone",3,64,11],["stone",3,65,11],["stone",3,66,11],["stone",3,67,11],["stone",3,68,11],["stone",3,64,12],["stone",3,65,12],["stone",3,66,12],["stone",3,67,12],["stone",3,68,12],["stone",3,64,13],["cobblestone",3,65,13],["stone",3,66,13],["stone",3,67,13],["stone",3,68,13],["stone",3,64,14],["stone",3,65,14],["stone",3,66,14],["stone",3,67,14],["stone",3,68,14],["stone",4,64,6],["stone",4,65,6],["stone",4,66,6],["stone",4,67,6],["stone",4,64,7],["cobblestone",4,65,7],["stone",4,66,7],["stone",4,67,7],["stone",4,64,8],["stone",4,65,8],["stone",4,66,8],["stone",4,67,8],["stone",4,64,9],["stone",4,65,9],["cobblestone",4,66,9],["stone",4,67,9],["stone",4,64,10],["stone",4,65,10],["stone",4,66,10],["stone",4,67,10],["stone",4,64,11],["stone",4,65,11],["stone",4,66,11],["cobblestone",4,67,11],["stone",4,64,12],["coal_ore",4,65,12],["stone",4,66,12],["stone",4,67,12],["stone",4,64,13],["stone",4,65,13],["stone",4,66,13],["stone",4,67,13],["stone",4,64,14],["stone",4,65,14],["stone",4,66,14],["stone",4,67,14],["stone",5,64,6],["stone",5,65,6],["stone",5,66,6],["stone",5,64,7],["stone",5,65,7],["stone",5,66,7],["stone",5,64,8],["coal_ore",5,65,8],["stone",5,66,8],["stone",5,64,9],["stone",5,65,9],["stone",5,66,9],["cobblestone",5,64,10],["stone",5,65,10],["stone",5,66,10],["stone",5,64,11],["stone",5,65,11],["stone",5,66,11],["stone",5,64,12],["cobblestone",5,65,12],["stone",5,66,12],["stone",5,64,13],["stone",5,65,13],["stone",5,66,13],["stone",5,64,14],["stone",5,65,14],["cobblestone",5,66,14],["stone",6,64,6],["cobblestone",6,65,6],["stone",6,64,7],["stone",6,65,7],["stone",6,64,8],["stone",6,65,8],["stone",6,64,9],["stone",6,65,9],["stone",6,64,10],["stone",6,65,10],["coal_ore",6,64,11],["stone",6,65,11],["stone",6,64,12],["stone",6,65,12],["stone",6,64,13],["stone",6,65,13],["stone",6,64,14],["stone",6,65,14],["coal_ore",7,64,7],["stone",7,64,8],["stone",7,64,10],["stone",7,64,11],["stone",7,64,13],["stone",7,64,14],["log",-2,64,5],["log",-2,65,5],["log",-2,66,5],["log",2,64,5],["log",2,65,5],["log",2,66,5],["planks",-2,67,5],["planks",-1,67,5],["planks",0,67,5],["planks",1,67,5],["planks",2,67,5]]}

Maden girişinde bir bölge var. İki ayarı birlikte çalışır:

- **Oyuncular için geçilebilir** kapalı. Yani bölge gerektiğinde duvar olur.
- **Etkin** koşulu tutarsa bölge açıktır: oyuncu girer, giriş tetikleyicisi çalışır. Tutmazsa oyuncu **geri itilir**.

Etkin boşsa koşul yok demektir ve bölge herkese açıktır. Şu an öyle.

```kurulum
{"scripts": {"maden": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitleDurations(5, 30, 10);\n    p.sendTitle(\"§8Eski Maden\");\n}\n"}, "blocks": [{"id": "region", "ad": "Maden", "x": 0, "y": 64, "z": 10, "gecilir": false, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "maden", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0.5, "bx": 2, "by": 2, "bz": 3.5}]}]}
```

```gorev
Etkin koşuluna **elinde meşale** şartını koy. Sonra önce eli boş, sonra meşaleyle madene yürü.
```

```adimlar
1. **Maden düzenle**, **Etkin** satırında **Koşulu düzenle...**
2. **+ Ekle**, **Eşya**. Eşya kutusundan **Meşale**'yi seç, **Nerede** kutusu **Elde (eller)** kalsın.
3. **Tamam**, **Kapat**. **Elinde: Boş** iken **Madene yürü**: geri itilmelisin.
4. **Elinde** kutusundan **Meşale** seç, yeniden yürü.
```

```cozum
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

```ipucu
Geri itilmiyorsan elinde zaten meşale vardır ya da koşul listesi boştur.
```

```denetim
dene("Eli boş oyuncu giremiyor", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Eli boş oyuncu içeri girdi. Etkin koşuluna Eşya bloğu ekle, meşaleyi seç."); });
dene("Elinde meşale olan giriyor", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Elinde meşale olan oyuncu da giremiyor. Eşya meşale, yer Elde olmalı."); }, {"elde":"torch"});
dene("Meşale çantadaysa sayılmıyor", function (d) { d.ortam.ben._.secili = 2; d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Meşale yalnızca çantasında olan oyuncu girdi. Nerede kutusunu Elde yap."); }, { esyalar: [null, "torch"] });
dene("İkisini de denedin", function (d) { d.olsun(d.yapti(/^bolge:itti:0/), "Eli boşken madene yürü ve duvara çarp."); d.olsun(d.yapti(/^bolge:gir:0/), "Şimdi eline meşaleyi al ve yeniden yürü."); });
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "inventory", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": true, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

## Tam tersi: değil
bravo: Aynı blok, tek işaret. Şart tersine döndü.
bolumler: regions, scripts
ortam: {"kip":1,"kontrol":["yuru","blok:0","el"],"yerler":[["Madene yürü",0.5,10.5],["Geri dön",0.5,0.5]],"esyalar":["torch",null],"bloklar":[["stone",-7,64,7],["stone",-7,64,8],["stone",-7,64,10],["stone",-7,64,11],["stone",-7,64,13],["stone",-7,64,14],["stone",-6,64,6],["coal_ore",-6,65,6],["stone",-6,64,7],["stone",-6,65,7],["stone",-6,64,8],["stone",-6,65,8],["stone",-6,64,9],["stone",-6,65,9],["cobblestone",-6,64,10],["stone",-6,65,10],["stone",-6,64,11],["stone",-6,65,11],["stone",-6,64,12],["cobblestone",-6,65,12],["coal_ore",-6,64,13],["stone",-6,65,13],["stone",-6,64,14],["stone",-6,65,14],["stone",-5,64,6],["cobblestone",-5,65,6],["stone",-5,66,6],["stone",-5,64,7],["stone",-5,65,7],["stone",-5,66,7],["stone",-5,64,8],["stone",-5,65,8],["cobblestone",-5,66,8],["coal_ore",-5,64,9],["stone",-5,65,9],["stone",-5,66,9],["stone",-5,64,10],["stone",-5,65,10],["stone",-5,66,10],["stone",-5,64,11],["stone",-5,65,11],["stone",-5,66,11],["stone",-5,64,12],["stone",-5,65,12],["stone",-5,66,12],["stone",-5,64,13],["stone",-5,65,13],["stone",-5,66,13],["stone",-5,64,14],["stone",-5,65,14],["stone",-5,66,14],["stone",-4,64,6],["stone",-4,65,6],["stone",-4,66,6],["stone",-4,67,6],["stone",-4,64,7],["stone",-4,65,7],["stone",-4,66,7],["coal_ore",-4,67,7],["stone",-4,64,8],["stone",-4,65,8],["stone",-4,66,8],["stone",-4,67,8],["cobblestone",-4,64,9],["stone",-4,65,9],["stone",-4,66,9],["stone",-4,67,9],["stone",-4,64,10],["stone",-4,65,10],["stone",-4,66,10],["stone",-4,67,10],["stone",-4,64,11],["cobblestone",-4,65,11],["stone",-4,66,11],["stone",-4,67,11],["stone",-4,64,12],["stone",-4,65,12],["stone",-4,66,12],["stone",-4,67,12],["stone",-4,64,13],["stone",-4,65,13],["cobblestone",-4,66,13],["stone",-4,67,13],["stone",-4,64,14],["stone",-4,65,14],["coal_ore",-4,66,14],["stone",-4,67,14],["stone",-3,64,6],["stone",-3,65,6],["stone",-3,66,6],["stone",-3,67,6],["stone",-3,68,6],["stone",-3,64,7],["stone",-3,65,7],["cobblestone",-3,66,7],["stone",-3,67,7],["stone",-3,68,7],["stone",-3,64,8],["stone",-3,65,8],["stone",-3,66,8],["stone",-3,67,8],["stone",-3,68,8],["stone",-3,64,9],["stone",-3,65,9],["stone",-3,66,9],["cobblestone",-3,67,9],["stone",-3,68,9],["stone",-3,64,10],["stone",-3,65,10],["coal_ore",-3,66,10],["stone",-3,67,10],["stone",-3,68,10],["stone",-3,64,11],["stone",-3,65,11],["stone",-3,66,11],["stone",-3,67,11],["cobblestone",-3,68,11],["stone",-3,64,12],["stone",-3,65,12],["stone",-3,66,12],["stone",-3,67,12],["stone",-3,68,12],["stone",-3,64,13],["stone",-3,65,13],["stone",-3,66,13],["stone",-3,67,13],["stone",-3,68,13],["cobblestone",-3,64,14],["stone",-3,65,14],["stone",-3,66,14],["stone",-3,67,14],["stone",-3,68,14],["stone",-2,64,6],["stone",-2,65,6],["coal_ore",-2,66,6],["stone",-2,67,6],["stone",-2,68,6],["stone",-2,64,7],["stone",-2,65,7],["stone",-2,66,7],["stone",-2,67,7],["stone",-2,68,7],["cobblestone",-2,64,8],["stone",-2,65,8],["stone",-2,66,8],["stone",-2,67,8],["stone",-2,68,8],["stone",-2,64,9],["stone",-2,65,9],["stone",-2,66,9],["stone",-2,67,9],["stone",-2,68,9],["stone",-2,64,10],["cobblestone",-2,65,10],["stone",-2,66,10],["stone",-2,67,10],["stone",-2,68,10],["stone",-2,64,11],["stone",-2,65,11],["stone",-2,66,11],["stone",-2,67,11],["stone",-2,68,11],["stone",-2,64,12],["stone",-2,65,12],["cobblestone",-2,66,12],["stone",-2,67,12],["stone",-2,68,12],["stone",-2,64,13],["coal_ore",-2,65,13],["stone",-2,66,13],["stone",-2,67,13],["stone",-2,68,13],["stone",-2,64,14],["stone",-2,65,14],["stone",-2,66,14],["cobblestone",-2,67,14],["stone",-2,68,14],["stone",-1,67,6],["stone",-1,68,6],["stone",-1,67,7],["stone",-1,68,7],["cobblestone",-1,67,8],["stone",-1,68,8],["stone",-1,67,9],["stone",-1,68,9],["stone",-1,67,10],["cobblestone",-1,68,10],["stone",-1,67,11],["coal_ore",-1,68,11],["stone",-1,67,12],["stone",-1,68,12],["stone",-1,67,13],["stone",-1,68,13],["stone",-1,64,14],["stone",-1,65,14],["stone",-1,66,14],["stone",-1,67,14],["stone",-1,68,14],["stone",0,67,6],["stone",0,68,6],["stone",0,67,7],["coal_ore",0,68,7],["stone",0,67,8],["stone",0,68,8],["stone",0,67,9],["stone",0,68,9],["stone",0,67,10],["stone",0,68,10],["stone",0,67,11],["stone",0,68,11],["stone",0,67,12],["stone",0,68,12],["cobblestone",0,67,13],["stone",0,68,13],["stone",0,64,14],["diamond_ore",0,65,14],["stone",0,66,14],["coal_ore",0,67,14],["stone",0,68,14],["stone",1,67,6],["stone",1,68,6],["cobblestone",1,67,7],["stone",1,68,7],["stone",1,67,8],["stone",1,68,8],["stone",1,67,9],["cobblestone",1,68,9],["coal_ore",1,67,10],["stone",1,68,10],["stone",1,67,11],["stone",1,68,11],["stone",1,67,12],["stone",1,68,12],["stone",1,67,13],["stone",1,68,13],["diamond_ore",1,64,14],["cobblestone",1,65,14],["stone",1,66,14],["stone",1,67,14],["stone",1,68,14],["cobblestone",2,64,6],["stone",2,65,6],["stone",2,66,6],["coal_ore",2,67,6],["stone",2,68,6],["stone",2,64,7],["stone",2,65,7],["stone",2,66,7],["stone",2,67,7],["stone",2,68,7],["stone",2,64,8],["cobblestone",2,65,8],["stone",2,66,8],["stone",2,67,8],["stone",2,68,8],["stone",2,64,9],["stone",2,65,9],["stone",2,66,9],["stone",2,67,9],["stone",2,68,9],["stone",2,64,10],["stone",2,65,10],["cobblestone",2,66,10],["stone",2,67,10],["stone",2,68,10],["stone",2,64,11],["stone",2,65,11],["stone",2,66,11],["stone",2,67,11],["stone",2,68,11],["stone",2,64,12],["stone",2,65,12],["stone",2,66,12],["cobblestone",2,67,12],["stone",2,68,12],["stone",2,64,13],["stone",2,65,13],["coal_ore",2,66,13],["stone",2,67,13],["stone",2,68,13],["stone",2,64,14],["stone",2,65,14],["stone",2,66,14],["stone",2,67,14],["cobblestone",2,68,14],["stone",3,64,6],["stone",3,65,6],["stone",3,66,6],["cobblestone",3,67,6],["stone",3,68,6],["stone",3,64,7],["stone",3,65,7],["stone",3,66,7],["stone",3,67,7],["stone",3,68,7],["stone",3,64,8],["stone",3,65,8],["stone",3,66,8],["stone",3,67,8],["cobblestone",3,68,8],["stone",3,64,9],["stone",3,65,9],["coal_ore",3,66,9],["stone",3,67,9],["stone",3,68,9],["stone",3,64,10],["stone",3,65,10],["stone",3,66,10],["stone",3,67,10],["stone",3,68,10],["cobblestone",3,64,11],["stone",3,65,11],["stone",3,66,11],["stone",3,67,11],["stone",3,68,11],["stone",3,64,12],["stone",3,65,12],["stone",3,66,12],["stone",3,67,12],["stone",3,68,12],["stone",3,64,13],["cobblestone",3,65,13],["stone",3,66,13],["stone",3,67,13],["stone",3,68,13],["stone",3,64,14],["stone",3,65,14],["stone",3,66,14],["stone",3,67,14],["stone",3,68,14],["stone",4,64,6],["stone",4,65,6],["stone",4,66,6],["stone",4,67,6],["stone",4,64,7],["cobblestone",4,65,7],["stone",4,66,7],["stone",4,67,7],["stone",4,64,8],["stone",4,65,8],["stone",4,66,8],["stone",4,67,8],["stone",4,64,9],["stone",4,65,9],["cobblestone",4,66,9],["stone",4,67,9],["stone",4,64,10],["stone",4,65,10],["stone",4,66,10],["stone",4,67,10],["stone",4,64,11],["stone",4,65,11],["stone",4,66,11],["cobblestone",4,67,11],["stone",4,64,12],["coal_ore",4,65,12],["stone",4,66,12],["stone",4,67,12],["stone",4,64,13],["stone",4,65,13],["stone",4,66,13],["stone",4,67,13],["stone",4,64,14],["stone",4,65,14],["stone",4,66,14],["stone",4,67,14],["stone",5,64,6],["stone",5,65,6],["stone",5,66,6],["stone",5,64,7],["stone",5,65,7],["stone",5,66,7],["stone",5,64,8],["coal_ore",5,65,8],["stone",5,66,8],["stone",5,64,9],["stone",5,65,9],["stone",5,66,9],["cobblestone",5,64,10],["stone",5,65,10],["stone",5,66,10],["stone",5,64,11],["stone",5,65,11],["stone",5,66,11],["stone",5,64,12],["cobblestone",5,65,12],["stone",5,66,12],["stone",5,64,13],["stone",5,65,13],["stone",5,66,13],["stone",5,64,14],["stone",5,65,14],["cobblestone",5,66,14],["stone",6,64,6],["cobblestone",6,65,6],["stone",6,64,7],["stone",6,65,7],["stone",6,64,8],["stone",6,65,8],["stone",6,64,9],["stone",6,65,9],["stone",6,64,10],["stone",6,65,10],["coal_ore",6,64,11],["stone",6,65,11],["stone",6,64,12],["stone",6,65,12],["stone",6,64,13],["stone",6,65,13],["stone",6,64,14],["stone",6,65,14],["coal_ore",7,64,7],["stone",7,64,8],["stone",7,64,10],["stone",7,64,11],["stone",7,64,13],["stone",7,64,14],["log",-2,64,5],["log",-2,65,5],["log",-2,66,5],["log",2,64,5],["log",2,65,5],["log",2,66,5],["planks",-2,67,5],["planks",-1,67,5],["planks",0,67,5],["planks",1,67,5],["planks",2,67,5]]}

Yeni bir bilgi geldi: madenin dibinde yarasalar uyuyor. Işık görürlerse uyanırlar. Şimdi tam tersi lazım: **elinde meşale olmayan** girebilsin.

"Meşale olmayan" diye bir blok yok ve gerekmiyor. Her koşul bloğunda **Değil** kutusu vardır; işaretlersen sonuç tersine çevrilir. Koddaki `!` işaretidir.

```kurulum
{"scripts": {"maden": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitleDurations(5, 30, 10);\n    p.sendTitle(\"§8Eski Maden\");\n}\n"}, "blocks": [{"id": "region", "ad": "Maden", "x": 0, "y": 64, "z": 10, "gecilir": false, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "maden", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0.5, "bx": 2, "by": 2, "bz": 3.5}]}]}
```

```gorev
Bloğu silmeden, **Değil** kutusuyla şartı tersine çevir. İki durumu da dene.
```

```adimlar
1. **Maden düzenle**, **Koşulu düzenle...**, listedeki eşya bloğunu seç.
2. **Değil: sonucu tersine çevir** kutusunu işaretle.
3. **Tamam**, **Kapat**, meşaleyle yürü, sonra elini boşaltıp yeniden yürü.
```

```cozum
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": true, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

```ipucu
Listede bloğun adı değişince doğru yaptığını anlarsın: "değil: Meşale tutuyor".
```

```denetim
dene("Eli boş oyuncu giriyor", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Eli boş oyuncu hâlâ giremiyor. Değil kutusunu işaretle."); }, {"esyalar":[]});
dene("Meşaleli oyuncu giremiyor", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Meşaleli oyuncu girdi ve yarasalar uyandı. Koşul listesi boş kalmasın."); }, {"elde":"torch"});
dene("İkisini de denedin", function (d) { d.olsun(d.yapti(/^bolge:itti:0/) && d.yapti(/^bolge:gir:0/), "Bir kez meşaleyle, bir kez eli boş yürü."); });
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

## Ve mi, veya mı?
bravo: Dört durumun dördü de doğru. Şartı kurmadan önce cümlesini söylemek bu yüzden işe yarıyor.
bolumler: regions, scripts
ortam: {"kip":1,"kontrol":["yuru","blok:0","el","gece"],"yerler":[["Madene yürü",0.5,10.5],["Geri dön",0.5,0.5]],"esyalar":[null,"torch"],"bloklar":[["stone",-7,64,7],["stone",-7,64,8],["stone",-7,64,10],["stone",-7,64,11],["stone",-7,64,13],["stone",-7,64,14],["stone",-6,64,6],["coal_ore",-6,65,6],["stone",-6,64,7],["stone",-6,65,7],["stone",-6,64,8],["stone",-6,65,8],["stone",-6,64,9],["stone",-6,65,9],["cobblestone",-6,64,10],["stone",-6,65,10],["stone",-6,64,11],["stone",-6,65,11],["stone",-6,64,12],["cobblestone",-6,65,12],["coal_ore",-6,64,13],["stone",-6,65,13],["stone",-6,64,14],["stone",-6,65,14],["stone",-5,64,6],["cobblestone",-5,65,6],["stone",-5,66,6],["stone",-5,64,7],["stone",-5,65,7],["stone",-5,66,7],["stone",-5,64,8],["stone",-5,65,8],["cobblestone",-5,66,8],["coal_ore",-5,64,9],["stone",-5,65,9],["stone",-5,66,9],["stone",-5,64,10],["stone",-5,65,10],["stone",-5,66,10],["stone",-5,64,11],["stone",-5,65,11],["stone",-5,66,11],["stone",-5,64,12],["stone",-5,65,12],["stone",-5,66,12],["stone",-5,64,13],["stone",-5,65,13],["stone",-5,66,13],["stone",-5,64,14],["stone",-5,65,14],["stone",-5,66,14],["stone",-4,64,6],["stone",-4,65,6],["stone",-4,66,6],["stone",-4,67,6],["stone",-4,64,7],["stone",-4,65,7],["stone",-4,66,7],["coal_ore",-4,67,7],["stone",-4,64,8],["stone",-4,65,8],["stone",-4,66,8],["stone",-4,67,8],["cobblestone",-4,64,9],["stone",-4,65,9],["stone",-4,66,9],["stone",-4,67,9],["stone",-4,64,10],["stone",-4,65,10],["stone",-4,66,10],["stone",-4,67,10],["stone",-4,64,11],["cobblestone",-4,65,11],["stone",-4,66,11],["stone",-4,67,11],["stone",-4,64,12],["stone",-4,65,12],["stone",-4,66,12],["stone",-4,67,12],["stone",-4,64,13],["stone",-4,65,13],["cobblestone",-4,66,13],["stone",-4,67,13],["stone",-4,64,14],["stone",-4,65,14],["coal_ore",-4,66,14],["stone",-4,67,14],["stone",-3,64,6],["stone",-3,65,6],["stone",-3,66,6],["stone",-3,67,6],["stone",-3,68,6],["stone",-3,64,7],["stone",-3,65,7],["cobblestone",-3,66,7],["stone",-3,67,7],["stone",-3,68,7],["stone",-3,64,8],["stone",-3,65,8],["stone",-3,66,8],["stone",-3,67,8],["stone",-3,68,8],["stone",-3,64,9],["stone",-3,65,9],["stone",-3,66,9],["cobblestone",-3,67,9],["stone",-3,68,9],["stone",-3,64,10],["stone",-3,65,10],["coal_ore",-3,66,10],["stone",-3,67,10],["stone",-3,68,10],["stone",-3,64,11],["stone",-3,65,11],["stone",-3,66,11],["stone",-3,67,11],["cobblestone",-3,68,11],["stone",-3,64,12],["stone",-3,65,12],["stone",-3,66,12],["stone",-3,67,12],["stone",-3,68,12],["stone",-3,64,13],["stone",-3,65,13],["stone",-3,66,13],["stone",-3,67,13],["stone",-3,68,13],["cobblestone",-3,64,14],["stone",-3,65,14],["stone",-3,66,14],["stone",-3,67,14],["stone",-3,68,14],["stone",-2,64,6],["stone",-2,65,6],["coal_ore",-2,66,6],["stone",-2,67,6],["stone",-2,68,6],["stone",-2,64,7],["stone",-2,65,7],["stone",-2,66,7],["stone",-2,67,7],["stone",-2,68,7],["cobblestone",-2,64,8],["stone",-2,65,8],["stone",-2,66,8],["stone",-2,67,8],["stone",-2,68,8],["stone",-2,64,9],["stone",-2,65,9],["stone",-2,66,9],["stone",-2,67,9],["stone",-2,68,9],["stone",-2,64,10],["cobblestone",-2,65,10],["stone",-2,66,10],["stone",-2,67,10],["stone",-2,68,10],["stone",-2,64,11],["stone",-2,65,11],["stone",-2,66,11],["stone",-2,67,11],["stone",-2,68,11],["stone",-2,64,12],["stone",-2,65,12],["cobblestone",-2,66,12],["stone",-2,67,12],["stone",-2,68,12],["stone",-2,64,13],["coal_ore",-2,65,13],["stone",-2,66,13],["stone",-2,67,13],["stone",-2,68,13],["stone",-2,64,14],["stone",-2,65,14],["stone",-2,66,14],["cobblestone",-2,67,14],["stone",-2,68,14],["stone",-1,67,6],["stone",-1,68,6],["stone",-1,67,7],["stone",-1,68,7],["cobblestone",-1,67,8],["stone",-1,68,8],["stone",-1,67,9],["stone",-1,68,9],["stone",-1,67,10],["cobblestone",-1,68,10],["stone",-1,67,11],["coal_ore",-1,68,11],["stone",-1,67,12],["stone",-1,68,12],["stone",-1,67,13],["stone",-1,68,13],["stone",-1,64,14],["stone",-1,65,14],["stone",-1,66,14],["stone",-1,67,14],["stone",-1,68,14],["stone",0,67,6],["stone",0,68,6],["stone",0,67,7],["coal_ore",0,68,7],["stone",0,67,8],["stone",0,68,8],["stone",0,67,9],["stone",0,68,9],["stone",0,67,10],["stone",0,68,10],["stone",0,67,11],["stone",0,68,11],["stone",0,67,12],["stone",0,68,12],["cobblestone",0,67,13],["stone",0,68,13],["stone",0,64,14],["diamond_ore",0,65,14],["stone",0,66,14],["coal_ore",0,67,14],["stone",0,68,14],["stone",1,67,6],["stone",1,68,6],["cobblestone",1,67,7],["stone",1,68,7],["stone",1,67,8],["stone",1,68,8],["stone",1,67,9],["cobblestone",1,68,9],["coal_ore",1,67,10],["stone",1,68,10],["stone",1,67,11],["stone",1,68,11],["stone",1,67,12],["stone",1,68,12],["stone",1,67,13],["stone",1,68,13],["diamond_ore",1,64,14],["cobblestone",1,65,14],["stone",1,66,14],["stone",1,67,14],["stone",1,68,14],["cobblestone",2,64,6],["stone",2,65,6],["stone",2,66,6],["coal_ore",2,67,6],["stone",2,68,6],["stone",2,64,7],["stone",2,65,7],["stone",2,66,7],["stone",2,67,7],["stone",2,68,7],["stone",2,64,8],["cobblestone",2,65,8],["stone",2,66,8],["stone",2,67,8],["stone",2,68,8],["stone",2,64,9],["stone",2,65,9],["stone",2,66,9],["stone",2,67,9],["stone",2,68,9],["stone",2,64,10],["stone",2,65,10],["cobblestone",2,66,10],["stone",2,67,10],["stone",2,68,10],["stone",2,64,11],["stone",2,65,11],["stone",2,66,11],["stone",2,67,11],["stone",2,68,11],["stone",2,64,12],["stone",2,65,12],["stone",2,66,12],["cobblestone",2,67,12],["stone",2,68,12],["stone",2,64,13],["stone",2,65,13],["coal_ore",2,66,13],["stone",2,67,13],["stone",2,68,13],["stone",2,64,14],["stone",2,65,14],["stone",2,66,14],["stone",2,67,14],["cobblestone",2,68,14],["stone",3,64,6],["stone",3,65,6],["stone",3,66,6],["cobblestone",3,67,6],["stone",3,68,6],["stone",3,64,7],["stone",3,65,7],["stone",3,66,7],["stone",3,67,7],["stone",3,68,7],["stone",3,64,8],["stone",3,65,8],["stone",3,66,8],["stone",3,67,8],["cobblestone",3,68,8],["stone",3,64,9],["stone",3,65,9],["coal_ore",3,66,9],["stone",3,67,9],["stone",3,68,9],["stone",3,64,10],["stone",3,65,10],["stone",3,66,10],["stone",3,67,10],["stone",3,68,10],["cobblestone",3,64,11],["stone",3,65,11],["stone",3,66,11],["stone",3,67,11],["stone",3,68,11],["stone",3,64,12],["stone",3,65,12],["stone",3,66,12],["stone",3,67,12],["stone",3,68,12],["stone",3,64,13],["cobblestone",3,65,13],["stone",3,66,13],["stone",3,67,13],["stone",3,68,13],["stone",3,64,14],["stone",3,65,14],["stone",3,66,14],["stone",3,67,14],["stone",3,68,14],["stone",4,64,6],["stone",4,65,6],["stone",4,66,6],["stone",4,67,6],["stone",4,64,7],["cobblestone",4,65,7],["stone",4,66,7],["stone",4,67,7],["stone",4,64,8],["stone",4,65,8],["stone",4,66,8],["stone",4,67,8],["stone",4,64,9],["stone",4,65,9],["cobblestone",4,66,9],["stone",4,67,9],["stone",4,64,10],["stone",4,65,10],["stone",4,66,10],["stone",4,67,10],["stone",4,64,11],["stone",4,65,11],["stone",4,66,11],["cobblestone",4,67,11],["stone",4,64,12],["coal_ore",4,65,12],["stone",4,66,12],["stone",4,67,12],["stone",4,64,13],["stone",4,65,13],["stone",4,66,13],["stone",4,67,13],["stone",4,64,14],["stone",4,65,14],["stone",4,66,14],["stone",4,67,14],["stone",5,64,6],["stone",5,65,6],["stone",5,66,6],["stone",5,64,7],["stone",5,65,7],["stone",5,66,7],["stone",5,64,8],["coal_ore",5,65,8],["stone",5,66,8],["stone",5,64,9],["stone",5,65,9],["stone",5,66,9],["cobblestone",5,64,10],["stone",5,65,10],["stone",5,66,10],["stone",5,64,11],["stone",5,65,11],["stone",5,66,11],["stone",5,64,12],["cobblestone",5,65,12],["stone",5,66,12],["stone",5,64,13],["stone",5,65,13],["stone",5,66,13],["stone",5,64,14],["stone",5,65,14],["cobblestone",5,66,14],["stone",6,64,6],["cobblestone",6,65,6],["stone",6,64,7],["stone",6,65,7],["stone",6,64,8],["stone",6,65,8],["stone",6,64,9],["stone",6,65,9],["stone",6,64,10],["stone",6,65,10],["coal_ore",6,64,11],["stone",6,65,11],["stone",6,64,12],["stone",6,65,12],["stone",6,64,13],["stone",6,65,13],["stone",6,64,14],["stone",6,65,14],["coal_ore",7,64,7],["stone",7,64,8],["stone",7,64,10],["stone",7,64,11],["stone",7,64,13],["stone",7,64,14],["log",-2,64,5],["log",-2,65,5],["log",-2,66,5],["log",2,64,5],["log",2,65,5],["log",2,66,5],["planks",-2,67,5],["planks",-1,67,5],["planks",0,67,5],["planks",1,67,5],["planks",2,67,5]]}

Yarasalar taşındı. Yeni kural: **gündüz herkes girer, gece yalnız meşalesi olan.**

Listede birden çok blok olunca her blok, öncekine **ve** ya da **veya** ile bağlanır:

| Bağ | Ne zaman tutar | Kodda |
| --- | --- | --- |
| ve | İkisi de doğruysa | `&&` |
| veya | En az biri doğruysa | `\|\|` |

Karıştırmamanın yolu şartı önce Türkçe söylemek: "Gündüzse **ya da** elinde meşale varsa girer."

```kurulum
{"scripts": {"maden": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitleDurations(5, 30, 10);\n    p.sendTitle(\"§8Eski Maden\");\n}\n"}, "blocks": [{"id": "region", "ad": "Maden", "x": 0, "y": 64, "z": 10, "gecilir": false, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "maden", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0.5, "bx": 2, "by": 2, "bz": 3.5}]}]}
```

```gorev
Koşula **Gündüz mü?** bloğunu ekle ve iki bloğu doğru bağla. Gece kutusunu açıp kapayarak dene.
```

```adimlar
1. **Koşulu düzenle...**, **+ Ekle**, **Dünya zamanı**. Zaman koşulu **Gündüz mü?** olsun.
2. İki bloktan **ikincisini** seç ve bağını ayarla: işaretliyse VEYA, değilse VE.
3. Dört durumu dene: gündüz ve gece, eli boş ve meşaleli.
```

```cozum
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}, {"tur": "world_time", "degil": false, "veya": true, "zaman": "day", "en": 0, "cok": 24000}], "ifade": ""};
yap("bolge:gir:0");
```

```baska
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "world_time", "degil": false, "veya": false, "zaman": "day", "en": 0, "cok": 24000}, {"tur": "item", "degil": false, "veya": true, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""};
yap("bolge:gir:0");
```

```baska
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "world_time", "degil": true, "veya": false, "zaman": "night", "en": 0, "cok": 24000}, {"tur": "item", "degil": false, "veya": true, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}], "ifade": ""};
yap("bolge:gir:0");
```

```ipucu
Bağ kutusu **sonraki** bloktadır. İlk bloğun önünde bağlanacak bir şey yoktur; orada işaretlemen bir şey değiştirmez.
```

```denetim
dene("Gündüz, eli boş: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gündüz eli boş gelen oyuncu giremedi. Bloklar VEYA ile bağlanmalı: gündüzse ya da meşalesi varsa."); }, {"zaman":4000});
dene("Gündüz, elinde meşale: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gündüz meşaleyle gelen giremedi. Bloklar VEYA ile bağlanmalı: gündüzse ya da meşalesi varsa."); }, {"zaman":4000,"elde":"torch"});
dene("Gece, elinde meşale: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gece meşaleyle gelen giremedi. Bloklar VEYA ile bağlanmalı: gündüzse ya da meşalesi varsa."); }, {"zaman":16000,"elde":"torch"});
dene("Gece, eli boş: kapalı", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Gece eli boş gelen oyuncu içeri girdi. Bloklar VEYA ile bağlanmalı: gündüzse ya da meşalesi varsa."); }, {"zaman":16000});
dene("Madene girdin", function (d) { d.olsun(d.yapti(/^bolge:gir:0/), "Şimdi kendin dene: gece kutusunu aç, meşaleyle yürü."); });
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}, {"tur": "world_time", "degil": false, "veya": false, "zaman": "day", "en": 0, "cok": 24000}], "ifade": ""};
yap("bolge:gir:0");
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": true, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}, {"tur": "world_time", "degil": false, "veya": false, "zaman": "day", "en": 0, "cok": 24000}], "ifade": ""};
yap("bolge:gir:0");
```

## Bu kapı ne zaman açık?

```gorev
Her koşulu doğru kutuya koy.
```

```tasi
- Koşul listesi boş => Hep açık :: Boş koşul alanın varsayılanını kullanır. Bölgede varsayılan "açık"tır.
- Gündüz mü? VEYA Gece mi? => Hep açık :: Saat ikisinden biridir, en az biri hep doğru.
- Gündüz mü? VE Gece mi? => Hiç açılmaz :: İkisi aynı anda doğru olamaz. En sık yapılan hata budur: "ikisinde de çalışsın" derken **ve** seçmek.
- Elinde meşale VE değil: elinde meşale => Hiç açılmaz :: Bir şey hem doğru hem yanlış olamaz.
- Gece mi? VE Elinde meşale => Bazen açık :: Yalnız gece, yalnız meşaleyle.
- Değil: Gece mi? => Bazen açık :: "Gece değil", yani gündüz.
```

## Tek satırda yaz
bravo: Blokları tek satıra sığdırdın. Tek satır, kopyalanabilir; başka bloğa yapıştırman yeter.
bolumler: regions, scripts
ortam: {"kip":1,"kontrol":["yuru","blok:0","el","gece"],"yerler":[["Madene yürü",0.5,10.5],["Geri dön",0.5,0.5]],"esyalar":[null,"torch"],"bloklar":[["stone",-7,64,7],["stone",-7,64,8],["stone",-7,64,10],["stone",-7,64,11],["stone",-7,64,13],["stone",-7,64,14],["stone",-6,64,6],["coal_ore",-6,65,6],["stone",-6,64,7],["stone",-6,65,7],["stone",-6,64,8],["stone",-6,65,8],["stone",-6,64,9],["stone",-6,65,9],["cobblestone",-6,64,10],["stone",-6,65,10],["stone",-6,64,11],["stone",-6,65,11],["stone",-6,64,12],["cobblestone",-6,65,12],["coal_ore",-6,64,13],["stone",-6,65,13],["stone",-6,64,14],["stone",-6,65,14],["stone",-5,64,6],["cobblestone",-5,65,6],["stone",-5,66,6],["stone",-5,64,7],["stone",-5,65,7],["stone",-5,66,7],["stone",-5,64,8],["stone",-5,65,8],["cobblestone",-5,66,8],["coal_ore",-5,64,9],["stone",-5,65,9],["stone",-5,66,9],["stone",-5,64,10],["stone",-5,65,10],["stone",-5,66,10],["stone",-5,64,11],["stone",-5,65,11],["stone",-5,66,11],["stone",-5,64,12],["stone",-5,65,12],["stone",-5,66,12],["stone",-5,64,13],["stone",-5,65,13],["stone",-5,66,13],["stone",-5,64,14],["stone",-5,65,14],["stone",-5,66,14],["stone",-4,64,6],["stone",-4,65,6],["stone",-4,66,6],["stone",-4,67,6],["stone",-4,64,7],["stone",-4,65,7],["stone",-4,66,7],["coal_ore",-4,67,7],["stone",-4,64,8],["stone",-4,65,8],["stone",-4,66,8],["stone",-4,67,8],["cobblestone",-4,64,9],["stone",-4,65,9],["stone",-4,66,9],["stone",-4,67,9],["stone",-4,64,10],["stone",-4,65,10],["stone",-4,66,10],["stone",-4,67,10],["stone",-4,64,11],["cobblestone",-4,65,11],["stone",-4,66,11],["stone",-4,67,11],["stone",-4,64,12],["stone",-4,65,12],["stone",-4,66,12],["stone",-4,67,12],["stone",-4,64,13],["stone",-4,65,13],["cobblestone",-4,66,13],["stone",-4,67,13],["stone",-4,64,14],["stone",-4,65,14],["coal_ore",-4,66,14],["stone",-4,67,14],["stone",-3,64,6],["stone",-3,65,6],["stone",-3,66,6],["stone",-3,67,6],["stone",-3,68,6],["stone",-3,64,7],["stone",-3,65,7],["cobblestone",-3,66,7],["stone",-3,67,7],["stone",-3,68,7],["stone",-3,64,8],["stone",-3,65,8],["stone",-3,66,8],["stone",-3,67,8],["stone",-3,68,8],["stone",-3,64,9],["stone",-3,65,9],["stone",-3,66,9],["cobblestone",-3,67,9],["stone",-3,68,9],["stone",-3,64,10],["stone",-3,65,10],["coal_ore",-3,66,10],["stone",-3,67,10],["stone",-3,68,10],["stone",-3,64,11],["stone",-3,65,11],["stone",-3,66,11],["stone",-3,67,11],["cobblestone",-3,68,11],["stone",-3,64,12],["stone",-3,65,12],["stone",-3,66,12],["stone",-3,67,12],["stone",-3,68,12],["stone",-3,64,13],["stone",-3,65,13],["stone",-3,66,13],["stone",-3,67,13],["stone",-3,68,13],["cobblestone",-3,64,14],["stone",-3,65,14],["stone",-3,66,14],["stone",-3,67,14],["stone",-3,68,14],["stone",-2,64,6],["stone",-2,65,6],["coal_ore",-2,66,6],["stone",-2,67,6],["stone",-2,68,6],["stone",-2,64,7],["stone",-2,65,7],["stone",-2,66,7],["stone",-2,67,7],["stone",-2,68,7],["cobblestone",-2,64,8],["stone",-2,65,8],["stone",-2,66,8],["stone",-2,67,8],["stone",-2,68,8],["stone",-2,64,9],["stone",-2,65,9],["stone",-2,66,9],["stone",-2,67,9],["stone",-2,68,9],["stone",-2,64,10],["cobblestone",-2,65,10],["stone",-2,66,10],["stone",-2,67,10],["stone",-2,68,10],["stone",-2,64,11],["stone",-2,65,11],["stone",-2,66,11],["stone",-2,67,11],["stone",-2,68,11],["stone",-2,64,12],["stone",-2,65,12],["cobblestone",-2,66,12],["stone",-2,67,12],["stone",-2,68,12],["stone",-2,64,13],["coal_ore",-2,65,13],["stone",-2,66,13],["stone",-2,67,13],["stone",-2,68,13],["stone",-2,64,14],["stone",-2,65,14],["stone",-2,66,14],["cobblestone",-2,67,14],["stone",-2,68,14],["stone",-1,67,6],["stone",-1,68,6],["stone",-1,67,7],["stone",-1,68,7],["cobblestone",-1,67,8],["stone",-1,68,8],["stone",-1,67,9],["stone",-1,68,9],["stone",-1,67,10],["cobblestone",-1,68,10],["stone",-1,67,11],["coal_ore",-1,68,11],["stone",-1,67,12],["stone",-1,68,12],["stone",-1,67,13],["stone",-1,68,13],["stone",-1,64,14],["stone",-1,65,14],["stone",-1,66,14],["stone",-1,67,14],["stone",-1,68,14],["stone",0,67,6],["stone",0,68,6],["stone",0,67,7],["coal_ore",0,68,7],["stone",0,67,8],["stone",0,68,8],["stone",0,67,9],["stone",0,68,9],["stone",0,67,10],["stone",0,68,10],["stone",0,67,11],["stone",0,68,11],["stone",0,67,12],["stone",0,68,12],["cobblestone",0,67,13],["stone",0,68,13],["stone",0,64,14],["diamond_ore",0,65,14],["stone",0,66,14],["coal_ore",0,67,14],["stone",0,68,14],["stone",1,67,6],["stone",1,68,6],["cobblestone",1,67,7],["stone",1,68,7],["stone",1,67,8],["stone",1,68,8],["stone",1,67,9],["cobblestone",1,68,9],["coal_ore",1,67,10],["stone",1,68,10],["stone",1,67,11],["stone",1,68,11],["stone",1,67,12],["stone",1,68,12],["stone",1,67,13],["stone",1,68,13],["diamond_ore",1,64,14],["cobblestone",1,65,14],["stone",1,66,14],["stone",1,67,14],["stone",1,68,14],["cobblestone",2,64,6],["stone",2,65,6],["stone",2,66,6],["coal_ore",2,67,6],["stone",2,68,6],["stone",2,64,7],["stone",2,65,7],["stone",2,66,7],["stone",2,67,7],["stone",2,68,7],["stone",2,64,8],["cobblestone",2,65,8],["stone",2,66,8],["stone",2,67,8],["stone",2,68,8],["stone",2,64,9],["stone",2,65,9],["stone",2,66,9],["stone",2,67,9],["stone",2,68,9],["stone",2,64,10],["stone",2,65,10],["cobblestone",2,66,10],["stone",2,67,10],["stone",2,68,10],["stone",2,64,11],["stone",2,65,11],["stone",2,66,11],["stone",2,67,11],["stone",2,68,11],["stone",2,64,12],["stone",2,65,12],["stone",2,66,12],["cobblestone",2,67,12],["stone",2,68,12],["stone",2,64,13],["stone",2,65,13],["coal_ore",2,66,13],["stone",2,67,13],["stone",2,68,13],["stone",2,64,14],["stone",2,65,14],["stone",2,66,14],["stone",2,67,14],["cobblestone",2,68,14],["stone",3,64,6],["stone",3,65,6],["stone",3,66,6],["cobblestone",3,67,6],["stone",3,68,6],["stone",3,64,7],["stone",3,65,7],["stone",3,66,7],["stone",3,67,7],["stone",3,68,7],["stone",3,64,8],["stone",3,65,8],["stone",3,66,8],["stone",3,67,8],["cobblestone",3,68,8],["stone",3,64,9],["stone",3,65,9],["coal_ore",3,66,9],["stone",3,67,9],["stone",3,68,9],["stone",3,64,10],["stone",3,65,10],["stone",3,66,10],["stone",3,67,10],["stone",3,68,10],["cobblestone",3,64,11],["stone",3,65,11],["stone",3,66,11],["stone",3,67,11],["stone",3,68,11],["stone",3,64,12],["stone",3,65,12],["stone",3,66,12],["stone",3,67,12],["stone",3,68,12],["stone",3,64,13],["cobblestone",3,65,13],["stone",3,66,13],["stone",3,67,13],["stone",3,68,13],["stone",3,64,14],["stone",3,65,14],["stone",3,66,14],["stone",3,67,14],["stone",3,68,14],["stone",4,64,6],["stone",4,65,6],["stone",4,66,6],["stone",4,67,6],["stone",4,64,7],["cobblestone",4,65,7],["stone",4,66,7],["stone",4,67,7],["stone",4,64,8],["stone",4,65,8],["stone",4,66,8],["stone",4,67,8],["stone",4,64,9],["stone",4,65,9],["cobblestone",4,66,9],["stone",4,67,9],["stone",4,64,10],["stone",4,65,10],["stone",4,66,10],["stone",4,67,10],["stone",4,64,11],["stone",4,65,11],["stone",4,66,11],["cobblestone",4,67,11],["stone",4,64,12],["coal_ore",4,65,12],["stone",4,66,12],["stone",4,67,12],["stone",4,64,13],["stone",4,65,13],["stone",4,66,13],["stone",4,67,13],["stone",4,64,14],["stone",4,65,14],["stone",4,66,14],["stone",4,67,14],["stone",5,64,6],["stone",5,65,6],["stone",5,66,6],["stone",5,64,7],["stone",5,65,7],["stone",5,66,7],["stone",5,64,8],["coal_ore",5,65,8],["stone",5,66,8],["stone",5,64,9],["stone",5,65,9],["stone",5,66,9],["cobblestone",5,64,10],["stone",5,65,10],["stone",5,66,10],["stone",5,64,11],["stone",5,65,11],["stone",5,66,11],["stone",5,64,12],["cobblestone",5,65,12],["stone",5,66,12],["stone",5,64,13],["stone",5,65,13],["stone",5,66,13],["stone",5,64,14],["stone",5,65,14],["cobblestone",5,66,14],["stone",6,64,6],["cobblestone",6,65,6],["stone",6,64,7],["stone",6,65,7],["stone",6,64,8],["stone",6,65,8],["stone",6,64,9],["stone",6,65,9],["stone",6,64,10],["stone",6,65,10],["coal_ore",6,64,11],["stone",6,65,11],["stone",6,64,12],["stone",6,65,12],["stone",6,64,13],["stone",6,65,13],["stone",6,64,14],["stone",6,65,14],["coal_ore",7,64,7],["stone",7,64,8],["stone",7,64,10],["stone",7,64,11],["stone",7,64,13],["stone",7,64,14],["log",-2,64,5],["log",-2,65,5],["log",-2,66,5],["log",2,64,5],["log",2,65,5],["log",2,66,5],["planks",-2,67,5],["planks",-1,67,5],["planks",0,67,5],["planks",1,67,5],["planks",2,67,5]]}

Koşul kutusunun sağında **İfadeye geç** yazar. İfade, aynı şartın yazılı halidir. Kısa olduğu için tablolarda ve komutlarda da geçer.

| İfade | Sorduğu |
| --- | --- |
| `world_is_day()` | Gündüz mü? |
| `inv_holds("minecraft:torch")` | Elinde meşale var mı? |
| `inv_has("minecraft:apple")` | Envanterinde elma var mı? |
| `!` | Değil |
| `&&` ve `\|\|` | Ve, veya |

İki kural var. Yazılar **çift tırnak** içinde olur, tek tırnak tanınmaz. Bir de "ve" ile "veya"yı karıştırırsan **parantez** koy: ifade soldan sağa okunur, "ve"nin önceliği yoktur.

Bozuk ifade hata vermez, **yanlış** sayılır; kapı sessizce kapalı kalır. Buradaki kutu nedenini altına yazar. Oyunda bunu yalnız sunucu konsolunda görürsün.

```kurulum
{"scripts": {"maden": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitleDurations(5, 30, 10);\n    p.sendTitle(\"§8Eski Maden\");\n}\n"}, "blocks": [{"id": "region", "ad": "Maden", "x": 0, "y": 64, "z": 10, "gecilir": false, "varlik": false, "etkin": {"kip": "ifade", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "maden", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0.5, "bx": 2, "by": 2, "bz": 3.5}]}]}
```

```gorev
Bir önceki kuralı ifadeyle yaz: gündüz herkes girer, gece yalnız elinde meşale olan.
```

```adimlar
1. **Maden düzenle**. **Etkin** satırı bu kez yazı kutusu olarak açılır.
2. Tablodaki iki parçayı `||` ile bağla.
3. **Kapat**, gece ve gündüz dene.
```

```cozum
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "world_is_day() || inv_holds(\"minecraft:torch\")"};
yap("bolge:gir:0");
```

```baska
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "!(world_is_night() && !inv_holds(\"minecraft:torch\"))"};
yap("bolge:gir:0");
```

```baska
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "item", "degil": false, "veya": false, "esya": {"id": "torch", "n": 1}, "yer": "held", "hedef": "subject"}, {"tur": "world_time", "degil": false, "veya": true, "zaman": "day", "en": 0, "cok": 24000}], "ifade": ""};
yap("bolge:gir:0");
```

```ipucu
`|` işareti Türkçe Q klavyede **AltGr** basılıyken `<` tuşundadır, telefonda simge sayfasındadır.
```

```ipucu
`world_is_day() || inv_holds("minecraft:torch")`
```

```denetim
dene("Gündüz, eli boş: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gündüz eli boş gelen oyuncu giremedi. İfadeyi soldan sağa oku."); }, {"zaman":4000});
dene("Gündüz, elinde meşale: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gündüz meşaleyle gelen giremedi. İfadeyi soldan sağa oku."); }, {"zaman":4000,"elde":"torch"});
dene("Gece, elinde meşale: açık", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Gece meşaleyle gelen giremedi. İfadeyi soldan sağa oku."); }, {"zaman":16000,"elde":"torch"});
dene("Gece, eli boş: kapalı", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Gece eli boş gelen oyuncu içeri girdi. İfadeyi soldan sağa oku."); }, {"zaman":16000});
dene("Madene girdin", function (d) { d.olsun(d.yapti(/^bolge:gir:0/), "Paneli kapat ve madene yürü."); });
```

```yanlis
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "world_is_day() || inv_holds('minecraft:torch')"};
yap("bolge:gir:0");
```

```yanlis
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "world_is_day() && inv_holds(\"minecraft:torch\")"};
yap("bolge:gir:0");
```

## Zor hali: on puanlık kapı
bravo: Kapı herkesin kendi puanına bakıyor. Hedef kutusunu düşünmeden geçseydin kimse giremezdi.
bolumler: regions, scripts
ortam: {"kip":1,"kontrol":["yuru","blok:0","sohbet"],"yerler":[["Madene yürü",0.5,10.5],["Geri dön",0.5,0.5]],"esyalar":[null,"torch"],"defterGoster":true,"defter":{"puan":4},"bloklar":[["stone",-7,64,7],["stone",-7,64,8],["stone",-7,64,10],["stone",-7,64,11],["stone",-7,64,13],["stone",-7,64,14],["stone",-6,64,6],["coal_ore",-6,65,6],["stone",-6,64,7],["stone",-6,65,7],["stone",-6,64,8],["stone",-6,65,8],["stone",-6,64,9],["stone",-6,65,9],["cobblestone",-6,64,10],["stone",-6,65,10],["stone",-6,64,11],["stone",-6,65,11],["stone",-6,64,12],["cobblestone",-6,65,12],["coal_ore",-6,64,13],["stone",-6,65,13],["stone",-6,64,14],["stone",-6,65,14],["stone",-5,64,6],["cobblestone",-5,65,6],["stone",-5,66,6],["stone",-5,64,7],["stone",-5,65,7],["stone",-5,66,7],["stone",-5,64,8],["stone",-5,65,8],["cobblestone",-5,66,8],["coal_ore",-5,64,9],["stone",-5,65,9],["stone",-5,66,9],["stone",-5,64,10],["stone",-5,65,10],["stone",-5,66,10],["stone",-5,64,11],["stone",-5,65,11],["stone",-5,66,11],["stone",-5,64,12],["stone",-5,65,12],["stone",-5,66,12],["stone",-5,64,13],["stone",-5,65,13],["stone",-5,66,13],["stone",-5,64,14],["stone",-5,65,14],["stone",-5,66,14],["stone",-4,64,6],["stone",-4,65,6],["stone",-4,66,6],["stone",-4,67,6],["stone",-4,64,7],["stone",-4,65,7],["stone",-4,66,7],["coal_ore",-4,67,7],["stone",-4,64,8],["stone",-4,65,8],["stone",-4,66,8],["stone",-4,67,8],["cobblestone",-4,64,9],["stone",-4,65,9],["stone",-4,66,9],["stone",-4,67,9],["stone",-4,64,10],["stone",-4,65,10],["stone",-4,66,10],["stone",-4,67,10],["stone",-4,64,11],["cobblestone",-4,65,11],["stone",-4,66,11],["stone",-4,67,11],["stone",-4,64,12],["stone",-4,65,12],["stone",-4,66,12],["stone",-4,67,12],["stone",-4,64,13],["stone",-4,65,13],["cobblestone",-4,66,13],["stone",-4,67,13],["stone",-4,64,14],["stone",-4,65,14],["coal_ore",-4,66,14],["stone",-4,67,14],["stone",-3,64,6],["stone",-3,65,6],["stone",-3,66,6],["stone",-3,67,6],["stone",-3,68,6],["stone",-3,64,7],["stone",-3,65,7],["cobblestone",-3,66,7],["stone",-3,67,7],["stone",-3,68,7],["stone",-3,64,8],["stone",-3,65,8],["stone",-3,66,8],["stone",-3,67,8],["stone",-3,68,8],["stone",-3,64,9],["stone",-3,65,9],["stone",-3,66,9],["cobblestone",-3,67,9],["stone",-3,68,9],["stone",-3,64,10],["stone",-3,65,10],["coal_ore",-3,66,10],["stone",-3,67,10],["stone",-3,68,10],["stone",-3,64,11],["stone",-3,65,11],["stone",-3,66,11],["stone",-3,67,11],["cobblestone",-3,68,11],["stone",-3,64,12],["stone",-3,65,12],["stone",-3,66,12],["stone",-3,67,12],["stone",-3,68,12],["stone",-3,64,13],["stone",-3,65,13],["stone",-3,66,13],["stone",-3,67,13],["stone",-3,68,13],["cobblestone",-3,64,14],["stone",-3,65,14],["stone",-3,66,14],["stone",-3,67,14],["stone",-3,68,14],["stone",-2,64,6],["stone",-2,65,6],["coal_ore",-2,66,6],["stone",-2,67,6],["stone",-2,68,6],["stone",-2,64,7],["stone",-2,65,7],["stone",-2,66,7],["stone",-2,67,7],["stone",-2,68,7],["cobblestone",-2,64,8],["stone",-2,65,8],["stone",-2,66,8],["stone",-2,67,8],["stone",-2,68,8],["stone",-2,64,9],["stone",-2,65,9],["stone",-2,66,9],["stone",-2,67,9],["stone",-2,68,9],["stone",-2,64,10],["cobblestone",-2,65,10],["stone",-2,66,10],["stone",-2,67,10],["stone",-2,68,10],["stone",-2,64,11],["stone",-2,65,11],["stone",-2,66,11],["stone",-2,67,11],["stone",-2,68,11],["stone",-2,64,12],["stone",-2,65,12],["cobblestone",-2,66,12],["stone",-2,67,12],["stone",-2,68,12],["stone",-2,64,13],["coal_ore",-2,65,13],["stone",-2,66,13],["stone",-2,67,13],["stone",-2,68,13],["stone",-2,64,14],["stone",-2,65,14],["stone",-2,66,14],["cobblestone",-2,67,14],["stone",-2,68,14],["stone",-1,67,6],["stone",-1,68,6],["stone",-1,67,7],["stone",-1,68,7],["cobblestone",-1,67,8],["stone",-1,68,8],["stone",-1,67,9],["stone",-1,68,9],["stone",-1,67,10],["cobblestone",-1,68,10],["stone",-1,67,11],["coal_ore",-1,68,11],["stone",-1,67,12],["stone",-1,68,12],["stone",-1,67,13],["stone",-1,68,13],["stone",-1,64,14],["stone",-1,65,14],["stone",-1,66,14],["stone",-1,67,14],["stone",-1,68,14],["stone",0,67,6],["stone",0,68,6],["stone",0,67,7],["coal_ore",0,68,7],["stone",0,67,8],["stone",0,68,8],["stone",0,67,9],["stone",0,68,9],["stone",0,67,10],["stone",0,68,10],["stone",0,67,11],["stone",0,68,11],["stone",0,67,12],["stone",0,68,12],["cobblestone",0,67,13],["stone",0,68,13],["stone",0,64,14],["diamond_ore",0,65,14],["stone",0,66,14],["coal_ore",0,67,14],["stone",0,68,14],["stone",1,67,6],["stone",1,68,6],["cobblestone",1,67,7],["stone",1,68,7],["stone",1,67,8],["stone",1,68,8],["stone",1,67,9],["cobblestone",1,68,9],["coal_ore",1,67,10],["stone",1,68,10],["stone",1,67,11],["stone",1,68,11],["stone",1,67,12],["stone",1,68,12],["stone",1,67,13],["stone",1,68,13],["diamond_ore",1,64,14],["cobblestone",1,65,14],["stone",1,66,14],["stone",1,67,14],["stone",1,68,14],["cobblestone",2,64,6],["stone",2,65,6],["stone",2,66,6],["coal_ore",2,67,6],["stone",2,68,6],["stone",2,64,7],["stone",2,65,7],["stone",2,66,7],["stone",2,67,7],["stone",2,68,7],["stone",2,64,8],["cobblestone",2,65,8],["stone",2,66,8],["stone",2,67,8],["stone",2,68,8],["stone",2,64,9],["stone",2,65,9],["stone",2,66,9],["stone",2,67,9],["stone",2,68,9],["stone",2,64,10],["stone",2,65,10],["cobblestone",2,66,10],["stone",2,67,10],["stone",2,68,10],["stone",2,64,11],["stone",2,65,11],["stone",2,66,11],["stone",2,67,11],["stone",2,68,11],["stone",2,64,12],["stone",2,65,12],["stone",2,66,12],["cobblestone",2,67,12],["stone",2,68,12],["stone",2,64,13],["stone",2,65,13],["coal_ore",2,66,13],["stone",2,67,13],["stone",2,68,13],["stone",2,64,14],["stone",2,65,14],["stone",2,66,14],["stone",2,67,14],["cobblestone",2,68,14],["stone",3,64,6],["stone",3,65,6],["stone",3,66,6],["cobblestone",3,67,6],["stone",3,68,6],["stone",3,64,7],["stone",3,65,7],["stone",3,66,7],["stone",3,67,7],["stone",3,68,7],["stone",3,64,8],["stone",3,65,8],["stone",3,66,8],["stone",3,67,8],["cobblestone",3,68,8],["stone",3,64,9],["stone",3,65,9],["coal_ore",3,66,9],["stone",3,67,9],["stone",3,68,9],["stone",3,64,10],["stone",3,65,10],["stone",3,66,10],["stone",3,67,10],["stone",3,68,10],["cobblestone",3,64,11],["stone",3,65,11],["stone",3,66,11],["stone",3,67,11],["stone",3,68,11],["stone",3,64,12],["stone",3,65,12],["stone",3,66,12],["stone",3,67,12],["stone",3,68,12],["stone",3,64,13],["cobblestone",3,65,13],["stone",3,66,13],["stone",3,67,13],["stone",3,68,13],["stone",3,64,14],["stone",3,65,14],["stone",3,66,14],["stone",3,67,14],["stone",3,68,14],["stone",4,64,6],["stone",4,65,6],["stone",4,66,6],["stone",4,67,6],["stone",4,64,7],["cobblestone",4,65,7],["stone",4,66,7],["stone",4,67,7],["stone",4,64,8],["stone",4,65,8],["stone",4,66,8],["stone",4,67,8],["stone",4,64,9],["stone",4,65,9],["cobblestone",4,66,9],["stone",4,67,9],["stone",4,64,10],["stone",4,65,10],["stone",4,66,10],["stone",4,67,10],["stone",4,64,11],["stone",4,65,11],["stone",4,66,11],["cobblestone",4,67,11],["stone",4,64,12],["coal_ore",4,65,12],["stone",4,66,12],["stone",4,67,12],["stone",4,64,13],["stone",4,65,13],["stone",4,66,13],["stone",4,67,13],["stone",4,64,14],["stone",4,65,14],["stone",4,66,14],["stone",4,67,14],["stone",5,64,6],["stone",5,65,6],["stone",5,66,6],["stone",5,64,7],["stone",5,65,7],["stone",5,66,7],["stone",5,64,8],["coal_ore",5,65,8],["stone",5,66,8],["stone",5,64,9],["stone",5,65,9],["stone",5,66,9],["cobblestone",5,64,10],["stone",5,65,10],["stone",5,66,10],["stone",5,64,11],["stone",5,65,11],["stone",5,66,11],["stone",5,64,12],["cobblestone",5,65,12],["stone",5,66,12],["stone",5,64,13],["stone",5,65,13],["stone",5,66,13],["stone",5,64,14],["stone",5,65,14],["cobblestone",5,66,14],["stone",6,64,6],["cobblestone",6,65,6],["stone",6,64,7],["stone",6,65,7],["stone",6,64,8],["stone",6,65,8],["stone",6,64,9],["stone",6,65,9],["stone",6,64,10],["stone",6,65,10],["coal_ore",6,64,11],["stone",6,65,11],["stone",6,64,12],["stone",6,65,12],["stone",6,64,13],["stone",6,65,13],["stone",6,64,14],["stone",6,65,14],["coal_ore",7,64,7],["stone",7,64,8],["stone",7,64,10],["stone",7,64,11],["stone",7,64,13],["stone",7,64,14],["log",-2,64,5],["log",-2,65,5],["log",-2,66,5],["log",2,64,5],["log",2,65,5],["log",2,66,5],["planks",-2,67,5],["planks",-1,67,5],["planks",0,67,5],["planks",1,67,5],["planks",2,67,5]]}

Madene yalnız **puanı 10 ve üstünde** olanlar girsin. Puan her oyuncunun kendi defterinde, `puan` satırında duruyor. Seninki şimdi 4.

Durum bloğunun **Hedef** kutusu kimin defterine bakılacağını söyler. İlk hali **Genel**'dir: sunucunun ortak defteri. Orada `puan` diye bir satır yok.

```kurulum
{"scripts": {"maden": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitleDurations(5, 30, 10);\n    p.sendTitle(\"§8Eski Maden\");\n}\n"}, "blocks": [{"id": "region", "ad": "Maden", "x": 0, "y": 64, "z": 10, "gecilir": false, "varlik": false, "etkin": {"kip": "kosul", "bloklar": [], "ifade": ""}, "gecikme": 0, "siklik": 1, "giris": [{"tur": "script", "siklik": 1, "ad": "maden", "fonksiyon": "", "satirici": false, "kod": ""}], "cikis": [], "tik": [], "durumYaz": false, "durum": "", "hedef": "global", "eklemeli": true, "birKez": false, "sekiller": [{"tur": "box", "x": 0, "y": 1, "z": 0.5, "bx": 2, "by": 2, "bz": 3.5}]}]}
```

```gorev
Şartı kur. Sonra 4 puanla dene, sohbetten puanını artır ve yeniden dene.
```

```adimlar
1. Etkin koşuluna **Durum** bloğu ekle; anahtarı, karşılaştırmayı, değeri ve hedefi seç.
2. **Madene yürü**: 4 puanla geri itilmelisin.
3. Sohbete `/mp state add @s puan 10` yaz, yeniden yürü.
```

```cozum
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "puan", "kiyas": ">=", "deger": 10, "metin": "", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("komut:/mp state add @s puan 10"); yap("bolge:gir:0");
```

```baska
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "state(\"puan\", \"@p\") >= 10"};
yap("bolge:itti:0"); yap("komut:/mp state add @s puan 10"); yap("bolge:gir:0");
```

```ipucu
"10 ve üstü" için karşılaştırma `>=` olur. `>` seçersen tam 10 puanı olan dışarıda kalır.
```

```ipucu
Bölgeye giren oyuncu koşulun **öznesidir**.
```

```denetim
dene("9 puanla girilmiyor", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "9 puanı olan oyuncu girdi."); }, {"defter":{"puan":9}});
dene("Tam 10 puanla giriliyor", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "Tam 10 puanı olan giremedi. Karşılaştırma >= olmalı, hedef Özne."); }, {"defter":{"puan":10}});
dene("25 puanla giriliyor", function (d) { d.git(0.5, 10.5); d.olsun(d.baslik().length > 0, "25 puanı olan giremedi."); }, {"defter":{"puan":25}});
dene("Puanı hiç olmayan giremiyor", function (d) { d.git(0.5, 10.5); d.olsun(!d.baslik().length && !d.bolgede(d.ben.x, d.ben.z), "Defterinde puan satırı olmayan oyuncu girdi."); }, {"defter":{}});
dene("Puanını artırıp girdin", function (d) { d.olsun(d.yapti(/^bolge:itti:0/) && d.yapti(/^bolge:gir:0/), "Önce 4 puanla dene, sonra puanını komutla artırıp gir."); });
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "puan", "kiyas": ">=", "deger": 10, "metin": "", "hedef": "global"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

```yanlis
k.blocks[0].etkin = {"kip": "kosul", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "puan", "kiyas": ">", "deger": 10, "metin": "", "hedef": "subject"}], "ifade": ""};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

```yanlis
k.blocks[0].etkin = {"kip": "ifade", "bloklar": [], "ifade": "state(\"puan\") >= 10"};
yap("bolge:itti:0"); yap("bolge:gir:0");
```

## Kendi oyununda yap

```liste
- Bir bölgenin geçilebilirini kapattım, Etkin koşuluna eşya bloğu koydum :: Hayatta kalma modunda dene. Yaratıcı moddaki oyuncu da itilir, seyirci modundaki itilmez.
- Yavaş ve hızlı yürüyerek sınırı zorladım :: Güncelleme sıklığı büyükse hızlı koşan oyuncu biraz içeri girip sonra itilir. Duvar gibi çalışacak bölgede 1 kullan.
- Aynı şartı bir kez blokla, bir kez ifadeyle kurdum :: İkisi aynı sonucu vermeli.
- İfadeyi bilerek bozdum ve sunucu konsoluna baktım :: Oyuncuya hiçbir şey görünmez. Kapın açılmıyorsa ilk bakacağın yer orası.
```

## Son

- Koşul, kod yazmadan "eğer" demektir. Her panelde aynı kutudur.
- **Değil** tersine çevirir, bağ kutusu **ve** ile **veya** arasında seçer.
- Kurmadan önce şartı Türkçe söyle.
- İfadede çift tırnak kullan, "ve" ile "veya" karışıyorsa parantez koy.
- Oyuncunun kendi defteri için hedef **Özne**. İfadede ikinci kutuyu yazmazsan sunucunun defterine bakılır.
