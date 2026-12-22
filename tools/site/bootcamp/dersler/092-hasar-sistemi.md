# Hasar olayı: kalkan, zırh, dokunulmazlık
slug: hasar-sistemi
seviye: zor
bolum: Yetenek sistemi
sure: 15
simge: shield
ozet: Üç vuruş emen bir kalkan, arkadan vuruşta iki kat hasar ve sessizce kaybolan ek hasarın sırrı.
hedef: Hasarın geçtiği iki kapıyı tanıyacak, vuruşu iptal edecek ve ek hasarı kaybolmadan, zincirlenmeden vereceksin.

Bir konser düşün. Önce bahçe kapısında biletin var mı diye bakarlar, sonra salon kapısında montunu alırlar. Bahçe kapısından dönen içeri hiç girmemiştir. Salon kapısından dönen ise bahçeyi çoktan geçmiştir.

Hasarın da iki kapısı var. İkisinde de "dur" diyebilirsin ama olan biten farklıdır.

## Hasarın iki kapısı
bolumler: settings, scripts
ortam: {"dunya": "meydan", "gercekHasar": true, "hasarSayisi": true, "kip": 0, "zirh": ["iron_helmet", "iron_chestplate", "iron_leggings", "iron_boots"], "kontrol": [["saldir", "zombie", 4, "Zombi vursun"], ["acit", "fall", 5, "Yüksekten düş"]], "varliklar": [["zombie", 0.5, 3.2, {"can": 20, "yaw": 180}]]}
bravo: Aynı vuruş, iki sayı. Birincisi zombinin vurduğu, ikincisi zırhından geçebilen.

Üstünde demir zırh var. `gozcu` scripti iki fonksiyon taşıyor: `saldiri` ve `hasar`. İkisi de gelen sayıyı, türünü ve vuranı yazıyor. Eksik olan, onları olaylara bağlamak.

- **Varlık: saldırıya uğradı** vuruş gelir gelmez çalışır. Sayı **ham** sayıdır.
- **Varlık: hasar aldı** zırh ve direnç düşüldükten sonra, can gitmeden hemen önce çalışır.

İkisinde de özne **hasarı yiyen**, nesne **vurandır**. Düşme, yanma gibi hasarlarda vuran yoktur ve `c.getObject()` boş (`null`) gelir.

```kurulum
{"scripts": {"gozcu": "function saldiri(c)\n{\n    yazdir(c, \"§eSaldırı\");\n}\n\nfunction hasar(c)\n{\n    yazdir(c, \"§cHasar\");\n}\n\nfunction yazdir(c, ad)\n{\n    var vuran = c.getObject(),\n        n = Number(c.getValue(\"damage\")).toFixed(1);\n\n    c.send(ad + \": §f\" + n + \" §7\" + c.getValue(\"damageType\") + \", vuran: \" + (vuran ? vuran.getName() : \"yok\"));\n}\n"}, "settings": {}}
```

```gorev
**Sunucu ayarları** bölümünde **Varlık: saldırıya uğradı** olayına `gozcu` scriptinin `saldiri` fonksiyonunu, **Varlık: hasar aldı** olayına `hasar` fonksiyonunu bağla. Sonra **Zombi vursun** ve **Yüksekten düş** düğmelerini dene.
```

```adimlar
1. **Sunucu ayarları** bölümünü aç.
2. **Varlık: saldırıya uğradı** seç, **Tetikleyicileri düzenle...**, **+ Ekle**, **Script**. Script `gozcu`, fonksiyon `saldiri`, sonra **Tamam**.
3. **Varlık: hasar aldı** için de aynısını yap, fonksiyon `hasar`.
4. **Zombi vursun**: iki satır gelir, ikincisindeki sayı daha küçüktür.
5. **Yüksekten düş**: sayılar aynı. Zırh düşmeyi azaltmaz. Vuran da "yok".
```

