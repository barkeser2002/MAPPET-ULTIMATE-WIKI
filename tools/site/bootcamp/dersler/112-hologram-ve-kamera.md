# Havada görüntü ve kamera sahnesi
slug: hologram-ve-kamera
seviye: zor
bolum: Morph ve sahne
sure: 15
simge: ender_eye
ozet: Havaya yazı as, kamerayı kaleye uçur, sonra oyuncuyu tam eski yerine geri bırak.
hedef: Varlık koymadan görüntü gösterecek, kamera sahnesi oynatıp denetimi güvenle geri vereceksin.

Sinemayı düşün. Perdedeki aslan sana dokunamaz, sen de ona dokunamazsın: yalnız görüntüdür. Film bitince ışıklar yanar ve sen hâlâ **aynı koltuktasındır**.

Bugün ikisini de yapacaksın. Önce havaya görüntü asacaksın, sonra oyuncunun gözünü kameraya bağlayıp işi bitince koltuğuna geri oturtacaksın.

## Üç saniyelik yazı
ortam: {"dunya": "kale"}
bravo: Yazı kapının önünde asılı kaldı, süresi dolunca kendi kendine silindi.

`displayMorph` dünyada bir noktaya morph **çizer**. Varlık doğmaz, yalnız görüntü gelir:

```javascript
dunya.displayMorph(morph, sure, x, y, z);
```

Yazı için `label` morph'u kullanılır. İki küçük kuralı var:

- **Süre tick sayısıdır.** 20 tick bir saniyedir.
- Yazı tek yüzlü bir levhadır, arkasından ters görünür. `Billboard:1b` eklersen hep bakana döner.

`label` harfleri isim etiketi kadar küçüktür, uzağa asarsan okunmaz. Morph'ta büyütme ayarı da yoktur; yakına koyarsın.

```gorev
Yazı 3 **saniye** dursun ve her yönden düz okunsun (`Billboard:1b`).
```

```baslangic
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Label:"KARANLIK KALE"}');

    c.getWorld().displayMorph(yazi, 3, 0.5, 66, 3.5);
}
```

```cozum
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Label:"KARANLIK KALE",Billboard:1b}');

    c.getWorld().displayMorph(yazi, 60, 0.5, 66, 3.5);
}
```

```ipucu
3 saniye = 3 x 20 tick. `Billboard:1b` süslü ayraçların içine, virgülle eklenir.
```

```denetim
dene("Üç saniye duruyor", function (d) { d.calistir(); d.bekle(55); d.olsun(d.goruntu().length === 1, "55 tick sonra havada " + d.goruntu().length + " yazı var, bir tane olmalıydı."); });
dene("Sonra kendiliğinden gidiyor", function (d) { d.calistir(); d.bekle(70); d.olsun(!d.goruntu().length, "Üç buçuk saniye geçti, yazı hâlâ duruyor."); });
dene("Bakana dönüyor", function (d) { d.calistir(); var g = d.goruntu()[0]; d.olsun(g && g.tur === "yazi", "Havada yazı yok."); d.olsun(g.kart, "Yazı sabit duruyor, arkadan bakan ters okur. Billboard:1b ekle."); });
```

```yanlis
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Label:"KARANLIK KALE",Billboard:1b}');

    c.getWorld().displayMorph(yazi, 3000, 0.5, 66, 3.5);
}
```

```yanlis
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Label:"KARANLIK KALE",Billboard:1}');

    c.getWorld().displayMorph(yazi, 3, 0.5, 66, 3.5);
}
```

## Yalnız ona görünsün
ortam: {"dunya": "kale", "oyuncular": ["Ece", "Kaan"]}
bravo: Aynı noktada üç yazı var ama herkes yalnız kendininkini görüyor.

Kapıda herkesi **kendi adıyla** karşılayacaksın. Ama kısa biçim yazıyı yakındaki herkese gösterir: adlar üst üste biner.

Uzun biçimde son iki değer kimin göreceğini söyler:

```javascript
dunya.displayMorph(morph, sure, x, y, z, yaw, pitch, menzil, oyuncu);
```

- `menzil`: bu kadar blok içindekiler görür. Kısa biçimde 64'tür.
- `oyuncu`: yalnız o görür. `null` yazarsan menzildeki herkes görür.

**Tuzak:** menzile **çağrı anında** bakılır. Sonradan yaklaşan oyuncu yazıyı görmez.

```gorev
Önce çalıştır ve karışan adlara bak. Sonra her yazıyı yalnız adı yazan oyuncu görsün.
```

