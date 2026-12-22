# Tuş atama ve tuş bypass
slug: tus-atama
seviye: zor
bolum: Yetenek sistemi
sure: 15
simge: lever
ozet: R'ye bas atıl, Q'yu basılı tut güç topla, bırakınca fırla. Yetenekler artık parmağının ucunda.
hedef: Bir scripti klavye tuşuna bağlayacak, basmayı ve bırakmayı ayıracak ve tuşun Minecraft işini gerektiğinde susturacaksın.

Piyanoda her tuşun bir sesi vardır. Klavyende de her tuşun bir işi var: Q eşya atar, E envanteri açar. Bugün boş tuşlara kendi sesini vereceksin, gerekince dolu olanların sesini kısacaksın.

## R'ye bas, atıl
bolumler: settings, scripts
ac: settings
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "tuslar": [], "kontrol": [["tus", "R", "Atıl"]]}
bravo: R'ye basınca sunucu senin adına scripti çalıştırdı. Eşya gerekmedi.

`guc` scriptinde hazır bir `atil` fonksiyonu var: seni baktığın yöne fırlatır. Onu bir tuşa bağlayacaksın.

Tuş listesi **Sunucu ayarları** bölümünün en üstündedir. Her kayıtta bir tuş, bir tetikleyici ve bir koşul durur. Tuşa basan oyuncu, scriptte **özne** (`c.getSubject()`) olur.

```kurulum
{"scripts": {"guc": "function atil(c)\n{\n    var p = c.getSubject(),\n        yon = p.getLook();\n\n    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);\n    toz(c, p);\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n"}, "settings": {}, "hotkeys": []}
```

```gorev
**R** tuşuna `guc` scriptinin `atil` fonksiyonunu bağla. Sonra paneli kapat ve R'ye bas.
```

```adimlar
1. **Sunucu ayarları** bölümünde **Tetikleyici kısayol tuşlarını düzenle...** düğmesine bas.
2. **+ Ekle**. Oyunda bu, listede sağ tık ve **Tetikleyici kısayol tuşu ekle** demektir.
3. **Kısayol tuşu** kutusuna bas, klavyede R'ye bas. Telefonda yanındaki listeden seç.
4. **Tetikleyicileri düzenle...**, **+ Ekle**, **Script**: script `guc`, fonksiyon `atil`.
5. **Tamam**, **Tamam**, **Kapat**. Oyunun altındaki **R** düğmesine ya da klavyende R'ye bas.
```

