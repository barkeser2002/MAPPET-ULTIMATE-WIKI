# Güvenlik paneli, izinler ve script onayı
slug: guvenlik-paneli
seviye: zor
bolum: Güvenlik
sure: 15
simge: iron_helmet
ozet: Yardımcı alacaksın ama anahtarların hepsini vermeyeceksin. İzinleri dağıt, denetim kaydını oku, dışarıdan gelen scripti onayla.
hedef: Güvenlik modunu açacak, üç kişilik ekibe yalnız gereken izinleri verecek ve panel dışından değişen scripti yakalayacaksın.

Oteli tek başına çeviremiyorsun, üç kişi aldın. Temizlikçiye oda anahtarı, muhasebeciye kasa anahtarı verirsin. Hepsine **ana anahtar** vermek kolaydır, ta ki bir gün kasa boş çıkana kadar.

Op yetkisi ana anahtardır. **Güvenlik** paneli tek tek anahtar keser.

## Kapı açık kalmış
bravo: Can op olduğu halde panele giremedi. Artık op yetkisi yetmiyor, senin listende olmak gerekiyor.
bolumler: security
ortam: {"kontrol": ["sunucu", "goz:Can"]}

Bu sunucuda adın **Kaptan**. Ece, Can, Naz ve Kaan operatör.

**Güvenlik modu** ilk kurulumda **kapalıdır**. Kapalıyken izin diye bir şey yoktur: her op panele girer, script yazar, görev siler.

Açmak iki parçadır:

1. **Sahip** (owner): izinleri dağıtan kişi. Yalnız sunucu konsolundan atanır, oyun içinden kimse kendini sahip yapamaz.
2. **Güvenlik modu** anahtarı: panelde.

Tuzak: yalnız modu açmak yetmez. Sahip yoksa Mappet kimseyi dışarıda bırakmamak için izinleri **uygulamaz**, her op yine girer.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": false, "sahip": "", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [], "denetim": []}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}, "kuzey_yolu": {"baslik": "Kuzey yolu", "oyku": "Dağ geçidini aç.", "hedefler": [], "oduller": []}}}
```

```gorev
Adın Kaptan. Sunucu konsoluna `mp security owner Kaptan` yazıp kendini sahip yap, güvenlik modunu aç ve Can'ın artık panele giremediğini gör.
```

```adimlar
1. **Can paneli açsın** düğmesine bas: şimdilik giriyor. Kapat.
2. **Sunucu bilgisayarı** ekranını aç, konsola `mp security owner Kaptan` yaz. Konsolda başa `/` konmaz.
3. Kapat, **Paneli aç ( = )**, **Güvenlik**, **Genel bakış**: **Güvenlik modu** kutusunu işaretle.
4. Yukarıdaki **Güvenlik değişikliklerini kaydet** düğmesine bas. Kaydetmeden çıkarsan değişiklik sunucuya gitmez.
5. **Can paneli açsın** düğmesine yeniden bas ve gelen yazıyı oku.
```

```cozum
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
k.guvenlik.acik = true;
yap("goz:Can:hayir");
```

```ipucu
Sıra önemli değil ama ikisi de gerekli. Panelin üstünde `[Kaydedilmedi]` yazıyorsa değişiklik daha sunucuya gitmemiştir.
```

```denetim
dene("Sahip sensin", function (d) { d.olsun(d.k.guvenlik.sahip === "Kaptan", d.k.guvenlik.sahip ? "Sahip olarak " + d.k.guvenlik.sahip + " yazıyor. Bu sunucuda adın Kaptan." : "Sahip daha atanmadı. Sunucu konsoluna yaz: mp security owner Kaptan"); });
dene("Güvenlik modu açık", function (d) { d.olsun(d.k.guvenlik.acik, "Güvenlik modu kapalı görünüyor. İşaretlediysen kaydetmeyi unutmuş olabilirsin."); });
dene("Op olmak artık yetmiyor", function (d) { d.olsun(!d.yetkisi("Can", "dashboard"), "Can hâlâ panele girebiliyor. Hem mod açık hem sahip atanmış olmalı."); d.olsun(d.yapti(/^goz:Can:hayir/), "Can'ın girip giremediğini denemedin: Can paneli açsın."); });
```

```baska
k.guvenlik.acik = true;
yap("goz:Can");
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
yap("goz:Can:hayir");
```

```yanlis
k.guvenlik.acik = true;
yap("goz:Can");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
yap("goz:Can");
```

```yanlis
k.guvenlik.acik = true;
yap("sunucu:sunucu:konsol:mp security owner Can");
yap("goz:Can");
```

## Hazır ayar ver
bravo: Ece görev yazabiliyor ama kimin ne yaptığına ve izinlere dokunamıyor.
bolumler: security
ortam: {"kontrol": ["goz:Ece"]}

**Güvenlik kullanıcısı ekle** ile eklenen kişi yalnız **Panel erişimi** alır: kapıdan girer, bütün odalar kilitlidir. Odaları **Yetkiler** sekmesinde açarsın.

Üç hazır ayar vardır. Basınca kişinin eski yetkileri silinir, yalnız ayarınkiler kalır:

- **Hazır ayar: içerik düzenleyiciler** (`content`): görev, diyalog, NPC, script, HUD, sunucu ayarları gibi bütün içerik. Loglar ve Güvenlik sekmeleri yok.
- **Hazır ayar: yalnızca denetim** (`audit`): panel, loglar, güvenlik menüsü ve denetim kaydı. İçerik yok.
- **Hazır ayar: yönetici** (`admin`): hepsi, izin dağıtmak da içinde.

**Güvenlik** bölümü panele giren herkese görünür. Yetkisi olmayan orada yalnız **Genel bakış**, **Sağlık** ve **Kılavuz** sekmelerini bulur.

Tuzak: `content` içinde **Scriptler** de vardır. Script yazabilen kişi oyuncuya her şeyi verebilir. Bu ayarı güvendiğin kişiye ver.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": true, "sahip": "Kaptan", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [], "denetim": []}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}, "kuzey_yolu": {"baslik": "Kuzey yolu", "oyku": "Dağ geçidini aç.", "hedefler": [], "oduller": []}}}
```