```cozum
k.settings.entity_attacked = [{"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "saldiri", "satirici": false, "kod": ""}];
k.settings.entity_damaged = [{"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "hasar", "satirici": false, "kod": ""}];
```

```yanlis
k.settings.entity_attacked = [{"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "hasar", "satirici": false, "kod": ""}];
k.settings.entity_damaged = [{"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "saldiri", "satirici": false, "kod": ""}];
```

```yanlis
k.settings.entity_damaged = [{"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "saldiri", "satirici": false, "kod": ""}, {"tur": "script", "siklik": 1, "ad": "gozcu", "fonksiyon": "hasar", "satirici": false, "kod": ""}];
```

```ipucu
Fonksiyon kutusunu boş bırakırsan `main` aranır. Bu scriptte `main` yok, o yüzden adı elle yazman gerekiyor.
```

```denetim
var ZIRHLI = { kip: 0, gercekHasar: true, zirh: ["iron_helmet", "iron_chestplate", "iron_leggings", "iron_boots"], varliklar: [["zombie", 0.5, 3.2]] };
dene("Saldırı ham sayıyı yazıyor", function (d) { d.saldir(d.oyuncu, 4, d.ortam.varliklar[0], "mob"); d.olsun(d.gordu("saldiri: 4.0"), "Zombi 4 vurdu ama \"Saldırı: 4.0\" yazmadı. " + (d.sohbet().length ? "Yazan: " + d.sohbet().map(duz).join(" / ") : "Varlık: saldırıya uğradı olayına bağlı bir şey çalışmadı.")); }, ZIRHLI);
dene("Hasar zırhtan geçeni yazıyor", function (d) { d.saldir(d.oyuncu, 4, d.ortam.varliklar[0], "mob"); d.olsun(d.gordu("hasar: 1.9"), "Zırhtan 1.9 geçti ama \"Hasar: 1.9\" yazmadı. " + (d.sohbet().length ? "Yazan: " + d.sohbet().map(duz).join(" / ") : "Varlık: hasar aldı olayına bağlı bir şey çalışmadı.")); }, ZIRHLI);
dene("Vuranı olmayan hasarda da çalışıyor", function (d) { d.saldir(d.oyuncu, 5, null, "fall"); d.olsun(d.gordu("vuran: yok"), "Düşmede vuran yoktur, script bunu yazmalıydı."); }, ZIRHLI);
```

## Hangi kapı?
bravo: İptal edeceğin kapıyı artık bilerek seçersin: hiç olmamış gibi mi, yalnız can mı gitmesin?

Vuruşun yolu sırayla şöyle: **saldırıya uğradı**, sonra dokunulmazlık denetimi, sonra zırh, sonra **hasar aldı**, en sonda can.

```gorev
Her cümleyi ait olduğu olaya taşı.
```

```tasi
- Zırh düşülmeden önceki sayıyı verir => Saldırıya uğradı :: Zırha henüz sıra gelmedi, ham sayıyı görürsün.
- Zırhtan geçen sayıyı verir => Hasar aldı :: Can bu sayı kadar azalacak.
- İptal edilirse savrulma ve kızarma da olmaz => Saldırıya uğradı :: Bahçe kapısı: vuruş hiç olmamış sayılır.
- İptal edilirse can gitmez ama varlık yine savrulur => Hasar aldı :: Salon kapısı: savrulma çoktan verilmişti.
- Yaratıcı moddaki oyuncuya vurulunca da çalışır => Saldırıya uğradı :: Yaratıcı mod daha sonra bakılan bir kuraldır.
- Dokunulmazlık sırasında gelen eşit vuruşta çalışmaz => Hasar aldı :: O vuruş yolda elendi, bu kapıya hiç varmadı.
```

## Üç vuruşluk kalkan
ortam: {"dunya": "meydan", "gercekHasar": true, "hasarSayisi": true, "taze": true, "olaylar": {"entity_attacked": "saldiri"}, "kontrol": [["saldir", "zombie", 4, "Zombi vursun"], ["vurAd", "zombie", "Zombiye vur"]], "varliklar": [["zombie", 0.5, 3.2, {"can": 20, "yaw": 180}]]}
bravo: Üç vuruş camdan yansıdı, dördüncüsü geçti. Zombinin kendisi kalkansız kaldı.