```baslangic
function main(c)
{
    var dunya = c.getWorld();

    Java.from(c.getServer().getAllPlayers()).forEach(function (p)
    {
        var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Hoş geldin ' + p.getName() + '"}');

        dunya.displayMorph(yazi, 100, 0.5, 66, 3.5);
    });
}
```

```cozum
function main(c)
{
    var dunya = c.getWorld();

    Java.from(c.getServer().getAllPlayers()).forEach(function (p)
    {
        var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Hoş geldin ' + p.getName() + '"}');

        dunya.displayMorph(yazi, 100, 0.5, 66, 3.5, 0, 0, 64, p);
    });
}
```

```ipucu
Yön önemli değil, yazı zaten bakana dönüyor: `0, 0`. Sonra menzil, en sona oyuncu: `64, p`.
```

```denetim
function gorur(d, p) { return d.goruntu(p).map(function (g) { return g.yazi; }).join(" + "); }
dene("Sen yalnız kendi adını görüyorsun", function (d) { d.calistir(); var g = d.goruntu(); d.olsun(g.length === 1, "Senin ekranında " + g.length + " yazı var: " + gorur(d)); d.olsun(g[0].yazi.indexOf(d.oyuncu.getName()) > 0, "Senin ekranında yazan: " + gorur(d)); });
dene("Ötekiler de kendi adını görüyor", function (d) { d.calistir(); d.ortam.oyuncular.forEach(function (p) { d.olsun(gorur(d, p) === "Hoş geldin " + p.getName(), p.getName() + " şunu görüyor: " + (gorur(d, p) || "hiçbir şey")); }); });
```

```yanlis
function main(c)
{
    var dunya = c.getWorld();

    Java.from(c.getServer().getAllPlayers()).forEach(function (p)
    {
        var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Hoş geldin ' + p.getName() + '"}');

        dunya.displayMorph(yazi, 100, 0.5, 66, 3.5, 0, 0, 64, null);
    });
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Hoş geldin ' + p.getName() + '"}');

    c.getWorld().displayMorph(yazi, 100, 0.5, 66, 3.5, 0, 0, 64, p);
}
```

## Görüntü mü, NPC mi?
Kale beyinin hayaleti kapıda belirecek. `displayMorph` ile mi göstermeli, NPC olarak mı koymalı? Aradaki fark nedir?

```secenek
- [x] Görüntünün canı ve gövdesi yoktur, süresi bitince kaybolur. :: Doğru. Vuramazsın, tıklayamazsın, içinden geçersin. Konuşacaksa ya da dövüşecekse NPC gerekir.
- [ ] Görüntü yalnız yazı olabilir, figür olamaz. :: Her morph görüntü olabilir: insan modeli, resim, blok. Bu dersin sonunda bir figür de göstereceksin.
- [ ] Görüntü sunucuyu yorar, NPC yormaz. :: Tersi. NPC her tick yaşar; görüntü bir kez gönderilir, gerisini oyuncunun ekranı çizer.
```

## Uzun kalsın
ortam: {"dunya": "kale"}
bravo: Bir çağrı bir dakika yetti. Eskisi bir dakikada 1200 paket gönderiyordu.

Tabela bir dakika dursun istiyorsun. Aşağıdaki script onu **her tick yeniden** gösteriyor ve hiç durmuyor.

Görüntü için sunucunun işi yalnız başlangıçtadır: oyuncunun ekranına "şunu şu kadar çiz" diye bir paket gider. Her tick göstermek, o paketi saniyede 20 kez, her oyuncuya yeniden yollamaktır.

**Tuzak:** gönderilen görüntü geri alınamaz, süresi dolana kadar durur. Hep duracak bir tabela için NPC kur; istediğin an silebilirsin.

```gorev
Tabela **tek** çağrıyla tam bir dakika dursun.
```

```baslangic
function tabela(c)
{
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Surlara çıkmak yasak"}');

    c.getWorld().displayMorph(yazi, 2, 0.5, 66, 3.5);

    c.scheduleScript(0, function (c2)
    {
        tabela(c2);
    });
}

function main(c)
{
    tabela(c);
}
```

```cozum
function tabela(c)
{
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Surlara çıkmak yasak"}');

    c.getWorld().displayMorph(yazi, 60 * 20, 0.5, 66, 3.5);
}

function main(c)
{
    tabela(c);
}
```

```ipucu
Bir dakika 60 saniye, 60 x 20 = 1200 tick. `scheduleScript` satırlarına gerek kalmaz.
```