```cozum
k.hotkeys = [{"tur": "tus", "tus": 19, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "atil", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```baska
k.hotkeys = [{"tur": "tus", "tus": 19, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "atil", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}, {"tur": "tus", "tus": 34, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "atil", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```yanlis
k.hotkeys = [{"tur": "tus", "tus": 19, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```yanlis
k.hotkeys = [{"tur": "tus", "tus": 18, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "atil", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```ipucu
Fonksiyon kutusu boş kalırsa `main` aranır. Bu scriptte `main` yok, tuş sessiz kalır.
```

```denetim
dene("R tuşu atil fonksiyonuna bağlı", function (d) { var t = d.kisayol("R"); d.olsun(t, "R tuşuna atanmış bir şey yok."); d.olsun(t.ad === "guc" && t.fonksiyon === "atil", "R tuşu " + (t.ad ? "\"" + t.ad + "\" scriptinin " + t.fonksiyon + " fonksiyonuna" : "boş bir tetikleyiciye") + " bağlı. guc scriptinin atil fonksiyonu olmalı."); });
dene("Basınca ileri atılıyorsun", function (d) { var z = d.ben.z; d.tus("R", 2); d.bekle(15); d.olsun(d.ben.z - z > 2, "R'ye basıldı ama " + (d.ben.z - z).toFixed(1) + " blok ilerledin."); });
```

## Gücü varsa çalışsın
bolumler: settings, scripts
ac: settings
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "defterGoster": true, "defter": {"guc": 2}, "tuslar": [], "kontrol": [["tus", "R", "Atıl"]]}
bravo: Gücün iki kez yetti, üçüncüde tuş sustu. Kural scriptte değil, tuşun kendi koşulunda.

Her atılış artık defterindeki `guc` sayısından bir yiyor. Ama sıfırın altına da iniyor: güç bitse de R çalışıyor.

Her tuş kaydının **Etkin** alanında bir koşul durur. Koşul tutmazsa tetikleyici hiç çalışmaz. Boş koşul "hep çalışsın" demektir.

```kurulum
{"scripts": {"guc": "function atil(c)\n{\n    var p = c.getSubject(),\n        yon = p.getLook(),\n        kalan = p.getStates().add(\"guc\", -1);\n\n    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);\n    p.sendActionBar(\"§eKalan güç: \" + kalan);\n    toz(c, p);\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n"}, "settings": {}, "hotkeys": [{"tur": "tus", "tus": 19, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "atil", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}]}
```

```gorev
R tuşunun **Etkin** koşuluna yaz: oyuncunun `guc` durumu 0'dan büyükse çalışsın.
```

```adimlar
1. **Tetikleyici kısayol tuşlarını düzenle...**, listeden R kaydını seç.
2. **Etkin** altında **Koşulu düzenle...**, **+ Ekle**, **Durum**.
3. **Durum anahtarı** `guc`, **Karşılaştırma** `>`, **Değer** `0`.
4. **Hedef** kutusunu **Özne** yap. Güç oyuncunun defterinde duruyor.
5. Paneli kapat, R'ye üç kez bas. Üçüncüde kımıldamamalısın.
```

```cozum
k.hotkeys[0].kosul.bloklar = [{"tur": "state", "id": "guc", "kiyas": ">", "deger": 0, "metin": "", "hedef": "subject", "degil": false, "veya": false}];
```

```baska
k.hotkeys[0].kosul.bloklar = [{"tur": "state", "id": "guc", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject", "degil": false, "veya": false}];
```

```yanlis
k.hotkeys[0].kosul.bloklar = [{"tur": "state", "id": "guc", "kiyas": ">", "deger": 0, "metin": "", "hedef": "global", "degil": false, "veya": false}];
```

```yanlis
k.hotkeys[0].kosul.bloklar = [{"tur": "state", "id": "guc", "kiyas": ">=", "deger": 0, "metin": "", "hedef": "subject", "degil": false, "veya": false}];
```

```ipucu
**Hedef** ilk başta sunucunun defterini gösterir. Orada `guc` diye bir satır yok, koşul hiç tutmaz ve tuş ölür.
```

```denetim
dene("Güç varken çalışıyor", function (d) { var z = d.ben.z; d.tus("R", 2); d.bekle(15); d.olsun(d.ben.z - z > 2, "Gücün 2 ama R çalışmadı. Koşulun karşılaştırmasına ve hedefine bak: hedef Özne olmalı."); }, { defter: { guc: 2 } });
dene("Güç bitince susuyor", function (d) { for (var i = 0; i < 3; i++) { d.tus("R", 2); d.bekle(20); } d.olsun(d.puan("guc") === 0, "Gücün 2'ydi, üç kez basınca defterde " + d.puan("guc") + " kaldı. 0'da durmalı."); }, { defter: { guc: 2 } });
```

## Basılı tut, bırakınca fırla
bolumler: scripts, settings
ac: scripts/guc
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "esyalar": ["diamond_sword"], "tuslar": [], "kontrol": [["tus", "Q", "Basılı tut"]]}
bravo: Ne kadar tuttuysan o kadar uzağa. Tek tuş, iki an.

Şimdi Q: basılı tut, güç dolsun, bırakınca fırla. Bunun için iki ana ihtiyacın var: basma ve bırakma.

Tuş kaydındaki **Aç/kapat modu** işaretliyse tetikleyici bırakınca **bir daha** çalışır. Hangisi olduğunu `c.getValue("down")` söyler: basınca 1, bırakınca 0. Tuş basılı dururken ise arada hiçbir şey gelmez, süreyi sen ölçersin.

Basınca olacaklar hazır: saati deftere yazıyor.

```kurulum
{"scripts": {"guc": "function yukle(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates();\n\n    if (c.getValue(\"down\") === 1)\n    {\n        d.setNumber(\"yukle_bas\", Date.now());\n        p.sendActionBar(\"§eGüç toplanıyor...\");\n        return;\n    }\n\n    // buraya bırakınca olacaklar\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n"}, "settings": {}, "hotkeys": []}
```

```gorev
`yukle` fonksiyonunun sonuna bırakma işini yaz: geçen süreyi saniye olarak bul (en çok 2), oyuncuyu baktığı yöne o hızla, yukarı da 0.25 artı sürenin beşte biri kadar fırlat. Sonra Q tuşunu **Aç/kapat modu** açık olarak `yukle` fonksiyonuna bağla.
```

```adimlar
1. `guc` scriptinde süreyi hesapla: `var sure = Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000);`
2. Yönü al ve fırlat: `var yon = p.getLook();` ve `p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);`. Kaydet.
3. **Sunucu ayarları**, **Tetikleyici kısayol tuşlarını düzenle...**, **+ Ekle**: tuş Q, script `guc`, fonksiyon `yukle`.
4. **Aç/kapat modu** kutusunu işaretle.
5. Paneli kapat. Q düğmesini bir saniye basılı tut, bırak.
```