**Çalıştır** kalkanı açar: defterde `kalkan` 3 olur. Her vuruş kalkandan bir puan yesin ve sana hiç dokunmasın. `saldiri` fonksiyonu **Varlık: saldırıya uğradı** olayına bağlı.

`c.cancel()` vuruşu durdurur. Bu kapıda durdurduğun için savrulma da olmaz, dokunulmazlık da **başlamaz**. Aynı anda vuran üç zombi kalkanı bir anda bitirir. Bunu bilerek kullan.

Bir tuzak var: olay **her varlık** için çalışır. Sen zombiye vurunca özne zombidir ve zombinin defteri yoktur.

```gorev
`saldiri(c)` yaz: özne oyuncuysa ve `kalkan` 0'dan büyükse vuruşu iptal et, kalkanı bir azalt, kalanı ekrana (action bar) `Kalkan: 2` gibi yaz.
```

```baslangic
function saldiri(c)
{

}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```adimlar
1. Özneyi al, oyuncu değilse çık: `if (!p.isPlayer()) return;`
2. Kalkanı oku. 0 ise çık, vuruş normal işlesin.
3. `c.cancel();`
4. Kalkanı bir azalt ve kalanı yaz.
5. **Çalıştır**, dört kez **Zombi vursun**. Sonra **Zombiye vur**: hata çıkmamalı.
```

```cozum
function saldiri(c)
{
    var p = c.getSubject();

    if (!p.isPlayer()) return;

    var kalkan = p.getStates().getNumber("kalkan");

    if (kalkan <= 0) return;

    c.cancel();
    p.getStates().setNumber("kalkan", kalkan - 1);
    p.sendActionBar("§bKalkan: " + (kalkan - 1));
}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```baska
function saldiri(c)
{
    var p = c.getSubject();

    if (!p.isPlayer()) return;

    var kalkan = p.getStates().getNumber("kalkan");

    if (kalkan < 1) return;

    c.cancel();
    p.sendActionBar("§bKalkan: " + p.getStates().add("kalkan", -1));
}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```yanlis
function saldiri(c)
{
    var p = c.getSubject();

    var kalkan = p.getStates().getNumber("kalkan");

    if (kalkan <= 0) return;

    c.cancel();
    p.getStates().setNumber("kalkan", kalkan - 1);
    p.sendActionBar("§bKalkan: " + (kalkan - 1));
}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```yanlis
function saldiri(c)
{
    var p = c.getSubject();

    if (!p.isPlayer()) return;

    var kalkan = p.getStates().getNumber("kalkan");

    c.cancel();
    p.getStates().setNumber("kalkan", kalkan - 1);
    p.sendActionBar("§bKalkan: " + (kalkan - 1));
}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```yanlis
function saldiri(c)
{
    var p = c.getSubject();

    if (!p.isPlayer()) return;

    var kalkan = p.getStates().getNumber("kalkan");

    if (kalkan <= 0) return;

    p.getStates().setNumber("kalkan", kalkan - 1);
    p.sendActionBar("§bKalkan: " + (kalkan - 1));
}