```denetim
dene("Bir dakika duruyor", function (d) { d.calistir(); d.bekle(1190); d.olsun(d.goruntu().length === 1, "59 saniye sonra ekranda " + d.goruntu().length + " tabela var."); });
dene("Tek çağrı", function (d) { d.calistir(); d.bekle(200); var n = d.cagri("displayMorph"); d.olsun(n === 1, "On saniyede displayMorph " + n + " kez çağrıldı. Süreyi uzat, tekrarı kaldır."); });
dene("Bir dakika sonra gidiyor", function (d) { d.calistir(); d.bekle(1215); d.olsun(!d.goruntu().length, "Bir dakika geçti, tabela hâlâ orada."); });
```

```yanlis
function tabela(c)
{
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Surlara çıkmak yasak"}');

    c.getWorld().displayMorph(yazi, 20, 0.5, 66, 3.5);

    c.scheduleScript(19, function (c2)
    {
        tabela(c2);
    });
}

function main(c)
{
    tabela(c);
}
```

```yanlis
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"Surlara çıkmak yasak"}');

    c.getWorld().displayMorph(yazi, 60, 0.5, 66, 3.5);
}
```

## Girene adını göster
ortam: {"dunya": "kale", "konum": [0.5, -6.5], "bolgeler": [{"yer": [0, 1], "r": 2, "giris": "girdi"}], "kontrol": ["yuru"], "yerler": [["Bölgeye gir", 0.5, 0.5], ["Bölgeden çık", 0.5, -6.5, 0]]}
bravo: Kale kendini tanıttı, hem de yalnız gelen kişiye. Gir çık yapan da ekranı yazıyla dolduramıyor.

Yerdeki çerçeve bir bölge. Oyuncu girince `girdi` çalışıyor. Sen o anda kapının üstüne kalenin adını asacaksın.

Bölge sınırında gir çık yapan bir oyuncu olur. Her girişte yeni görüntü gelirse yazılar üst üste biner. Çözüm bir **bekleme**: gösterdiğini state'e yazarsın, süresi dolana kadar yeniden göstermezsin.

`setExpiry(ad, saniye)` state'i o kadar saniye sonra kendisi siler.

```gorev
`girdi` içinde:

- `kale_yazi` state'i varsa hiçbir şey yapma.
- Yoksa onu yaz ve 3 saniye sonra silinsin.
- "KARANLIK KALE" yazısını 60 tick boyunca `0.5, 66.5, 3.5` noktasında yalnız girene göster.

Bitince **Çalıştır**, sonra **Bölgeye gir** düğmesiyle dene.
```

```baslangic
function girdi(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Color:16763904,Label:"KARANLIK KALE"}');

    // Burası senin
}

function main(c)
{
    girdi(c);
}
```

```cozum
function girdi(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Color:16763904,Label:"KARANLIK KALE"}');

    if (st.has("kale_yazi")) return;

    st.setNumber("kale_yazi", 1);
    st.setExpiry("kale_yazi", 3);

    c.getWorld().displayMorph(yazi, 60, 0.5, 66.5, 3.5, 0, 0, 64, p);
}

function main(c)
{
    girdi(c);
}
```

```ipucu
Önce kapı: `if (st.has("kale_yazi")) return;`
```

```ipucu
Yalnız girene: uzun biçim, son iki değer `64, p`.
```

```denetim
dene("Girince ad beliriyor", function (d) { d.git(0.5, 0.5); var g = d.goruntu(); d.olsun(g.length === 1, "Bölgeye girince ekranda " + g.length + " yazı var."); d.olsun(/KARANLIK KALE/.test(g[0].yazi), "Yazan: " + g[0].yazi); d.olsun(Math.abs(g[0].z - 3.5) < 1 && g[0].y >= 65.5, "Yazı kapının üstünde değil: " + [g[0].x, g[0].y, g[0].z].join(", ")); });
dene("Başkası görmüyor", function (d) { var e = d.baskasi("Ece", 3.5, 64, -2.5); d.git(0.5, 0.5); d.olsun(!d.goruntu(e).length, "Bölgeye sen girdin, yazı Ece'nin ekranına da geldi."); d.olsun(d.goruntu().length, "Giren oyuncu yazıyı görmedi."); });
dene("Gir çık yapınca birikmiyor", function (d) { d.calistir("girdi"); d.bekle(5); d.calistir("girdi"); d.bekle(5); d.calistir("girdi"); d.olsun(d.goruntu().length === 1, "Üst üste üç giriş, ekranda " + d.goruntu().length + " yazı. State'e bakıp geri dön."); });
dene("Sonra yine çalışıyor", function (d) { d.calistir("girdi"); d.bekle(90); d.olsun(!d.goruntu().length, "Dört buçuk saniye sonra yazı hâlâ orada."); d.calistir("girdi"); d.olsun(d.goruntu().length === 1, "Dört buçuk saniye sonra yeniden girdi, yazı gelmedi. State'in süresini saniye olarak yaz."); });
```