```cozum
k.scripts.guc = "function yukle(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates();\n\n    if (c.getValue(\"down\") === 1)\n    {\n        d.setNumber(\"yukle_bas\", Date.now());\n        p.sendActionBar(\"§eGüç toplanıyor...\");\n        return;\n    }\n\n    var sure = Math.min(2, (Date.now() - d.getNumber(\"yukle_bas\")) / 1000),\n        yon = p.getLook();\n\n    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);\n    p.sendActionBar(\"§a\" + sure.toFixed(1) + \" saniyelik güç\");\n    toz(c, p);\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n";
k.hotkeys = [{"tur": "tus", "tus": 16, "birak": true, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "yukle", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```yanlis
k.scripts.guc = "function yukle(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates();\n\n    if (c.getValue(\"down\") === 1)\n    {\n        d.setNumber(\"yukle_bas\", Date.now());\n        p.sendActionBar(\"§eGüç toplanıyor...\");\n        return;\n    }\n\n    var sure = Math.min(2, (Date.now() - d.getNumber(\"yukle_bas\")) / 1000),\n        yon = p.getLook();\n\n    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);\n    p.sendActionBar(\"§a\" + sure.toFixed(1) + \" saniyelik güç\");\n    toz(c, p);\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n";
k.hotkeys = [{"tur": "tus", "tus": 16, "birak": false, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "yukle", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```yanlis
k.scripts.guc = "function yukle(c)\n{\n    var p = c.getSubject(),\n        d = p.getStates();\n\n    if (c.getValue(\"down\") === 1)\n    {\n        d.setNumber(\"yukle_bas\", Date.now());\n        p.sendActionBar(\"§eGüç toplanıyor...\");\n        return;\n    }\n\n    var sure = 1,\n        yon = p.getLook();\n\n    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);\n    p.sendActionBar(\"§a\" + sure.toFixed(1) + \" saniyelik güç\");\n    toz(c, p);\n}\n\nfunction toz(c, p)\n{\n    var k = p.getPosition();\n\n    c.getWorld().spawnParticles(mappet.getParticleType(\"cloud\"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);\n    c.getWorld().playSound(\"minecraft:entity.enderdragon.flap\", k.x, k.y, k.z, 0.6, 1.4);\n}\n";
k.hotkeys = [{"tur": "tus", "tus": 16, "birak": true, "tetik": [{"tur": "script", "siklik": 1, "ad": "guc", "fonksiyon": "yukle", "satirici": false, "kod": ""}], "kosul": {"kip": "kosul", "bloklar": [], "ifade": ""}}];
```

```ipucu
"Güç toplanıyor" yazıp hiç fırlamıyorsan bırakma olayı gelmiyordur: **Aç/kapat modu** kapalı.
```

```ipucu
`Date.now()` milisaniyedir. Saniye için 1000'e böl, `Math.min(2, ...)` ile iki saniyede kes.
```

```denetim
function firla(d, tick) { var z = d.ben.z; d.tus("Q", tick); d.bekle(30); return d.ben.z - z; }
dene("Bırakınca fırlıyorsun", function (d) { d.olsun(d.kisayol("Q"), "Q tuşuna atanmış bir şey yok."); var n = firla(d, 20); d.olsun(n > 1.5, "Q bir saniye tutuldu ve bırakıldı ama " + n.toFixed(1) + " blok ilerledin."); });
dene("Uzun tutan uzağa gidiyor", function (d) { var a = firla(d, 6), b = firla(d, 30); d.olsun(b > a + 1.5, "Kısa basışta " + a.toFixed(1) + ", uzun basışta " + b.toFixed(1) + " blok gittin. Süre hıza yansımalı."); });
dene("Basarken kımıldamıyorsun", function (d) { var z = d.ben.z; d.tusBas("Q"); d.bekle(15); d.olsun(Math.abs(d.ben.z - z) < 0.3, "Tuşu daha bırakmadan fırladın. Basınca (down 1) yalnız saat yazılmalı."); });
dene("Güç iki saniyede doluyor", function (d) {
  function at(n) { d.ben.x = 0.5; d.ben.z = 0.5; d.ben.vx = d.ben.vz = 0; d.bekle(5); return firla(d, n); }
  var a = at(6), b = at(40), e = at(60);
  d.olsun(b > a + 3 && b < 60, "Tuşa azıcık basınca " + a.toFixed(1) + ", iki saniye basınca " + b.toFixed(1) + " blok gittin. Date.now() saniyeyi değil binde birini sayar, farkı 1000'e böl.");
  d.olsun(Math.abs(e - b) < 1, "İki saniye tutan " + b.toFixed(1) + ", üç saniye tutan " + e.toFixed(1) + " blok gitti. Güç iki saniyede dolmalı: Math.min(2, ...)");
});
```

## Q eşya atmasın
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "esyalar": ["diamond_sword"], "olaylar": {"player_login": "girdi"}, "tuslar": [{"tus": "Q", "fonksiyon": "yukle", "birak": true}], "kontrol": [["tus", "Q", "Basılı tut"], ["fonk", "main", "Kipi aç kapat"], ["kapat", 5, "Kapat aç"], ["tusDurum"]]}
bravo: Kip açıkken Q yalnız senin, kapalıyken Minecraft'ın. Sunucu yeniden açılınca da kaldığı yerden sürüyor.

Geçen adımda fark ettin mi? Q'ya bastığında kılıcın da yere düştü. Tuş hem senin scriptini çalıştırdı hem Minecraft'taki işini yaptı.

`p.setHotkeyOverride(true)` bu işi susturur: atanmış tuşlar artık yalnızca Mappet'e gider. Buna **tuş bypass** denir. Atanmamış tuşlar eskisi gibi çalışır.

İki tuzağı var:

- Açıp kapatmazsan oyuncu bir daha eşya atamaz. Hep bir **kapatma yolu** bırak.
- Oyuncu çıkınca kendiliğinden kapanır. Kipte kalması gerekiyorsa deftere yaz, girişte yeniden aç.

```gorev
`kip(c)` her çalıştığında kipi tersine çevirsin ve deftere `yetenek_kipi` olarak 1 ya da 0 yazsın. `girdi(c)` oyuncu girince defterdeki kipi geri yüklesin.
```

```baslangic
function kip(c)
{
    var p = c.getSubject();

    p.setHotkeyOverride(true);
    p.sendActionBar("§aYetenek kipi açık");
}

function girdi(c)
{

}

function main(c)
{
    kip(c);
}

// ---- Hazır parçalar ----

function yukle(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (c.getValue("down") === 1)
    {
        d.setNumber("yukle_bas", Date.now());
        p.sendActionBar("§eGüç toplanıyor...");
        return;
    }

    var sure = Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000),
        yon = p.getLook();

    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);
    p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");
    toz(c, p);
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```adimlar
1. Şimdiki halin tersini bul: `acik = !p.isHotkeyOverride();`
2. `p.setHotkeyOverride(acik);`
3. Deftere yaz: `p.getStates().setNumber("yetenek_kipi", acik ? 1 : 0);`
4. `girdi` içinde geri yükle: `p.setHotkeyOverride(p.getStates().getNumber("yetenek_kipi") === 1);`
5. **Çalıştır** (kip açılır), Q'ya bas: kılıç elinde kalmalı. **Kipi aç kapat**, Q'ya bas: bu kez düşer.
6. Kipi yeniden aç, **Kapat aç** ile sunucuyu yeniden başlat: kip açık kalmalı.
```

```cozum
function kip(c)
{
    var p = c.getSubject(),
        acik = !p.isHotkeyOverride();

    p.setHotkeyOverride(acik);
    p.getStates().setNumber("yetenek_kipi", acik ? 1 : 0);
    p.sendActionBar(acik ? "§aYetenek kipi açık" : "§7Yetenek kipi kapalı");
}

function girdi(c)
{
    var p = c.getSubject();

    p.setHotkeyOverride(p.getStates().getNumber("yetenek_kipi") === 1);
}

function main(c)
{
    kip(c);
}

// ---- Hazır parçalar ----

function yukle(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (c.getValue("down") === 1)
    {
        d.setNumber("yukle_bas", Date.now());
        p.sendActionBar("§eGüç toplanıyor...");
        return;
    }

    var sure = Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000),
        yon = p.getLook();

    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);
    p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");
    toz(c, p);
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
function kip(c)
{
    var p = c.getSubject(),
        acik = true;

    p.setHotkeyOverride(acik);
    p.getStates().setNumber("yetenek_kipi", acik ? 1 : 0);
    p.sendActionBar(acik ? "§aYetenek kipi açık" : "§7Yetenek kipi kapalı");
}