function main(c)
{
    c.getSubject().getStates().setNumber("kalkan", 3);
    c.getSubject().sendActionBar("§bKalkan: 3");
}
```

```ipucu
Kalkanı azaltmayı `if (kalkan <= 0) return;` satırından sonra yap. Önce azaltırsan kalkan eksiye iner.
```

```ipucu
`p.getStates()` zombide `null` verir ve `getNumber` satırında script durur. Önce `isPlayer()` diye sor.
```

```denetim
var DOVUS = { gercekHasar: true, olaylar: { entity_attacked: "saldiri" }, varliklar: [["zombie", 0.5, 3.2]] };
function vur(d) { d.saldir(d.oyuncu, 4, d.ortam.varliklar[0], "mob"); d.bekle(12); return d.ben.can; }
dene("Üç vuruş emiliyor", function (d) { d.calistir(); for (var i = 1; i < 4; i++) { var c = vur(d); d.olsun(c === 20, "Kalkan açıkken " + i + ". vuruş işledi, canın " + c + ". c.cancel() ile durdur."); } d.olsun(d.puan("kalkan") === 0, "Üç vuruştan sonra kalkan 0 olmalı, defterde " + d.puan("kalkan") + " yazıyor."); }, DOVUS);
dene("Dördüncü geçiyor", function (d) { d.calistir(); for (var i = 0; i < 4; i++) vur(d); d.olsun(d.ben.can === 16, "Dördüncü vuruş 4 can götürmeliydi, canın " + d.ben.can + "."); d.olsun(d.puan("kalkan") === 0, "Kalkan bitince 0'da kalmalı, defterde " + d.puan("kalkan") + " yazıyor."); }, DOVUS);
dene("Kalan ekranda yazıyor", function (d) { d.calistir(); d.temizle(); vur(d); d.olsun(d.aksiyon().some(function (s) { return /2/.test(duz(s)); }), "İlk vuruştan sonra ekranda kalan kalkan (2) yazmalı."); }, DOVUS);
dene("Zombiye vurunca hata yok", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.olsun(z._.can < 20, "Zombiye vurdun ama hasar almadı. Kalkan yalnız oyuncular için."); }, DOVUS);
```

## Kaybolan ek hasar
ortam: {"dunya": "meydan", "gercekHasar": true, "hasarSayisi": true, "taze": true, "elde": "stone_sword", "olaylar": {"entity_damaged": "hasar"}, "kontrol": [["vurAd", "zombie", "Zombiye vur"]], "varliklar": [["zombie", 0.5, 3.2, {"can": 60, "yaw": 180}]]}
bravo: Kılıcın sayısı, yarım saniye sonra da ek hasarın sayısı. İkisi de işledi.

Alevli bir kılıç yapıyorsun: her vuruş 3 ek hasar versin. Kod hazır ve doğru görünüyor. **Çalıştır**, **Zombiye vur**: ek hasarın üstünde gri bir yazı çıkıyor, "sayılmadı".

Minecraft yeni vurulan varlığı yaklaşık yarım saniye (10 tick) korur. Bu sürede gelen **eşit ya da küçük** hasarı hiç saymaz, büyük hasarın da yalnızca farkını alır. Buna **dokunulmazlık süresi** denir. Zombiye taş kılıçla vurdun, ardından gelen 3 daha küçük, yok sayıldı.

Mappet hata vermez, hasar sessizce kaybolur. Çare beklemek: ek hasarı 11 tick sonraya koy.

```gorev
Ek hasarı `c.scheduleScript` ile 11 tick sonraya al.
```

```baslangic
function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    v.damageAs(p, 3);
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```adimlar
1. `v.damageAs(p, 3);` satırını bir zamanlanmış işin içine al: `c.scheduleScript(11, function (c2) { v.damageAs(p, 3); });`
2. **Çalıştır**, **Zombiye vur**. Önce kılıcın sayısı, yarım saniye sonra ikinci bir sayı çıkmalı.
3. Vurmadan biraz bekle ve izle. Garip bir şey göreceksin, onu iki adım sonra düzelteceğiz.
```

```cozum
function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        v.damageAs(p, 3);
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```baska
var kilit = false;

function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        kilit = true;

        try
        {
            v.damageAs(p, 3);
        }
        finally
        {
            kilit = false;
        }
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```yanlis
function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    c.scheduleScript(3, function (c2)
    {
        v.damageAs(p, 3);
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```yanlis
function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    v.damageAs(p, 4);
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```ipucu
Süreyi kısaltma: 10 tickten önce gelen küçük hasar yine sayılmaz. 11 güvenli sayıdır.
```