```yanlis
function girdi(c)
{
    var p = c.getSubject();
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"KARANLIK KALE"}');

    c.getWorld().displayMorph(yazi, 60, 0.5, 66.5, 3.5);
}

function main(c)
{
    girdi(c);
}
```

```yanlis
function girdi(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var yazi = mappet.createMorph('{Name:"label",Billboard:1b,Label:"KARANLIK KALE"}');

    if (st.has("kale_yazi")) return;

    st.setNumber("kale_yazi", 1);
    st.setExpiry("kale_yazi", 60);

    c.getWorld().displayMorph(yazi, 60, 0.5, 66.5, 3.5, 0, 0, 64, p);
}

function main(c)
{
    girdi(c);
}
```

## Kamerayı uçur
ortam: {"taze": true, "basaDon": true, "dunya": "kale", "sahneler": {"kale_turu": {"sure": 120, "kare": [[0, 0.5, 66, 0, -0.0, -0.0], [40, 0.5, 74, -5, -0.0, 36.0], [120, -9, 74, 13, -126.4, 34.1]]}}}
bravo: Sahne bitti, oyuncu aynı yerde, aynı yöne bakıyor ve aynı modda. Koltuğuna geri oturdu.

Kamera yolculuğunu **Aperture** modu kaydeder, sen adıyla oynatırsın: `p.playScene("kale_turu")`. Bizim sahnemiz 120 tick sürüyor, taklit oyun onu biliyor.

`playScene` yalnız **oynatır**. Sahne sırasında oyuncunun kendisi kamerayla birlikte uçar. Bitince olduğu yerde kalır: havada.

Bir sahne üç iştir:

1. **Hazırla:** yerini, baktığı yönü ve oyun modunu sakla. Sonra izleyici moduna (3) al: vurulmaz, bloğa takılmaz.
2. **Oynat.**
3. **Topla:** süre dolunca sakladıklarını geri ver.

Aperture sahne başlarken oyuncunun adına `/gamemode 3` yazar. Yetkisiz oyuncuda bu komut çalışmaz. Modu sen değiştirirsen yetki gerekmez.

```gorev
Önce çalıştır: oyuncu sahne bitince nerede kaldı? Sonra üç işi de yaz:

1. Hazırla: yerini, yönünü ve modunu sakla, sonra izleyici moduna al: `p.setGameMode(3)`.
2. Oynat.
3. Topla: `SURE + 2` tick sonra sakladıklarını geri ver.
```

```baslangic
var SURE = 120;

function main(c)
{
    var p = c.getSubject();

    p.playScene("kale_turu");
}
```

```cozum
var SURE = 120;

function main(c)
{
    var p = c.getSubject();
    var yer = p.getPosition();
    var yon = p.getRotations();
    var kip = p.getGameMode();

    p.setGameMode(3);
    p.playScene("kale_turu");

    c.scheduleScript(SURE + 2, function (c2)
    {
        p.setPosition(yer.x, yer.y, yer.z);
        p.setRotations(yon.x, yon.y, yon.z);
        p.setGameMode(kip);
    });
}
```

```ipucu
Sakla: `var yer = p.getPosition();`, `var yon = p.getRotations();`, `var kip = p.getGameMode();`
```

```ipucu
Yön `p.setRotations(yon.x, yon.y, yon.z)` ile geri verilir: eğim, dönüş, kafa dönüşü.
```

```denetim
dene("Sahne izleyici modunda oynuyor", function (d) { d.calistir(); d.bekle(10); d.olsun(d.cekimde() === "kale_turu", "On tick sonra sahne oynamıyor."); d.olsun(d.ben.kip === 3, "Sahne sırasında mod " + d.ben.kip + ". İzleyici modu 3 olmalıydı."); });
dene("Yerine ve yönüne dönüyor", function (d) { d.isinla(3.5, -2.5); d.ben.yaw = 40; d.ben.pitch = 12; d.calistir(); d.bekle(140); d.olsun(Math.hypot(d.ben.x - 3.5, d.ben.z + 2.5) < 0.5 && Math.abs(d.ben.y - 64) < 0.5, "Oyuncu 3.5, 64, -2.5 noktasındaydı, şimdi " + [d.ben.x.toFixed(1), d.ben.y.toFixed(1), d.ben.z.toFixed(1)].join(", ")); d.olsun(Math.abs(d.ben.yaw - 40) < 1 && Math.abs(d.ben.pitch - 12) < 1, "Bakışı değişti: dönüş " + Math.round(d.ben.yaw) + " (40 olmalıydı), eğim " + Math.round(d.ben.pitch) + " (12 olmalıydı)."); });
dene("Eski moduna dönüyor", function (d) { d.calistir(); d.bekle(140); d.olsun(d.ben.kip === 0, "Hayatta kalma modundaydı, şimdi modu " + d.ben.kip + "."); });
dene("Yaratıcıysa yaratıcı kalıyor", function (d) { d.ben.kip = 1; d.calistir(); d.bekle(140); d.olsun(d.ben.kip === 1, "Yaratıcı modundaydı (1), şimdi modu " + d.ben.kip + ". Modu da sakla."); });
```