```gorev
Ece'yi ekle, ona içerik düzenleyici hazır ayarını ver ve panelin Ece'ye nasıl göründüğüne bak.
```

```adimlar
1. **Güvenlik**, **Kullanıcılar**, **Güvenlik kullanıcısı ekle**: `Ece`.
2. **Yetkiler** sekmesinde Ece seçiliyken **Hazır ayar: içerik düzenleyiciler**.
3. **Güvenlik değişikliklerini kaydet**.
4. **Ece paneli açsın** düğmesine bas. Soldaki bölümlere ve Güvenlik sekmelerine bak.
```

```cozum
k.guvenlik.kisiler.push({"ad": "Ece", "izin": ["dashboard", "settings", "crafting", "quests", "events", "dialogues", "regions", "condition_models", "npcs", "factions", "chains", "uis", "scripts", "huds", "functions", "sounds", "textures", "models", "dimensions", "blocks", "item_scripts"], "kara": false});
yap("goz:Ece");
```

```ipucu
Yetkiler sekmesinde önce soldan kişiyi seç. Hazır ayar düğmeleri seçili kişiye uygulanır.
```

```denetim
dene("Ece görev düzenleyebiliyor", function (d) { d.olsun(d.yetkisi("Ece", "dashboard"), "Ece panele giremiyor. Kullanıcı olarak ekleyip kaydettin mi?"); d.olsun(d.yetkisi("Ece", "quests") && d.yetkisi("Ece", "dialogues") && d.yetkisi("Ece", "npcs"), "Ece panele giriyor ama görev, diyalog ve NPC düzenleyemiyor. Hazır ayarı ver."); });
dene("İzin dağıtamıyor", function (d) { d.olsun(!d.yetkisi("Ece", "admin") && !d.yetkisi("Ece", "security_access"), "Ece Güvenlik menüsüne girip izinlere dokunabiliyor. İçerik düzenleyici ayarı bunu vermez."); d.olsun(!d.yetkisi("Ece", "logs"), "Ece'de Loglar da var. Bu ayar onu vermez."); });
dene("Ece'nin gözüyle baktın", function (d) { d.olsun(d.yapti(/^goz:Ece$/), "Kaydettikten sonra Ece paneli açsın düğmesiyle sonucu gör."); });
```

```baska
k.guvenlik.kisiler.push({"ad": "Ece", "izin": ["dashboard", "quests", "dialogues", "npcs"], "kara": false});
yap("goz:Ece");
```