```denetim
var DOVUS = { gercekHasar: true, olaylar: { entity_damaged: "hasar" }, varliklar: [["zombie", 0.5, 3.2, { can: 60 }]] };
dene("Ek hasar işliyor", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(14); var l = d.hasarlar(z); d.olsun(l.length >= 2, "Kılıç " + (l[0] || 0) + " hasar verdi, ek hasar ise sayılmadı. Dokunulmazlık bitmeden geldi."); d.olsun(Math.abs(l[1] - 3) < 0.4, "Ek hasar 3 civarı olmalı, işleyen " + l[1] + "."); }, DOVUS);
dene("Kılıcın kendi hasarı duruyor", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); var l = d.hasarlar(z); d.olsun(l.length === 1 && l[0] > 4, "İlk anda yalnız kılıcın hasarı görünmeli. Görünen: " + (l.join(", ") || "yok")); }, DOVUS);
```

## Neden kayboldu?
Kılıç 5 hasar verdi. Aynı anda 3 ek hasar verdin. Zombinin canından toplam 5 gitti (zırhı azıcığını emdiği için ekranda 4,9 yazar). Ek hasara ne oldu?

```secenek
- [ ] Zombinin zırhı 3 hasarı bütünüyle emdi. :: Zırh hasarı azaltır, sıfırlamaz. Aynı 3 hasar yarım saniye sonra verilince işliyor.
- [x] Yeni vurulan varlık 10 tick boyunca eşit ve küçük hasarı saymaz. :: Doğru. 3, son vuruş olan 5'ten küçük. Aynı anda 8 verseydin yalnızca farkı, yani 3'ü işlerdi.
- [ ] Bir olayın içinde hasar verilemez, Mappet engeller. :: Verilir. Hatta fazla kolay verilir: sıradaki adımda bunun neye yol açtığını göreceksin.
```

## Kendini tetikleyen hasar
ortam: {"dunya": "meydan", "gercekHasar": true, "hasarSayisi": true, "taze": true, "elde": "stone_sword", "olaylar": {"entity_damaged": "hasar"}, "kontrol": [["vurAd", "zombie", "Zombiye vur"], ["sonra", 100, "5 sn geç"]], "varliklar": [["zombie", 0.5, 3.2, {"can": 60, "yaw": 180}]]}
bravo: Bir vuruş, bir ek hasar. Kendi verdiğin hasarı artık tanıyorsun ve ona yeni ek hasar eklemiyorsun.

**Zombiye vur** ve bekle. Zombi yarım saniyede bir hasar almaya devam ediyor, ta ki ölene kadar. Sen bir kez vurmuştun.

Çünkü ek hasar da bir hasardır. **Varlık: hasar aldı** onun için de çalışır, o da yeni bir ek hasar kurar, o da bir yenisini. Hasar olayında hasar veren her script bu tuzağa düşer.

Çare bir **kilit**: "Bu hasarı ben veriyorum" işareti. Hasarı vermeden kaldır, verir vermez indir. `damageAs` olayı hemen, aynı anda çalıştırır. Bu yüzden scriptin tepesinde bir kutu yeter.

```gorev
Tepedeki `kilit` kutusunu kullan: ek hasar verilirken `true` olsun, bitince `false`. `kilit` `true` iken `hasar` hiçbir şey yapmasın. Bir vuruş yalnız bir ek hasar doğursun.
```

```baslangic
var kilit = false;

function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        v.damageAs(p, 3);
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```adimlar
1. İlk koşula kilidi ekle: `if (kilit || !p || !p.isPlayer()) return;`
2. Zamanlanmış işin içinde: `kilit = true;`, sonra hasar, sonra `kilit = false;`
3. Hasar satırı hata verirse kilit takılı kalır. `try { ... } finally { kilit = false; }` ile koru.
4. **Çalıştır**, bir kez **Zombiye vur**, **5 sn geç**. İki sayı çıkmalı, üçüncüsü çıkmamalı.
```

```cozum
var kilit = false;