```yanlis
var SURE = 120;

function main(c)
{
    var p = c.getSubject();
    var yer = p.getPosition();

    p.setGameMode(3);
    p.playScene("kale_turu");

    c.scheduleScript(SURE + 2, function (c2)
    {
        p.setPosition(yer.x, yer.y, yer.z);
        p.setGameMode(0);
    });
}
```

```yanlis
var SURE = 120;

function main(c)
{
    var p = c.getSubject();
    var yer = p.getPosition();
    var yon = p.getRotations();
    var kip = p.getGameMode();

    p.setGameMode(3);
    p.playScene("kale_turu");

    c.scheduleScript(6, function (c2)
    {
        p.setPosition(yer.x, yer.y, yer.z);
        p.setRotations(yon.x, yon.y, yon.z);
        p.setGameMode(kip);
    });
}
```

## Atlayan ve çıkan
ortam: {"taze": true, "basaDon": true, "dunya": "kale", "kontrol": ["egil"], "sahneler": {"kale_turu": {"sure": 120, "kare": [[0, 0.5, 66, 0, -0.0, -0.0], [40, 0.5, 74, -5, -0.0, 36.0], [120, -9, 74, 13, -126.4, 34.1]]}}}
bravo: Tek kapanış, üç yol: süre doldu, eğildi ya da oyundan çıkıp girdi. Hepsi aynı fonksiyondan geçiyor.

Sahneyi beşinci kez gören oyuncu beklemek istemez: **eğilince** geçilsin. Bir de sahnenin ortasında oyundan çıkan var. Yeniden girdiğinde izleyici modunda, havada kalır.

İkisinin çözümü aynıdır. Eski hali değişkende değil **state'te** tutarsın, toplamayı tek bir `bitir(p)` fonksiyonuna koyarsın. State silinmişse sahne zaten kapanmıştır; `bitir` ikinci kez bir şey yapmaz.

`girdi(c)` fonksiyonunu gerçek oyunda **Oyuncu: giriş yaptı** tetikleyicisine bağlarsın.

```gorev
Üç eksik var:

- `bitir`: `sahne` state'i yoksa dön. Varsa sahneyi `p.stopScene()` ile durdur, state'i sil, eskileri geri ver.
- `bekci`: oyuncu eğilmişse (`p.isSneaking()`) ya da süre dolmuşsa `bitir(p)` çağır.
- `girdi`: yarım kalmış sahneyi bitir.
```

```baslangic
var SURE = 120;

function bitir(p)
{
    var st = p.getStates();
    var eski = JSON.parse(st.getString("sahne"));

    p.setPosition(eski.x, eski.y, eski.z);
    p.setRotations(eski.egim, eski.yon, eski.yon);
    p.setGameMode(eski.kip);
}

function bekci(c, ad, kalan)
{
    c.scheduleScript(2, function (c2)
    {
        var p = c2.getServer().getPlayer(ad);

        if (!p || !p.getStates().has("sahne")) return;

        if (kalan <= 0) bitir(p);
        else bekci(c2, ad, kalan - 3);
    });
}

function girdi(c)
{
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var k = p.getPosition();
    var y = p.getRotations();

    if (st.has("sahne")) return;

    st.setString("sahne", JSON.stringify({ x: k.x, y: k.y, z: k.z, egim: y.x, yon: y.y, kip: p.getGameMode() }));

    p.setGameMode(3);
    p.playScene("kale_turu");
    bekci(c, p.getName(), SURE);
}
```