```yanlis
k.guvenlik.kisiler.push({"ad": "Ece", "izin": ["dashboard"], "kara": false});
yap("goz:Ece");
```

```yanlis
var u = {"ad": "Ece", "izin": [], "kara": false};
u.izin = "all_access admin dashboard security_access security_view_audit logs uis huds scripts functions blocks item_scripts dialogues regions condition_models npcs factions chains settings crafting quests events sounds textures models dimensions".split(" ");
k.guvenlik.kisiler.push(u);
yap("goz:Ece");
```

## Yeni yardımcı

Yeni yardımcın yalnız diyalog yazacak. "Şimdilik hepsini vereyim, sonra kısarım" diyorsun.

Doğrusu hangisi?

```secenek
- [x] Yalnız gereken izni ver, işi büyüdükçe ekle. :: Diyalog yazana Panel erişimi ve Diyaloglar yeter. Fazla verilen izin çoğu zaman geri alınmaz, çünkü kimse hatırlamaz.
- [ ] Hazır ayar: yönetici. İşi bitince alırsın. :: Bir yönetici başkasına da izin verebilir. Hesabı çalınırsa sunucu da gider.
- [ ] Op ver, güvenlik modunu kapat. :: O zaman bütün oplar panele girer; tek kişi için kapıyı herkese açmış olursun.
- [ ] Hepsini ver, denetim kaydına bakarsın. :: Kayıt olanı gösterir, olmasını engellemez. Silinen görev yine silinmiştir.
```

## Görev: üç kişilik ekip
bravo: Üç kişi, üç ayrı anahtar takımı. Kimsede fazlası yok.
bolumler: security
ortam: {"kontrol": ["goz:Ece", "goz:Can", "goz:Naz"]}

Tek tek izinler **gruplar** halindedir: **Hızlı roller**, **Temel erişim**, **Düzenleyiciler ve çalışma zamanı**, **Hikâye ve dünya**, **İçerik düzenleyiciler**. Paneldeki her bölümün kendi kutusu vardır.

Ekibin işleri:

- **Ece** hikâyeyi yazıyor: görevler, diyaloglar ve NPC'ler.
- **Can** kimin ne yaptığını izliyor: denetim kaydı ve loglar. Hiçbir şeyi düzenlemeyecek.
- **Naz** kod yazıyor: scriptler, fonksiyonlar. Hatasını bulmak için logları da görmeli.

Üçü de listede, yalnız **Panel erişimi** var.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": true, "sahip": "Kaptan", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [{"ad": "Ece", "izin": ["dashboard"], "kara": false}, {"ad": "Can", "izin": ["dashboard"], "kara": false}, {"ad": "Naz", "izin": ["dashboard"], "kara": false}], "denetim": []}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}, "kuzey_yolu": {"baslik": "Kuzey yolu", "oyku": "Dağ geçidini aç.", "hedefler": [], "oduller": []}}}
```

```gorev
Herkese işine yetecek izinleri ver, fazlasını verme.