function girdi(c)
{
    var p = c.getSubject();

    p.setHotkeyOverride(p.getStates().getNumber("yetenek_kipi") === 1);
}

function main(c)
{
    kip(c);
}

// ---- Hazır parçalar ----

function yukle(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (c.getValue("down") === 1)
    {
        d.setNumber("yukle_bas", Date.now());
        p.sendActionBar("§eGüç toplanıyor...");
        return;
    }

    var sure = Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000),
        yon = p.getLook();

    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);
    p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");
    toz(c, p);
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
function kip(c)
{
    var p = c.getSubject(),
        acik = !p.isHotkeyOverride();

    p.setHotkeyOverride(acik);
    p.getStates().setNumber("yetenek_kipi", acik ? 1 : 0);
    p.sendActionBar(acik ? "§aYetenek kipi açık" : "§7Yetenek kipi kapalı");
}

function girdi(c)
{
    var p = c.getSubject();

    p.setHotkeyOverride(true);
}

function main(c)
{
    kip(c);
}

// ---- Hazır parçalar ----

function yukle(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (c.getValue("down") === 1)
    {
        d.setNumber("yukle_bas", Date.now());
        p.sendActionBar("§eGüç toplanıyor...");
        return;
    }

    var sure = Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000),
        yon = p.getLook();

    p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);
    p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");
    toz(c, p);
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```ipucu
`girdi` her giren oyuncu için çalışır. Orada düz `true` yazarsan kipi hiç açmamış oyuncunun da Q tuşu susar.
```

```ipucu
`isHotkeyOverride()` şu anki hali verir. Başına `!` koyunca tersi olur.
```

```denetim
var ORT = { esyalar: ["diamond_sword"], olaylar: { player_login: "girdi" }, tuslar: [{ tus: "Q", fonksiyon: "yukle", birak: true }] };
function kilic(d) { return d.oyuncudaki("diamond_sword"); }
dene("Kip açıkken kılıç elde kalıyor", function (d) { d.calistir(); d.tus("Q", 3); d.olsun(kilic(d) === 1, "Kip açık olmalıydı ama Q kılıcı yere attı."); }, ORT);
dene("Kapatınca Q yine eşya atıyor", function (d) { d.calistir(); d.calistir(); d.olsun(!d.ben.tusBypass, "İkinci çalıştırmada kip kapanmadı. Oyuncu bir daha eşya atamaz."); d.tus("Q", 3); d.olsun(kilic(d) === 0, "Kip kapalı ama Q hâlâ eşya atmıyor."); }, ORT);
dene("Sunucu açılınca kip geri geliyor", function (d) { d.calistir(); d.yenidenBaslat(5); d.bekle(2); d.olsun(d.ben.tusBypass, "Kip açıkken sunucu kapandı. Oyuncu dönünce kip kapalı geldi: girdi defterdeki satıra bakmalı."); }, ORT);
dene("Kapalı kalan kapalı dönüyor", function (d) { d.yenidenBaslat(5); d.bekle(2); d.olsun(!d.ben.tusBypass, "Kipi hiç açmamış oyuncunun tuşları girişte susturuldu."); }, ORT);
```