```cozum
var SURE = 120;

function bitir(p)
{
    var st = p.getStates();

    if (!st.has("sahne")) return;

    var eski = JSON.parse(st.getString("sahne"));

    st.reset("sahne");
    p.stopScene();
    p.setPosition(eski.x, eski.y, eski.z);
    p.setRotations(eski.egim, eski.yon, eski.yon);
    p.setGameMode(eski.kip);
}

function bekci(c, ad, kalan)
{
    c.scheduleScript(2, function (c2)
    {
        var p = c2.getServer().getPlayer(ad);

        if (!p || !p.getStates().has("sahne")) return;

        if (kalan <= 0 || p.isSneaking()) bitir(p);
        else bekci(c2, ad, kalan - 3);
    });
}

function girdi(c)
{
    bitir(c.getSubject());
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var k = p.getPosition();
    var y = p.getRotations();

    if (st.has("sahne")) return;

    st.setString("sahne", JSON.stringify({ x: k.x, y: k.y, z: k.z, egim: y.x, yon: y.y, kip: p.getGameMode() }));

    p.setGameMode(3);
    p.playScene("kale_turu");
    bekci(c, p.getName(), SURE);
}
```

```ipucu
State'i silmek: `st.reset("sahne");`. Bunu yazmazsan oyuncu bir daha hiç sahne göremez.
```

```ipucu
`girdi` tek satırdır: `bitir(c.getSubject());`
```

```denetim
function yer(d) { return [d.ben.x.toFixed(1), d.ben.y.toFixed(1), d.ben.z.toFixed(1)].join(", "); }
dene("Kendi bitince iki kez de oynuyor", function (d) { var i; for (i = 0; i < 2; i++) { d.calistir(); d.bekle(10); d.olsun(d.cekimde(), (i ? "İkinci" : "Birinci") + " seferde sahne başlamadı. Bitince state'i sil."); d.bekle(140); d.olsun(!d.cekimde() && d.ben.kip === 0 && Math.abs(d.ben.x - 0.5) < 0.5, "Sahne bitti, oyuncu " + yer(d) + " noktasında, modu " + d.ben.kip + "."); } });
dene("Eğilince geçiyor", function (d) { d.calistir(); d.bekle(20); d.ben.egil = true; d.bekle(5); d.olsun(!d.cekimde(), "Oyuncu eğildi ama sahne sürüyor."); d.olsun(d.ben.kip === 0 && Math.abs(d.ben.x - 0.5) < 0.5 && Math.abs(d.ben.y - 64) < 0.5, "Sahne geçildi, oyuncu " + yer(d) + " noktasında, modu " + d.ben.kip + "."); });
dene("Geçince sonradan geri çekilmiyor", function (d) { d.calistir(); d.bekle(20); d.ben.egil = true; d.bekle(5); d.ben.egil = false; d.isinla(5.5, -3.5); d.bekle(150); d.olsun(Math.abs(d.ben.x - 5.5) < 0.5, "Oyuncu sahneyi geçip yürüdü, sonra eski yerine geri çekildi. bitir ikinci kez çalışmamalı."); });
dene("Yarıda çıkan yerine dönüyor", function (d) { d.isinla(3.5, -2.5); d.calistir(); d.bekle(30); d.cik(); d.bekle(5); d.ortam.oyuncular.push(d.oyuncu); d.calistir("girdi"); d.bekle(3); d.olsun(d.ben.kip === 0, "Yeniden girdi, modu " + d.ben.kip + ". girdi yarım kalan sahneyi bitirmeli."); d.olsun(Math.abs(d.ben.x - 3.5) < 0.5 && Math.abs(d.ben.y - 64) < 0.5, "Yeniden girdi, 3.5, 64, -2.5 yerine " + yer(d) + " noktasında."); d.calistir("girdi"); });
```

```yanlis
var SURE = 120;

function bitir(p)
{
    var eski = JSON.parse(p.getStates().getString("sahne"));

    p.stopScene();
    p.setPosition(eski.x, eski.y, eski.z);
    p.setRotations(eski.egim, eski.yon, eski.yon);
    p.setGameMode(eski.kip);
}

function bekci(c, ad, kalan)
{
    c.scheduleScript(2, function (c2)
    {
        var p = c2.getServer().getPlayer(ad);

        if (!p) return;

        if (kalan <= 0 || p.isSneaking()) bitir(p);
        else bekci(c2, ad, kalan - 3);
    });
}

function girdi(c)
{
    bitir(c.getSubject());
}

function main(c)
{
    var p = c.getSubject();
    var k = p.getPosition();
    var y = p.getRotations();

    p.getStates().setString("sahne", JSON.stringify({ x: k.x, y: k.y, z: k.z, egim: y.x, yon: y.y, kip: p.getGameMode() }));

    p.setGameMode(3);
    p.playScene("kale_turu");
    bekci(c, p.getName(), SURE);
    c.scheduleScript(SURE + 2, function (c2) { bitir(p); });
}
```