function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        kilit = true;

        try
        {
            v.damageAs(p, 3);
        }
        finally
        {
            kilit = false;
        }
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```baska
function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("damageType")) !== "player") return;

    c.scheduleScript(11, function (c2)
    {
        v.damageAs(p, 3);
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```yanlis
var kilit = false;

function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        kilit = true;

        try
        {
            v.damageAs(p, 3);
        }
        finally
        {
            c2.send("vuruldu");
        }
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```yanlis
var kilit = false;

function hasar(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    c.scheduleScript(11, function (c2)
    {
        kilit = true;

        try
        {
            v.damageAs(p, 3);
        }
        finally
        {
            kilit = false;
        }
    });
}

function main(c)
{
    c.send("§6Alevli kılıç hazır. Zombiye vur.");
}
```

```ipucu
Kilidi zamanlanmış işin **içinde** kaldır. Dışarıda kaldırırsan 11 tick boyunca kapalı kalır ve araya giren başka vuruşları da yutarsın.
```

```ipucu
Başka bir yol da hasarın türüne bakmaktır. Elle vuruşta `damageType` `player` gelir, `damageAs` ile verilende `mob`. Yalnız `player` olana ek hasar koyarsan zincir kurulmaz.
```

```denetim
var DOVUS = { gercekHasar: true, olaylar: { entity_damaged: "hasar" }, varliklar: [["zombie", 0.5, 3.2, { can: 60 }]] };
dene("Bir vuruş, bir ek hasar", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(100); var l = d.hasarlar(z); d.olsun(l.length > 1, "Ek hasar hiç gelmedi."); d.olsun(l.length === 2, "Bir kez vurdun, zombi " + l.length + " kez hasar aldı. Ek hasar kendini yeniden tetikliyor."); }, DOVUS);
dene("Sonraki vuruşta da çalışıyor", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(40); d.saldir(z, 5, d.oyuncu, "player"); d.bekle(40); var l = d.hasarlar(z); d.olsun(l.length === 4, "İki kez vurdun: 2 kılıç, 2 ek, toplam 4 hasar olmalı. Sayılan: " + l.length + (l.length < 4 ? ". Kilit açılmamış olabilir." : ".")); }, DOVUS);
```

## Zor hali: arkadan vuruş
ortam: {"dunya": "meydan", "gercekHasar": true, "hasarSayisi": true, "taze": true, "elde": "stone_sword", "olaylar": {"entity_attacked": "saldiri"}, "kontrol": [["vurAd", "Nöbetçi", "Yüzü dönük olana vur"], ["vurAd", "Dalgın", "Sırtı dönük olana vur"]], "varliklar": [["zombie", -0.6, 3.2, {"can": 40, "yaw": 180, "ad": "Nöbetçi", "etiket": "Nöbetçi"}], ["zombie", 1.6, 3.2, {"can": 40, "yaw": 0.1, "ad": "Dalgın", "etiket": "Dalgın"}]]}
bravo: Sırtını dönen iki katını yedi. Sayıyı değiştiremediğin yerde vuruşu kendi vuruşunla değiştirdin.

Mappet olayda gelen hasar sayısını **değiştirmene** izin vermez. Yalnızca iptal edebilirsin. İki kat hasar için yol şudur: gelen vuruşu iptal et, yerine iki katını **sen** ver. Zombinin zırhı azıcığını emer: ekranda 5 yerine 4,9, 10 yerine 9,8 görürsün.

Senin verdiğin hasar aynı olayı yeniden çalıştırır, yine kilit gerekir. Kilitsiz bırakırsan hasar katlanarak büyür: 5, 10, 20, 40... Mappet iç içe dördüncü tetikten sonrasını keser ama o zamana kadar hedef çoktan ölmüştür.

"Arkadan" şu demek: ikiniz de **aynı yöne** bakıyorsunuz. İki bakış okunun çarpım toplamı (`a.x * b.x + a.z * b.z`) aynı yönde 1, yan yana 0, yüz yüze -1 verir.