## Sohbet açıkken?
Oyuncu sohbete "merhaba" yazıyor. İçinde bir R var, R tuşuna da atılma bağlı. Ne olur?

```secenek
- [ ] R harfini yazarken atılır. :: Öyle olsaydı kimse konuşamazdı. Mappet tuşa yalnızca hiçbir ekran açık değilken bakar.
- [x] Hiçbir şey olmaz, yalnız harf yazılır. :: Doğru. Sohbet, envanter, panel ya da menü açıkken tuşlar tetiklenmez. Yalnız oyundayken çalışırlar.
- [ ] Tuş sırada bekler, sohbet kapanınca atılır. :: Sıra tutulmaz. Ekran açıkken basılan tuş kaybolur.
```

## Üç yetenekli tuş takımı
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "can": 8, "tuslar": [{"tus": "G", "script": "harita", "fonksiyon": "ac"}], "kontrol": [["tus", "R", "Atıl"], ["tus", "G", "?"], ["tus", "K", "?"], ["tus", "H", "Şifa"], ["tusDurum"]]}
bravo: Üç tuş, üç yetenek ve başkasının tuşuna saygı. Kaydettiğin an sunucudaki herkes kullanabilir.

Yirmi tuşu panelden tek tek kurmak yerine bir tablo yaz, kodun kursun. `setHotkey(kod, script, fonksiyon, bırakınca)` kaydı sunucu ayarlarına yazar ve **kalıcıdır**. Bir kez çalıştırman yeter, her tick ya da her girişte çağırma.

Tuşlar burada sayıyla geçer: R 19, G 34, H 35, K 37.

Tehlikesi şu: dolu bir tuşa yazarsan eskisini **sormadan ezer**. `getHotkeyScript(kod)` tuşun hangi scripte bağlı olduğunu söyler, boşsa boş yazı verir. G tuşunda şu an `harita` scripti var.

Tuşa saniyede on kez de basılabilir. Bu yüzden her yetenek önce `hazir` diye soruyor. Onu da sen yazacaksın.

```gorev
`kur(c)`: tablodaki her tuşu bu scripte (`c.getScript()`) bağlasın, başka scriptin tuşuna dokunmadan `... tuşu dolu` yazsın. `hazir(p, ad, saniye)`: son kullanımdan bu yana süre dolduysa saati yazıp `true`, dolmadıysa kalanı gösterip `false` versin. Sonra kalkanı boş bir tuşa taşı (K tuşunun numarası 37).
```

```baslangic
var TUSLAR = [
    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },
    { kod: 34, ad: "G", fonksiyon: "kalkan", birak: false },
    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }
];

function kur(c)
{

}

function hazir(p, ad, saniye)
{
    return true;
}

function main(c)
{
    kur(c);
}

// ---- Hazır parçalar ----

function atil(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    if (!hazir(p, "atil", 3)) return;

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p);
}

function kalkan(c)
{
    var p = c.getSubject();

    if (!hazir(p, "kalkan", 10)) return;

    p.getStates().setNumber("kalkan", 3);
    p.sendActionBar("§bKalkan: 3");
}

function sifa(c)
{
    var p = c.getSubject();

    if (!hazir(p, "sifa", 5)) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    p.sendActionBar("§aŞifa: +6");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```adimlar
1. `kur` içinde tabloyu gez, tuşun sahibini sor: `var sahip = sunucu.getHotkeyScript(t.kod);`
2. Sahibi var ve sen değilsen haber ver, geç: `if (sahip && sahip !== c.getScript()) return c.send(...)`
3. Boşsa kur: `sunucu.setHotkey(t.kod, c.getScript(), t.fonksiyon, t.birak);`
4. **Çalıştır**. "G tuşu dolu: harita" yazmalı.
5. Tabloda kalkanın `kod` değerini 37, `ad` değerini `"K"` yap, yeniden **Çalıştır**.
6. `hazir` içinde kalanı bul: `saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000`. 0'dan büyükse yaz ve `return false;`
```

```cozum
var TUSLAR = [
    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },
    { kod: 37, ad: "K", fonksiyon: "kalkan", birak: false },
    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }
];

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    TUSLAR.forEach(function (t)
    {
        var sahip = sunucu.getHotkeyScript(t.kod);

        if (sahip && sahip !== ben) return c.send("§c" + t.ad + " tuşu dolu: §f" + sahip);

        sunucu.setHotkey(t.kod, ben, t.fonksiyon, t.birak);
        c.send("§a" + t.ad + " §7kuruldu: §f" + t.fonksiyon);
    });
}

function hazir(p, ad, saniye)
{
    var d = p.getStates(),
        kalan = saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (kalan > 0)
    {
        p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");

        return false;
    }

    d.setNumber("son_" + ad, Date.now());

    return true;
}

function main(c)
{
    kur(c);
}

// ---- Hazır parçalar ----

function atil(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    if (!hazir(p, "atil", 3)) return;

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p);
}

function kalkan(c)
{
    var p = c.getSubject();

    if (!hazir(p, "kalkan", 10)) return;

    p.getStates().setNumber("kalkan", 3);
    p.sendActionBar("§bKalkan: 3");
}