```yanlis
var SURE = 120;

function bitir(p)
{
    var st = p.getStates();

    if (!st.has("sahne")) return;

    var eski = JSON.parse(st.getString("sahne"));

    st.reset("sahne");
    p.setPosition(eski.x, eski.y, eski.z);
    p.setRotations(eski.egim, eski.yon, eski.yon);
    p.setGameMode(eski.kip);
}

function bekci(c, ad, kalan)
{
    c.scheduleScript(2, function (c2)
    {
        var p = c2.getServer().getPlayer(ad);

        if (!p || !p.getStates().has("sahne")) return;

        if (kalan <= 0 || p.isSneaking()) bitir(p);
        else bekci(c2, ad, kalan - 3);
    });
}

function girdi(c)
{
    bitir(c.getSubject());
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var k = p.getPosition();
    var y = p.getRotations();

    if (st.has("sahne")) return;

    st.setString("sahne", JSON.stringify({ x: k.x, y: k.y, z: k.z, egim: y.x, yon: y.y, kip: p.getGameMode() }));

    p.setGameMode(3);
    p.playScene("kale_turu");
    bekci(c, p.getName(), SURE);
}
```

## Zor hali: gözü üstünde
ortam: {"dunya": "kale", "kontrol": ["yuru"], "yerler": [["Sola yürü", 4.5, 0.5, 58], ["Sağa yürü", -3.5, 0.5, -58]]}
bravo: Kale beyi yürürken bile sana bakıyor. Aynı açı hesabı kuleyi de, kamerayı da hedefe döndürür.

Figürün `Billboard` ayarı yoktur, kendi yönünde durur. Bakmasını istiyorsan `yaw` değerini sen hesaplarsın. Minecraft'ta `yaw` 0 iken +z yönüne bakılır, sayı büyüdükçe **eksi x** yönüne dönülür:

```javascript
var yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
```

`dx`, `dz` **bakandan bakılana** giden oktur.

Oyuncu yürüyünce bu açı eskir. Kural "her tick gösterme" idi ama hareket eden bir şeyde görüntüyü yenilemek gerekir. Orta yol: 5 tickte bir yenile, her birini 7 tick göster. 2 ticklik pay, bir paket gecikirse figürün yanıp sönmesini önler.

```gorev
`yon(x, z, p)` o noktadan oyuncuya bakan `yaw` değerini döndürsün: `Math.atan2(-dx, dz) * 180 / Math.PI`. `dx`, `dz` noktadan oyuncuya giden oktur. `main` figürü 100 tick boyunca 5 tickte bir, 7'şer tick göstersin.
```

```baslangic
var X = 0.5;
var Z = 4;

function yon(x, z, p)
{
    return 0;
}

function main(c)
{
    var p = c.getSubject();
    var bey = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}');

    c.getWorld().displayMorph(bey, 100, X, 64, Z, yon(X, Z, p), 0, 64, null);
}
```

```cozum
var X = 0.5;
var Z = 4;

function yon(x, z, p)
{
    var k = p.getPosition();

    return Math.atan2(-(k.x - x), k.z - z) * 180 / Math.PI;
}

function main(c)
{
    var p = c.getSubject();
    var bey = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}');

    for (var i = 0; i < 20; i++)
    {
        c.scheduleScript(i * 5, function (c2)
        {
            c2.getWorld().displayMorph(bey, 7, X, 64, Z, yon(X, Z, p), 0, 64, null);
        });
    }
}
```

```ipucu
`dx` oyuncunun x'i eksi figürün x'i: `k.x - x`.
```

```ipucu
20 gösterim x 5 tick = 100 tick. `for` içinde `c.scheduleScript(i * 5, ...)` ile hepsini baştan sıraya koy.
```