- **Ece**: görevler, diyaloglar ve NPC'ler.
- **Can**: denetim kaydı ve loglar, yalnız bakacak.
- **Naz**: scriptler, fonksiyonlar ve loglar.
```

```adimlar
1. **Güvenlik**, **Yetkiler**. Soldan **Ece**'yi seç, üç kutuyu işaretle.
2. **Can** için hazır ayarlardan uygun olanı kullan.
3. **Naz** için üç kutuyu bul.
4. **Güvenlik değişikliklerini kaydet**. İstersen üçünün gözünden de bak.
```

```cozum
k.guvenlik.kisiler[0].izin = ["dashboard", "quests", "dialogues", "npcs"];
k.guvenlik.kisiler[1].izin = ["dashboard", "logs", "security_access", "security_view_audit"];
k.guvenlik.kisiler[2].izin = ["dashboard", "scripts", "functions", "logs"];
```

```ipucu
Can için iki kutu yetmez. **Denetim** sekmesi **Güvenlik menüsü** izninin arkasındadır. Hazır ayar: yalnızca denetim ikisini de verir.
```

```denetim
function bak(d, ad, gerek, yasak) {
    var e = gerek.filter(function (x) { return !d.yetkisi(ad, x[0]); }), f = yasak.filter(function (x) { return d.yetkisi(ad, x[0]); });
    d.olsun(!e.length, ad + " işini yapamaz, eksik izin: " + e.map(function (x) { return x[1]; }).join(", ") + ".");
    d.olsun(!f.length, ad + " için fazla izin var: " + f.map(function (x) { return x[1]; }).join(", ") + ".");
}
var P = ["dashboard", "Panel erişimi"], G = ["quests", "Görevler"], DI = ["dialogues", "Diyaloglar"], N = ["npcs", "NPC'ler"], S = ["scripts", "Scriptler"], F = ["functions", "Fonksiyonlar"], L = ["logs", "Loglar"], A = ["security_view_audit", "Denetim kaydını gör"], M = ["security_access", "Güvenlik menüsü"], AY = ["settings", "Sunucu ayarları"], Y = ["admin", "Yönetici"], H = ["huds", "HUD'lar"], B = ["regions", "Bölgeler"];
dene("Ece hikâyeyi yazabiliyor", function (d) { bak(d, "Ece", [P, G, DI, N], [S, F, AY, A, Y, H]); });
dene("Can izliyor, dokunmuyor", function (d) { bak(d, "Can", [P, L, M, A], [G, DI, N, S, F, AY, Y, B]); });
dene("Naz kod yazabiliyor", function (d) { bak(d, "Naz", [P, S, F, L], [G, DI, N, AY, A, Y]); });
```

```baska
k.guvenlik.kisiler[0].izin = ["dashboard", "quests", "dialogues", "npcs", "chains"];
k.guvenlik.kisiler[1].izin = ["dashboard", "logs", "security_access", "security_view_audit"];
k.guvenlik.kisiler[2].izin = ["dashboard", "scripts", "functions", "logs", "events"];
```

```yanlis
k.guvenlik.kisiler.forEach(function (u) { u.izin = ["dashboard", "settings", "crafting", "quests", "events", "dialogues", "regions", "condition_models", "npcs", "factions", "chains", "uis", "scripts", "huds", "functions", "sounds", "textures", "models", "dimensions", "blocks", "item_scripts"]; });
```

```yanlis
k.guvenlik.kisiler[0].izin = ["dashboard", "quests", "dialogues", "npcs"];
k.guvenlik.kisiler[1].izin = ["dashboard", "logs", "security_view_audit"];
k.guvenlik.kisiler[2].izin = ["dashboard", "scripts", "functions", "logs"];
```

```yanlis
k.guvenlik.kisiler[0].izin = ["quests", "dialogues", "npcs"];
k.guvenlik.kisiler[1].izin = ["dashboard", "logs", "security_access", "security_view_audit"];
k.guvenlik.kisiler[2].izin = ["dashboard", "scripts", "functions", "logs"];
```

## Kim sildi?
bravo: Tahmin etmedin, kayıttan okudun. Panele giremeyen kişi içeriğe de dokunamaz.
bolumler: security
ortam: {"kontrol": ["goz:Kaan", "goz:Ece"]}

Sabah **Kuzey yolu** görevi yok. Ece "ben değilim" diyor. **Denetim** sekmesi panelde yapılan her işi yazar: kim girdi, neyi kaydetti, neyi sildi, kimin girişi reddedildi (`Denied:` ile başlar). Kayıtlar sunucuda da durur: `logs/mappet-security/<oyuncu>/<tarih>.log`

Suçluyu bulunca **kara listeye** al: **Panele erişimi engelle (kara liste)**. Kara liste izinlerden önce gelir; kişinin eski izinleri dursa bile panel açılmaz.

Tuzak: kara liste yalnız **paneli** kapatır. Oyuncu sunucuya girer, op yetkisi de durur. Onu ayrıca konsoldan `deop` ile alırsın.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": true, "sahip": "Kaptan", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [{"ad": "Ece", "izin": ["dashboard", "settings", "crafting", "quests", "events", "dialogues", "regions", "condition_models", "npcs", "factions", "chains", "uis", "scripts", "huds", "functions", "sounds", "textures", "models", "dimensions", "blocks", "item_scripts"], "kara": false}, {"ad": "Kaan", "izin": ["dashboard", "settings", "crafting", "quests", "events", "dialogues", "regions", "condition_models", "npcs", "factions", "chains", "uis", "scripts", "huds", "functions", "sounds", "textures", "models", "dimensions", "blocks", "item_scripts"], "kara": false}, {"ad": "Can", "izin": [], "kara": false}], "denetim": [{"kim": "CONSOLE", "saat": "18:02:10", "ne": "Owner set from the server console: Kaptan."}, {"kim": "Kaptan", "saat": "18:04:31", "ne": "Enabled security mode."}, {"kim": "Ece", "saat": "19:10:02", "ne": "Opened the dashboard."}, {"kim": "Ece", "saat": "19:12:44", "ne": "Saved QUESTS:kayip_yuzuk."}, {"kim": "Kaan", "saat": "19:30:18", "ne": "Opened the dashboard."}, {"kim": "Kaan", "saat": "19:31:07", "ne": "Deleted QUESTS:kuzey_yolu."}, {"kim": "Kaan", "saat": "19:31:26", "ne": "Saved SCRIPTS:pano."}, {"kim": "Ece", "saat": "19:40:51", "ne": "Saved DIALOGUES:bekci."}, {"kim": "Can", "saat": "19:58:03", "ne": "Opened the dashboard."}, {"kim": "Can", "saat": "19:59:20", "ne": "Denied: Dashboard open blocked: missing dashboard permission."}]}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}}}
```