function sifa(c)
{
    var p = c.getSubject();

    if (!hazir(p, "sifa", 5)) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    p.sendActionBar("§aŞifa: +6");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
var TUSLAR = [
    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },
    { kod: 34, ad: "G", fonksiyon: "kalkan", birak: false },
    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }
];

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    TUSLAR.forEach(function (t)
    {
        var sahip = sunucu.getHotkeyScript(t.kod);

        if (sahip && sahip !== ben) return c.send("§c" + t.ad + " tuşu dolu: §f" + sahip);

        sunucu.setHotkey(t.kod, ben, t.fonksiyon, t.birak);
        c.send("§a" + t.ad + " §7kuruldu: §f" + t.fonksiyon);
    });
}

function hazir(p, ad, saniye)
{
    var d = p.getStates(),
        kalan = saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (kalan > 0)
    {
        p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");

        return false;
    }

    d.setNumber("son_" + ad, Date.now());

    return true;
}

function main(c)
{
    kur(c);
}

// ---- Hazır parçalar ----

function atil(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    if (!hazir(p, "atil", 3)) return;

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p);
}

function kalkan(c)
{
    var p = c.getSubject();

    if (!hazir(p, "kalkan", 10)) return;

    p.getStates().setNumber("kalkan", 3);
    p.sendActionBar("§bKalkan: 3");
}

function sifa(c)
{
    var p = c.getSubject();

    if (!hazir(p, "sifa", 5)) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    p.sendActionBar("§aŞifa: +6");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
var TUSLAR = [
    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },
    { kod: 37, ad: "K", fonksiyon: "kalkan", birak: false },
    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }
];

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    TUSLAR.forEach(function (t)
    {
        var sahip = sunucu.getHotkeyScript(t.kod);

        sunucu.setHotkey(t.kod, ben, t.fonksiyon, t.birak);
        c.send("§a" + t.ad + " §7kuruldu: §f" + t.fonksiyon);
    });
}

function hazir(p, ad, saniye)
{
    var d = p.getStates(),
        kalan = saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (kalan > 0)
    {
        p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");

        return false;
    }

    d.setNumber("son_" + ad, Date.now());

    return true;
}

function main(c)
{
    kur(c);
}

// ---- Hazır parçalar ----

function atil(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    if (!hazir(p, "atil", 3)) return;

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p);
}

function kalkan(c)
{
    var p = c.getSubject();

    if (!hazir(p, "kalkan", 10)) return;

    p.getStates().setNumber("kalkan", 3);
    p.sendActionBar("§bKalkan: 3");
}

function sifa(c)
{
    var p = c.getSubject();

    if (!hazir(p, "sifa", 5)) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    p.sendActionBar("§aŞifa: +6");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
var TUSLAR = [
    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },
    { kod: 37, ad: "K", fonksiyon: "kalkan", birak: false },
    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }
];

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    TUSLAR.forEach(function (t)
    {
        var sahip = sunucu.getHotkeyScript(t.kod);

        if (sahip) return c.send("§c" + t.ad + " tuşu dolu: §f" + sahip);

        sunucu.setHotkey(t.kod, ben, t.fonksiyon, t.birak);
        c.send("§a" + t.ad + " §7kuruldu: §f" + t.fonksiyon);
    });
}

function hazir(p, ad, saniye)
{
    var d = p.getStates(),
        kalan = saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (kalan > 0)
    {
        p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");

        return false;
    }

    return true;
}

function main(c)
{
    kur(c);
}

// ---- Hazır parçalar ----

function atil(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    if (!hazir(p, "atil", 3)) return;

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p);
}

function kalkan(c)
{
    var p = c.getSubject();

    if (!hazir(p, "kalkan", 10)) return;

    p.getStates().setNumber("kalkan", 3);
    p.sendActionBar("§bKalkan: 3");
}