```gorev
`arkadan(v, p)` bakışların çarpım toplamı 0.5'ten büyükse `true` versin. `saldiri(c)` oyuncunun arkadan vuruşunu iptal edip yerine `damageAs` ile iki katını versin, ekrana `ARKADAN!` yazsın.
```

```baslangic
var kilit = false;

function saldiri(c)
{

}

function arkadan(v, p)
{

}

function main(c)
{
    c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");
}
```

```adimlar
1. `arkadan` içinde iki bakışı al: `v.getLook()` ve `p.getLook()`. `return a.x * b.x + a.z * b.z > 0.5;`
2. `saldiri` başında ele: `if (kilit || !p || !p.isPlayer() || !arkadan(v, p)) return;`
3. `c.cancel();` ile gelen vuruşu durdur.
4. Kilitle, `v.damageAs(p, c.getValue("damage") * 2);`, kilidi `finally` içinde aç.
5. `p.sendActionBar("§6§lARKADAN!");`
6. İki zombiye de birer kez vur, sayıları karşılaştır.
```

```cozum
var kilit = false;

function saldiri(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer() || !arkadan(v, p)) return;

    c.cancel();
    kilit = true;

    try
    {
        v.damageAs(p, c.getValue("damage") * 2);
    }
    finally
    {
        kilit = false;
    }

    p.sendActionBar("§6§lARKADAN!");
}

function arkadan(v, p)
{
    var a = v.getLook(),
        b = p.getLook();

    return a.x * b.x + a.z * b.z > 0.5;
}

function main(c)
{
    c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");
}
```

```yanlis
var kilit = false;

function saldiri(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer() || !arkadan(v, p)) return;

    c.cancel();
    kilit = true;

    try
    {
        v.damageAs(p, c.getValue("damage") * 2);
    }
    finally
    {
        kilit = false;
    }

    p.sendActionBar("§6§lARKADAN!");
}

function arkadan(v, p)
{
    var a = v.getLook(),
        b = p.getLook();

    return a.x * b.x + a.z * b.z > 0.5;
}

function main(c)
{
    c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");
}
```

```yanlis
var kilit = false;

function saldiri(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer() || !arkadan(v, p)) return;

    c.cancel();
    kilit = true;

    try
    {
        v.damageAs(p, c.getValue("damage") * 2);
    }
    finally
    {
        kilit = false;
    }

    p.sendActionBar("§6§lARKADAN!");
}

function arkadan(v, p)
{
    var a = v.getLook(),
        b = p.getLook();

    return a.x * b.x + a.z * b.z < 0.5;
}

function main(c)
{
    c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");
}
```

```yanlis
var kilit = false;

function saldiri(c)
{
    var v = c.getSubject(),
        p = c.getObject();

    if (kilit || !p || !p.isPlayer() || !arkadan(v, p)) return;

    kilit = true;

    try
    {
        v.damageAs(p, c.getValue("damage") * 2);
    }
    finally
    {
        kilit = false;
    }

    p.sendActionBar("§6§lARKADAN!");
}

function arkadan(v, p)
{
    var a = v.getLook(),
        b = p.getLook();

    return a.x * b.x + a.z * b.z > 0.5;
}

function main(c)
{
    c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");
}
```

```ipucu
İptal etmezsen iki vuruş üst üste biner: seninki 10 işler, ardından gelen 5 dokunulmazlığa takılır. Can doğru gider ama hedef iki kez vurulmuş sayılır, görev ve efektler iki kez çalışır.
```

```ipucu
`damageAs` zırhı hesaba katar, `damage` katmaz. Zırhlı rakipte de adil olsun istiyorsan `damageAs` kullan.
```