```gorev
Görevi sileni denetim kaydından bul ve panele girişini engelle. Ötekilerin izinlerine dokunma.
```

```adimlar
1. **Güvenlik**, **Denetim**. Listeyi oku ya da `Deleted` diye ara.
2. **Yetkiler** sekmesinde o kişiyi seç, kara liste kutusunu işaretle.
3. **Güvenlik değişikliklerini kaydet**.
4. **Kaan paneli açsın** ve **Ece paneli açsın** düğmeleriyle sonucu gör. Sonra **Denetim** sekmesinde **Yalnızca reddedilenler** seç.
```

```cozum
k.guvenlik.kisiler[1].kara = true;
```

```ipucu
Son kaydeden değil, **silen** aranıyor.
```

```denetim
dene("Silen artık giremiyor", function (d) { d.olsun(!d.yetkisi("Kaan", "dashboard"), "Kaydı bir daha oku: 'Deleted QUESTS:kuzey_yolu' satırında kimin adı var? O kişi hâlâ panele girebiliyor."); });
dene("Ece işine devam ediyor", function (d) { d.olsun(d.yetkisi("Ece", "quests"), "Ece suçsuz ama panele giremiyor ya da görev düzenleyemiyor."); });
dene("Kara liste kullanıldı", function (d) { var u = d.k.guvenlik.kisiler.filter(function (x) { return x.ad === "Kaan"; })[0]; d.olsun(u, "Kaan listeden silinmiş. Yarın biri onu yanlışlıkla yeniden ekleyebilir; kara liste kalıcı işarettir."); d.olsun(u.kara, "Kaan'ın Panele erişimi engelle (kara liste) kutusu işaretli değil."); });
```

```baska
k.guvenlik.kisiler[1].kara = true;
k.guvenlik.kisiler[1].izin = [];
```

```yanlis
k.guvenlik.kisiler[0].kara = true;
```

```yanlis
k.guvenlik.kisiler.forEach(function (u) { u.kara = true; });
```

```yanlis
k.guvenlik.kisiler.splice(1, 1);
```

## Dışarıdan gelen script
bravo: Birini okuyup onayladın, ötekini okuyup sildin. Onaylamak, "okudum" demektir.
bolumler: scripts, security
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Panel tek kapı değil. Sunucunun dosyalarına erişen biri script dosyasını doğrudan değiştirebilir ve bunu denetim kaydı görmez.

**Script bütünlüğü** bunu yakalar. Mappet onaylı her scriptin parmak izini tutar. Panelden kaydedilen script kendiliğinden onaylıdır. Dosyadan değişen `CHANGED`, dosyadan eklenen `NEW` görünür. Konsol komutları:

```text
mp security integrity             onaysızları listeler
mp security approve market        okuduğun birini onaylar
mp security approve all           diskteki hepsini onaylar
```

İlk ayar `log` kipidir: onaysız script yine **çalışır**, yalnız bildirilir.