function sifa(c)
{
    var p = c.getSubject();

    if (!hazir(p, "sifa", 5)) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    p.sendActionBar("§aŞifa: +6");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```ipucu
`sahip !== c.getScript()` demezsen ikinci çalıştırmada kendi tuşlarını da "dolu" sanırsın.
```

```ipucu
Kaldırmak için `sunucu.removeHotkey(kod)` var. Yeni bir takım kurarken eski tuşlarını böyle temizlersin.
```

```denetim
function ORT(l) { return { can: 8, tuslar: l || [] }; }
var KODLAR = ["R", "G", "K", "H", "J", "F", "C", "X", "Z", "B", "N", "M", "Y", "U", "I", "O", "P", "L"];
function nerede(d, f) { return KODLAR.filter(function (t) { var x = d.kisayol(t); return x && x.fonksiyon === f; })[0]; }
dene("Üç yetenek üç tuşta", function (d) { d.calistir(); ["atil", "kalkan", "sifa"].forEach(function (f) { d.olsun(nerede(d, f), f + " hiçbir tuşa bağlanmadı."); }); d.tus(nerede(d, "sifa"), 2); d.olsun(d.ben.can === 14, "Şifa tuşuna basınca can 8'den 14'e çıkmalı, şu an " + d.ben.can + "."); }, ORT([{ tus: "G", script: "harita", fonksiyon: "ac" }]));
dene("Başkasının tuşu ezilmiyor", function (d) { d.calistir(); d.olsun(d.kisayol("G") && d.kisayol("G").ad === "harita" && d.kisayol("R").ad === "harita", "R ve G harita scriptine aitti, üstüne yazıldı. Önce getHotkeyScript ile sor."); d.olsun(d.gordu("dolu"), "Dolu tuş ezilmedi ama kimseye haber verilmedi."); }, ORT([{ tus: "G", script: "harita", fonksiyon: "ac" }, { tus: "R", script: "harita", fonksiyon: "yakinlas" }]));
dene("Yeniden kurmak sorun çıkarmıyor", function (d) { d.calistir(); d.temizle(); d.calistir(); d.olsun(!d.gordu("dolu"), "İkinci kurulumda kendi tuşun için \"" + d.sonMesaj() + "\" yazdı. Sahibi bu scriptse dolu sayma."); }, ORT());
dene("Bekleme süresi işliyor", function (d) { d.calistir(); var t = nerede(d, "sifa"); d.ben.can = 1; d.tus(t, 2); d.bekle(10); d.tus(t, 2); d.olsun(d.ben.can === 7, "Şifaya yarım saniye arayla iki kez basıldı, can 1'den " + d.ben.can + " oldu. İkincisi beklemeye takılmalı."); d.bekle(110); d.tus(t, 2); d.olsun(d.ben.can === 13, "5 saniye geçti ama şifa yeniden çalışmadı."); }, ORT());
```

## Zor hali: kısa bas, uzun tut
ortam: {"dunya": "nobet", "kip": 0, "gorus": 1, "tuslar": [{"tus": "R", "fonksiyon": "bas", "birak": true}], "kontrol": [["tus", "R", "Kısa bas ya da tut"]]}
bravo: Aynı tuş, iki yetenek. Uzun basış daha tuşu bırakmadan başlıyor, kısa basış onu tetiklemiyor.

Aynı tuşta iki yetenek: kısa basış **hafif adım**, basılı tutma **ağır atılış**. Ağır olan, sen tuşu bırakmadan, eşik (`ESIK`, 8 tick) dolar dolmaz başlasın.

Bunun için basınca bir iş kurarsın: "8 tick sonra hâlâ basılıysa ağır". Sonra jeton sorusu yine gelir. Oyuncu iki kez hızlı basarsa birinci basışın işi, ikinci basışın ortasında gelir ve onu "uzun tutuldu" sanır.

Tuş kaydı kurulu ve bırakınca da çalışıyor. Defterde `basili`, o anki basışın numarası olsun. Bırakınca ya da ağır atılış başlayınca silinsin.

```gorev
`bas(c)` ve `tut(c, ad, no)` yaz. 8 tickten kısa basışta yalnız `hafif`, daha uzun basışta yalnız `agir` çalışsın.
```

```baslangic
var ESIK = 8;

function bas(c)
{
    var p = c.getSubject();

    if (c.getValue("down") === 1) hafif(c, p);
}

function tut(c, ad, no)
{

}

// ---- Hazır parçalar ----

function hafif(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 0.5, 0.2, yon.z * 0.5);
    c.send("§fHafif adım");
}

function agir(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.6, 0.45, yon.z * 1.6);
    toz(c, p);
    c.send("§6Ağır atılış");
}

function main(c)
{
    c.send("§7R tuşuna kısa bas, sonra basılı tut.");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```adimlar
1. Basınca numara al: `var no = d.add("bas_no", 1);`, deftere yaz: `d.setNumber("basili", no);`
2. İşi kur: `c.scheduleScript(ESIK, function (c2) { tut(c2, ad, no); });` ve `return`.
3. `tut` içinde numara hâlâ aynıysa: `basili` satırını sil, `agir(c, p)` çağır.
4. Bırakınca `basili` duruyorsa sil ve `hafif(c, p)` çağır. Durmuyorsa ağır çoktan çalışmıştır, hiçbir şey yapma.
5. R'ye bir kısa, bir uzun bas. Sonra iki kez hızlı hızlı bas.
```

```cozum
var ESIK = 8;

function bas(c)
{
    var p = c.getSubject(),
        d = p.getStates(),
        ad = p.getName();

    if (c.getValue("down") === 1)
    {
        var no = d.add("bas_no", 1);

        d.setNumber("basili", no);
        c.scheduleScript(ESIK, function (c2) { tut(c2, ad, no); });
        return;
    }

    if (!d.has("basili")) return;

    d.reset("basili");
    hafif(c, p);
}

function tut(c, ad, no)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getStates().getNumber("basili") !== no) return;

    p.getStates().reset("basili");
    agir(c, p);
}

// ---- Hazır parçalar ----

function hafif(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 0.5, 0.2, yon.z * 0.5);
    c.send("§fHafif adım");
}

function agir(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.6, 0.45, yon.z * 1.6);
    toz(c, p);
    c.send("§6Ağır atılış");
}

function main(c)
{
    c.send("§7R tuşuna kısa bas, sonra basılı tut.");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
var ESIK = 8;

function bas(c)
{
    var p = c.getSubject(),
        d = p.getStates(),
        ad = p.getName();

    if (c.getValue("down") === 1)
    {
        d.setNumber("basili", 1);
        c.scheduleScript(ESIK, function (c2) { tut(c2, ad); });
        return;
    }

    if (!d.has("basili")) return;

    d.reset("basili");
    hafif(c, p);
}

function tut(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || !p.getStates().has("basili")) return;

    p.getStates().reset("basili");
    agir(c, p);
}