```denetim
function E(yaw) { return { gercekHasar: true, olaylar: { entity_attacked: "saldiri" }, varliklar: [["zombie", 0.5, 3.2, { can: 100, yaw: yaw }]] }; }
function vur(d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(30); return Math.round(100 - z._.can); }
dene("Arkadan iki kat", function (d) { var n = vur(d); d.olsun(n === 10, "Sırtı dönük zombiye 5 vurdun, " + n + " can gitti. 10 olmalı." + (n > 20 ? " Verdiğin hasar kendini yeniden tetikledi." : "")); d.olsun(d.aksiyon().some(function (s) { return /arkadan/i.test(duz(s)); }), "Arkadan vuruşta ekranda \"ARKADAN!\" yazmalı."); }, E(0));
dene("Önden normal", function (d) { var n = vur(d); d.olsun(n === 5, "Sana bakan zombiye 5 vurdun, " + n + " can gitti. 5 olmalı."); }, E(180));
dene("İlk vuruş gerçekten iptal", function (d) { vur(d); var z = d.ortam.varliklar[0]; d.olsun(d.olay("hasaryok").some(function (e) { return e.neden === "iptal"; }), "Gelen vuruş iptal edilmedi, hedef iki kez vurulmuş oldu."); }, E(0));
dene("Yandan vuruş ve başka yönler", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(30); d.olsun(Math.round(100 - z._.can) === 5, "Zombi yana bakıyordu, yandan vuruş iki kat saydı. İki bakış dikse toplam 0 çıkar, 0.5'i geçmez."); d.ben.yaw = 90; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(30); d.olsun(Math.round(100 - z._.can) === 15, "İkiniz de batıya bakıyordunuz, yani sırtı dönüktü; vuruş iki kat olmadı. Toplamda x de z de olmalı: a.x * b.x + a.z * b.z");
  z._.yaw = 45; d.ben.yaw = 100; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(30); d.olsun(Math.round(100 - z._.can) === 25, "Arkadan üçüncü vuruş iki kat olmadı. İki bakışın arası 55 derece, toplam 0.57 çıkar. Hesap doğruysa kilit bir önceki vuruştan sonra açılmamış olabilir.");
  d.ben.yaw = 110; d.saldir(z, 5, d.oyuncu, "player"); d.bekle(30); d.olsun(Math.round(100 - z._.can) === 30, "İki bakışın arası 65 derece, toplam 0.42 çıkar; arkadan sayılmamalıydı."); }, E(90));
```

## Kendi oyununda yap
Bu dersi iki kişiyle denemek en iyisi, ama bir zombi de yeter.

```liste
- `kalkan` scriptini aç, **Varlık: saldırıya uğradı** olayına `saldiri` fonksiyonuyla bağla :: Panel `=`, **Sunucu ayarları**. Kalkanı açan `main` için bir eşya ya da `F6` kullan.
- Hayatta kalma modunda bir zombiye üç kez vurdur :: Yaratıcı modda zombi sana saldırmaz. İlk üçünde kızarma ve savrulma olmamalı.
- Minecraft kalkanını da dene :: Kalkanla karşılanan vuruşta "saldırıya uğradı" çalışır, "hasar aldı" çalışmaz.
- Ek hasarlı kılıcı bir zombide dene, sonra **Loglar** bölümüne bak :: Kilit eksikse zombi kendi kendine ölür. İç içe tetik uyarısı görürsen hasar kendini tetikliyordur.
```

## Son

- **Saldırıya uğradı**: ham sayı, iptal edilirse hiçbir şey olmaz. **Hasar aldı**: zırhtan geçen sayı, iptal edilirse yalnız can gitmez.
- Özne her varlık olabilir, vuran boş olabilir. İkisini de sor.
- Vurulan varlık 10 tick boyunca eşit ve küçük hasarı saymaz. Ek hasar 11 tick sonra.
- Hasar olayında verdiğin hasar olayı yeniden çalıştırır. Kilit koy.

Ateş topun var, kalkanın var, kılıcın var. Hepsi eşyaya sağ tık istiyor. Sıradaki derste onları klavyenin tuşlarına bağlayacaksın.