```denetim
function fark(d) { var g = d.goruntu().pop(); if (!g) return 999; var h = Math.atan2(-(d.ben.x - g.x), d.ben.z - g.z) * 180 / Math.PI, f = Math.abs(g.yaw - h) % 360; return Math.round(Math.min(f, 360 - f)); }
dene("Duran oyuncuya bakıyor", function (d) { [[0.5, 0.5], [4.5, 0.5], [-3.5, 1.5]].forEach(function (y) { d.isinla(y[0], y[1]); d.calistir(); d.bekle(2); var f = fark(d); d.olsun(f < 10, f === 999 ? "Figür görünmüyor." : "Oyuncu " + y.join(", ") + " noktasında, figür " + f + " derece yana bakıyor."); d.bekle(120); }); });
dene("Yürüyünce de dönüyor", function (d) { d.isinla(4.5, 0.5); d.calistir(); d.bekle(11); d.isinla(-3.5, 0.5); d.bekle(10); var f = fark(d); d.olsun(f < 10, "Oyuncu öbür yana geçti, yarım saniye sonra figür hâlâ " + f + " derece yana bakıyor."); });
dene("Hiç kaybolmuyor", function (d) { var i; d.calistir(); d.bekle(1); for (i = 1; i < 99; i++) { d.olsun(d.goruntu().length, i + ". tickte figür yok."); d.bekle(1); } });
dene("Paketler ölçülü", function (d) { d.calistir(); d.bekle(130); var n = d.cagri("displayMorph"); d.olsun(n <= 26, "Beş saniyelik görüntü için displayMorph " + n + " kez çağrıldı. Beş tickte bir yeter."); d.olsun(!d.goruntu().length, "100 tick doldu, figür hâlâ orada."); });
dene("Figürün her yanından doğru", function (d) { [[4.5, 6.5], [-3.5, 9.5], [6.5, 2.5], [2.5, 9.5]].forEach(function (y) { d.isinla(y[0], y[1]); d.calistir(); d.bekle(2); var f = fark(d); d.olsun(f < 10, f === 999 ? "Figür görünmüyor." : "Oyuncu " + y.join(", ") + " noktasında, figür " + f + " derece yana bakıyor. Hem x hem z farkı figürün yerinden hesaplanmalı."); d.bekle(120); }); });
dene("Her görüntü 7 tick kalıyor", function (d) { d.calistir(); d.bekle(20); var g = d.olay("goruntu")[0], n = g && g.sure; d.olsun(g, "Bir saniye geçti, figür hiç görünmedi."); d.olsun(n === 7, "Bir görüntü " + n + " tick kalıyor, 7 olmalı. Tam 5 tick verirsen bir paket gecikince figür yanıp söner."); });
```

```yanlis
var X = 0.5;
var Z = 4;

function yon(x, z, p)
{
    var k = p.getPosition();

    return Math.atan2(k.x - x, k.z - z) * 180 / Math.PI;
}

function main(c)
{
    var p = c.getSubject();
    var bey = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}');

    for (var i = 0; i < 20; i++)
    {
        c.scheduleScript(i * 5, function (c2)
        {
            c2.getWorld().displayMorph(bey, 7, X, 64, Z, yon(X, Z, p), 0, 64, null);
        });
    }
}
```

```yanlis
var X = 0.5;
var Z = 4;

function yon(x, z, p)
{
    var k = p.getPosition();

    return Math.atan2(-(k.x - x), k.z - z) * 180 / Math.PI;
}

function main(c)
{
    var p = c.getSubject();
    var bey = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}');

    c.getWorld().displayMorph(bey, 100, X, 64, Z, yon(X, Z, p), 0, 64, null);
}
```

## Kendi oyununda yap
Kamera için sunucuda ve oyuncuda **Aperture** modu kurulu olmalı. Mod yoksa `playScene` sessizce hiçbir şey yapmaz.

```liste
- Bir sahne kaydet :: Oyunda **Seçenekler**, **Kontroller** listesinde **Camera Editor** tuşunu bul. Düzenleyiciyi aç, profil ekle, adını `kale_turu` koy, birkaç kamera noktası ekle ve kaydet.
- Süresini öğren :: Düzenleyicideki zaman çizgisi kaç tick sürdüğünü gösterir. Scriptteki `SURE` bununla aynı olmalı.
- Sahneyi oynat :: Bu dersteki `bitir`, `bekci`, `girdi` ve `main` fonksiyonlarını bir scripte koy, bir bölgenin girişine bağla. `girdi` için **Oyuncu: giriş yaptı** tetikleyicisini de kur.
- Yetkisiz hesapla dene :: Yetkili hesapta çalışıp başkasında bozulan sahnelerin sebebi çoğunlukla oyun modudur. Yetkisi olmayan bir hesapla baştan sona izle.
- Ortasında çık :: Sahne oynarken oyundan çık, yeniden gir. Eski yerinde ve eski modunda olmalısın.
```

## Son
Görüntü gönderilir ve unutulur, sahne ise geri verilir. Aradaki farkı artık biliyorsun: bir şeyi oyuncudan aldıysan, geri vermenin **her** yolunu yazarsın.

Sıradaki bölümde sahneden dünyaya geçiyoruz: binlerce bloğu oyunu dondurmadan değiştireceksin.

Daha fazlası: [havada görüntü](rehberler/morph/hologram.md), [displayMorph](api/IScriptWorld/displayMorph.md), [playScene](api/IScriptPlayer/playScene.md)