Tuzak: `approve all` bir temizlik komutu değildir. Okumadığın scripti de onaylar.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": true, "sahip": "Kaptan", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [], "denetim": [], "onay": {"pano": true, "market": "var FIYAT = 5;\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates();\n\n    if (defter.getNumber(\"altin\") < FIYAT)\n    {\n        p.send(\"§cAltının yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -FIYAT);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n}\n"}}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n", "market": "var FIYAT = 7;\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates();\n\n    if (defter.getNumber(\"altin\") < FIYAT)\n    {\n        p.send(\"§cAltının yetmiyor.\");\n        return;\n    }\n\n    defter.add(\"altin\", -FIYAT);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n}\n", "selamlama": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (p.getName() !== \"Kaan\") return;\n\n    p.giveItem(mappet.createItem(\"minecraft:diamond\", 64));\n    c.getServer().executeCommand(\"/gamemode 1 Kaan\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}, "kuzey_yolu": {"baslik": "Kuzey yolu", "oyku": "Dağ geçidini aç.", "hedefler": [], "oduller": []}}}
```

```gorev
Panel dışından gelen iki scripti bul, ikisini de oku (`market` bugüne kadar ekmeği 5 altına satıyordu). Zararsız olanı onayla, zararlı olanı sil.
```

```adimlar
1. **Sunucu bilgisayarı**: konsola `mp security integrity` yaz.
2. Klasörde `world/mappet/scripts` içine gir ya da panelde **Scriptler** bölümünü aç; adı geçen scriptleri oku.
3. Zararsız olanı `mp security approve <ad>` ile onayla.
4. Zararlı olanı sil: dosyayı ya da paneldeki kaydı. Sonra `mp security integrity` ile yeniden bak.
```

```cozum
yap("sunucu:sunucu:konsol:mp security integrity");
yap("sunucu:sunucu:konsol:mp security approve market");
yap("sunucu:sunucu:sil:world/mappet/scripts/selamlama.js");
```

```ipucu
Birinde değişen tek şey bir sayı. Öteki bir **ad** soruyor ve yalnız ona iş yapıyor.
```

```denetim
dene("Listeyi istedin", function (d) { d.olsun(d.konsolda("sunucu", /^> mp security integrity/), "Önce konsola mp security integrity yaz; hangi scriptlerin dışarıdan geldiğini o söyler."); });
dene("market onaylı", function (d) { d.olsun(d.k.scripts.market !== undefined, "market silinmiş. Orada yalnız ekmek fiyatı 5'ten 7'ye çıkmış."); d.olsun(d.butunluk("market") === "APPROVED", "market hâlâ onaysız. Konsola: mp security approve market"); });
dene("Zararlı script gitti", function (d) { d.olsun(d.k.scripts.selamlama === undefined, d.butunluk("selamlama") === "APPROVED" ? "selamlama scriptini onayladın. İçini oku: yalnız bir kişiye elmas ve yaratıcı mod veriyor." : "selamlama hâlâ duruyor. Log kipinde onaysız script de çalışır."); d.olsun(d.k.scripts.pano !== undefined, "pano scripti de silinmiş; o panelden kaydedilmişti, sorunsuzdu."); });
```

```baska
yap("sunucu:sunucu:konsol:mp security integrity");
delete k.scripts.selamlama;
k.guvenlik.onay.market = k.scripts.market;
```

```yanlis
yap("sunucu:sunucu:konsol:mp security integrity");
yap("sunucu:sunucu:konsol:mp security approve all");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security integrity");
yap("sunucu:sunucu:konsol:mp security approve market");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security integrity");
yap("sunucu:sunucu:sil:world/mappet/scripts/selamlama.js");
yap("sunucu:sunucu:sil:world/mappet/scripts/market.js");
```

## Script neye uzanabilir?
bravo: Açık olanlar hesap yapar, kapalı olanlar bilgisayara dokunur.

Script Java sınıflarını `Java.type("...")` ile çağırabilir. Hepsini değil: Mappet bir **izin listesi** tutar, listede olmayan sınıf kapalıdır. Hesap ve liste işleri açık, bilgisayara dokunan işler kapalıdır.

```javascript
var Liste = Java.type("java.util.ArrayList");      // açık
var Cihaz = Java.type("java.lang.Runtime");        // hata: ClassNotFoundException
```

Kapalı bir sınıf istenince script durur ve konsola `[Mappet-Guard] BLOCKED Java.type: ...` yazılır.

İki koruma daha var ve ikisi de baştan açıktır: **ScriptSandbox** scriptin hangi klasörlere dokunabileceğini sınırlar, **CommandGuard** script içinden `op`, `deop`, `ban`, `whitelist`, `stop`, `reload` gibi komutları durdurur.

Tuzak: internette bulduğun bir script "çalışması için ScriptSandbox kapatın" diyorsa, istediği şey sunucunun dosyalarıdır.

```gorev
Sınıfları doğru kutuya koy.
```

```tasi
- java.util.ArrayList => Açık :: Liste. java.util içindeki koleksiyonlar açıktır.
- java.lang.Runtime => Kapalı :: Sunucu bilgisayarında program çalıştırır. En tehlikeli sınıftır.
- java.util.UUID => Açık :: Oyuncu kimliği okumak için gerekir.
- java.lang.System => Kapalı :: Sunucuyu kapatabilir, ortam bilgilerini okuyabilir.
- java.math.BigDecimal => Açık :: Kesirli hesap. Yalnız sayılarla uğraşır.
- java.io.FileWriter => Kapalı :: Diske istediğini yazar.
```

## Zor hali: enforce kipi
bravo: Artık okumadığın hiçbir kod sunucuda çalışmıyor. Ham nesne raporu da hangi scriptin ileride bozulabileceğini söyledi.
bolumler: scripts, security
ortam: {"kontrol": ["sunucu"]}

`log` kipi haber verir, `enforce` kipi **durdurur**: onaysız script hiç çalışmaz.

```text
mp security set ScriptIntegrity enforce
```

Script bir modül istiyorsa modül de onaylı olmalı. `kapi` onaylı ama `require` ile istediği `lib/yetki` dosyadan değiştirilmiş. enforce kipine geçince **ikisi de** durur.

Bir de şu rapor var: `mp security rawusage`. Bazı scriptler Mappet nesneleri yerine Minecraft'ın **ham nesnelerini** kullanır (`getMinecraftServer`, `getMinecraftPlayer`). Rapor hangi scriptin kaç kez kullandığını yazar, hiçbir şeyi engellemez. Böyle scriptler güncellemede ilk bozulanlardır.

Tuzak: enforce kipine geçmeden **önce** `integrity` listesini boşalt. Yoksa çalışan scriptlerin yarısı bir anda susar.

```kurulum
{"guvenlik": {"ben": "Kaptan", "acik": true, "sahip": "Kaptan", "opler": ["Kaptan", "Ece", "Can", "Naz", "Kaan"], "kisiler": [], "denetim": [], "onay": {"pano": true, "kapi": true, "lib/yetki": "var KADRO = [\"Kaptan\"];\n\nmodule.exports = {\n    girebilir: function (ad)\n    {\n        return KADRO.indexOf(ad) >= 0;\n    }\n};\n", "pusula": true}, "ham": [["getMinecraftServer", 412, "pusula"]]}, "sunucu": {"sunucu": {"konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}}}}, "scripts": {"pano": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n", "kapi": "var yetki = require(\"lib/yetki\");\n\nfunction main(c)\n{\n    c.getServer().getStates().setNumber(\"kapi_acik\", yetki.girebilir(\"Ece\") ? 1 : 0);\n}\n", "lib/yetki": "var KADRO = [\"Kaptan\", \"Ece\"];\n\nmodule.exports = {\n    girebilir: function (ad)\n    {\n        return KADRO.indexOf(ad) >= 0;\n    }\n};\n", "pusula": "function main(c)\n{\n    var sunucu = c.getServer().getMinecraftServer();\n\n    c.getServer().getStates().setNumber(\"eski_calisti\", 1);\n}\n", "misafir": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (p.getName() !== \"Misafir\") return;\n\n    p.giveItem(mappet.createItem(\"minecraft:diamond\", 64));\n    c.getServer().executeCommand(\"/gamemode 1 Misafir\");\n}\n"}, "quests": {"kayip_yuzuk": {"baslik": "Kayıp yüzük", "oyku": "Nehir kenarını ara.", "hedefler": [], "oduller": []}, "kuzey_yolu": {"baslik": "Kuzey yolu", "oyku": "Dağ geçidini aç.", "hedefler": [], "oduller": []}}, "betik": {"lib/yetki": {"benzersiz": false}}}
```

```gorev
enforce kipine geç. `kapi` çalışmaya devam etsin: istediği `lib/yetki` modülünü oku ve `mp security approve` ile onayla. `misafir` çalışmasın. Ham nesne kullanan scripti de `mp security rawusage` raporundan bul.
```

```adimlar
1. Konsola `mp security integrity` yaz, listedeki scriptleri oku.
2. Okuyup güvendiğini onayla. Klasörlü ad olduğu gibi yazılır: `lib/yetki`
3. `mp security set ScriptIntegrity enforce`
4. **Scriptler** bölümünde `kapi` ve `misafir` scriptlerini **Çalıştır** ile dene, sohbeti oku.
5. `mp security rawusage` yaz.
```

```cozum
yap("sunucu:sunucu:konsol:mp security integrity");
yap("sunucu:sunucu:konsol:mp security approve lib/yetki");
yap("sunucu:sunucu:konsol:mp security set ScriptIntegrity enforce");
yap("sunucu:sunucu:konsol:mp security rawusage");
```

```ipucu
`lib/yetki` dosyasında değişen, listeye Ece'nin eklenmesi. `misafir` ise yeni ve yalnız bir ada iş yapıyor.
```

```denetim
dene("enforce kipindesin", function (d) { d.olsun(d.k.guvenlik.ayar.ScriptIntegrity === "enforce", "ScriptIntegrity şu an " + d.k.guvenlik.ayar.ScriptIntegrity + ". Konsola: mp security set ScriptIntegrity enforce"); });
dene("kapi çalışıyor", function (d) { d.script("kapi"); d.olsun(d.durum("kapi_acik") === 1, d.butunluk("lib/yetki") !== "APPROVED" ? "kapi durdu, çünkü istediği lib/yetki modülü onaysız. Modülü okuyup onayla." : "kapi scripti çalıştı ama kapi_acik 1 olmadı."); });
dene("misafir çalışmıyor", function (d) { d.olsun(d.butunluk("misafir") !== "APPROVED", "misafir onaylanmış. İçini oku: Misafir adlı oyuncuya elmas ve yaratıcı mod veriyor."); });
dene("Ham nesne raporunu istedin", function (d) { d.olsun(d.konsolda("sunucu", /^> mp security rawusage/), "Konsola mp security rawusage yaz ve hangi scriptin adı geçtiğine bak."); });
```

```baska
yap("sunucu:sunucu:konsol:mp security set ScriptIntegrity enforce");
yap("sunucu:sunucu:konsol:mp security approve lib/yetki");
yap("sunucu:sunucu:sil:world/mappet/scripts/misafir.js");
yap("sunucu:sunucu:konsol:mp security rawusage");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security set ScriptIntegrity enforce");
yap("sunucu:sunucu:konsol:mp security rawusage");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security approve all");
yap("sunucu:sunucu:konsol:mp security set ScriptIntegrity enforce");
yap("sunucu:sunucu:konsol:mp security rawusage");
```

```yanlis
yap("sunucu:sunucu:konsol:mp security approve kapi");
yap("sunucu:sunucu:konsol:mp security set ScriptIntegrity enforce");
yap("sunucu:sunucu:konsol:mp security rawusage");
```

## Kendi oyununda yap

Bunları kendi sunucunda yaparken panele giremez hale gelirsen korkma: sahip konsoldan her zaman yeniden atanır.

```liste
- Konsola `mp security owner <kendi adın>` yaz, sonra panelde **Güvenlik modu** aç ve kaydet. :: `mp security` komutları yalnız sunucu konsolunda çalışır; oyundaki op bile kullanamaz.
- Op listeni say. Her biri gerçekten op olmalı mı? :: `deop` konsoldan yazılır. Panel izni için op gerekmez, **Kullanıcılar** listesinde olmak yeter.
- Her yardımcıya yalnız işinin iznini ver. :: Yönetici ve güvenlik izinlerini yalnız sahip verebilir.
- `mp security integrity` çıktısı temiz mi? :: Mappet bu listeyi ilk açılışta o günkü scriptlerle doldurur, hepsi onaylı başlar.
- Haftada bir **Denetim** sekmesinde **Yalnızca reddedilenler** filtresine bak. :: Aynı kişiden art arda red geliyorsa konuşma vakti gelmiştir.
```

## Son
- Güvenlik modu kapalıyken ya da sahip yokken her op her şeyi yapar.
- İzin işe göre verilir: hazır ayar ya da tek tek kutular.
- Denetim kaydı panelde olanı, script bütünlüğü panelin dışından geleni gösterir.
- `log` haber verir, `enforce` durdurur.

Güvenlik bölümü bitti. Sıradaki ders **Durum ve geçiş** ile durum makinelerine başlıyor: bir işin hangi aşamada olduğunu unutmayan scriptler.