// ---- Hazır parçalar ----

function hafif(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 0.5, 0.2, yon.z * 0.5);
    c.send("§fHafif adım");
}

function agir(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.6, 0.45, yon.z * 1.6);
    toz(c, p);
    c.send("§6Ağır atılış");
}

function main(c)
{
    c.send("§7R tuşuna kısa bas, sonra basılı tut.");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```yanlis
var ESIK = 8;

function bas(c)
{
    var p = c.getSubject(),
        d = p.getStates(),
        ad = p.getName();

    if (c.getValue("down") === 1)
    {
        var no = d.add("bas_no", 1);

        d.setNumber("basili", no);
        c.scheduleScript(ESIK, function (c2) { tut(c2, ad, no); });
        return;
    }

    d.reset("basili");
    hafif(c, p);
}

function tut(c, ad, no)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getStates().getNumber("basili") !== no) return;

    p.getStates().reset("basili");
    agir(c, p);
}

// ---- Hazır parçalar ----

function hafif(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 0.5, 0.2, yon.z * 0.5);
    c.send("§fHafif adım");
}

function agir(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.6, 0.45, yon.z * 1.6);
    toz(c, p);
    c.send("§6Ağır atılış");
}

function main(c)
{
    c.send("§7R tuşuna kısa bas, sonra basılı tut.");
}

function toz(c, p)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);
}
```

```ipucu
Numarayı saklamak yerine yalnız "basılı" diye 1 yazarsan iki hızlı basışta ağır atılış kendiliğinden çıkar. Birinci basışın işi, ikincinin 1'ini görür.
```

```denetim
var ORT = { tuslar: [{ tus: "R", fonksiyon: "bas", birak: true }] };
function say(d, ne) { return d.sohbet().map(sade).filter(function (s) { return s.indexOf(ne) >= 0; }).length; }
dene("Kısa basış hafif", function (d) { d.tus("R", 3); d.bekle(20); d.olsun(say(d, "hafif") === 1 && say(d, "agir") === 0, "Kısa basışta hafif " + say(d, "hafif") + ", ağır " + say(d, "agir") + " kez çalıştı. 1 ve 0 olmalı."); }, ORT);
dene("Basılı tutma ağır, bırakmadan", function (d) { d.tusBas("R"); d.bekle(12); d.olsun(say(d, "agir") === 1, "Tuş 12 tick basılı duruyor ama ağır atılış başlamadı."); d.tusBirak("R"); d.bekle(5); d.olsun(say(d, "hafif") === 0, "Uzun basışın sonunda bir de hafif adım çalıştı."); }, ORT);
dene("İki hızlı basış ağır sayılmıyor", function (d) { d.tus("R", 3); d.bekle(2); d.tusBas("R"); d.bekle(5); d.olsun(say(d, "agir") === 0, "İkinci basış daha 5 tick sürmüştü, ağır atılış çıktı. Birinci basışın işi onu kendi basışı sanmış."); d.tusBirak("R"); d.bekle(20); d.olsun(say(d, "hafif") === 2 && say(d, "agir") === 0, "İki kısa basışta hafif " + say(d, "hafif") + ", ağır " + say(d, "agir") + " kez çalıştı. 2 ve 0 olmalı."); }, ORT);
```

## Kendi oyununda yap
Tuşlar sunucudaki **herkese** açılır. Önce boş bir deneme dünyasında kur.

```liste
- **Tetikleyici kısayol tuşları düzenleyici** içinde bir kayıt aç ve R'ye `atil` bağla :: Panel `=`, **Sunucu ayarları**. Listede sağ tık, **Tetikleyici kısayol tuşu ekle**. Tuş kutusundayken Esc tuşu boşaltır.
- Sohbeti aç, içinde R geçen bir şey yaz :: Atılmamalısın.
- Kipi aç ve Q'ya bas :: Eşya düşüyorsa Mappet ayarlarında **Sunucu tuşlarımı devralabilsin** kapalı olabilir. Bu izin her oyuncunun kendi elindedir.
- Kip açıkken F3 ve Esc'e bas :: Bunlar hep Minecraft'ındır, bypass onları susturmaz. Mappet'in kendi tuşları da öyle.
- Kurulum scriptini bir kez çalıştır, düzenleyicide tuşları gör :: `setHotkey` ile kurulanlar aynı listede görünür. Koşullarını oradan ekleyebilirsin.
```

## Son

- Tuş kaydı: tuş, tetikleyici, **Etkin** koşulu. Basan oyuncu öznedir.
- **Aç/kapat modu** bırakmayı da bildirir. `down` basınca 1, bırakınca 0.
- `setHotkey` kalıcıdır ve dolu tuşu sormadan ezer. Önce `getHotkeyScript`.
- `setHotkeyOverride(true)` atanmış tuşların Minecraft işini susturur. Kapatma yolunu hep bırak.

Tuşa basınca bir şey oluyor ama çıplak duruyor: ne hazırlık var ne vuruşun ağırlığı. Sıradaki derste yeteneğine bir animasyon vereceksin.
