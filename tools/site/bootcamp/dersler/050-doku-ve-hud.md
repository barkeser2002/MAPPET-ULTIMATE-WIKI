# Kendi dokun ve HUD sahnesi
slug: doku-ve-hud
seviye: orta
bolum: Görünüm, ses, HUD
sure: 14
simge: sign
ozet: Kendi amblemini sunucuya yükle, ekranın köşesine yerleştir ve yanındaki sayıyı scriptten değiştir.
hedef: Bir resmi panelden yükleyecek, ekranda duran bir gösterge kuracak ve onu koddan güncelleyeceksin.

Oyuncunun ekranında hep duran şeyler vardır: kalpler, açlık, hızlı çubuk. Bunların hepsine **HUD** denir. Bugün oraya kendi parçanı ekleyeceksin.

Bunu cama yapıştırılan bir **çıkartma** gibi düşün. Dünya camın arkasında akar, çıkartma yerinde kalır. Önce çıkartmanın resmini yükleyeceksin, sonra camda yerini seçeceksin, sonra da scriptle camı açıp kapatacaksın.

## Resmi yükle, adresini al
bravo: Resim sunucuda, adresi mp.tex:amblem.png. Oyunculara kendiliğinden iner, kaynak paketi gerekmez.
bolumler: textures
ac: textures

Panelde **Dokular** bölümü resimlerini tutar. Doku, oyunda bir yüzeye kaplanan resim demektir.

- Kabul edilenler: PNG, JPG ve GIF. GIF oyunda da oynar.
- Sınır: dosya **8 MB**, kenarı **4096** piksel.
- Yüklenen her resmin bir **adresi** olur: `mp.tex:` ve kimliği. Bu adresi morph'ta, skin'de, arayüzde kullanırsın.

Scriptte adresi `mappet.texture("amblem")` da verir. Olmayacak bir ad yazarsan hata çıkmaz, `mp.tex:invalid.png` döner ve ekranda mor siyah kareler görürsün.

```kurulum
{ "textures": {}, "bilgisayar": { "resimler": [ { "ad": "Köy Amblemi.png", "mb": 0.1, "w": 16, "h": 16 }, { "ad": "amblem taslak.psd", "mb": 6.4, "w": 2000, "h": 2000 }, { "ad": "duvar kağıdı.png", "mb": 14, "w": 6000, "h": 3400 } ] } }
```

```gorev
`Köy Amblemi.png` dosyasını `amblem` kimliğiyle yükle, sonra **Adresi kopyala** düğmesine bas.
```

```adimlar
1. **Dosya seç...** düğmesine bas, `Köy Amblemi.png` dosyasını seç.
2. Kimlik kutusunu `amblem.png` yap. Sondaki `.png` yazmasan da eklenir.
3. **Yükle** düğmesine bas ve bitmesini bekle.
4. **Adresi kopyala** düğmesine bas. Birazdan yapıştıracaksın.
```

```cozum
k.textures["amblem.png"] = { dosya: "Köy Amblemi.png", w: 16, h: 16 };
yap("doku:yuklendi:amblem.png"); yap("doku:kopya:amblem.png");
```

```ipucu
Yanlış kimlikle yüklediysen soldan seç, **Sil** de, dosyayı yeniden yükle.
```

```denetim
dene("Amblem sunucuda", function (d) { var l = Object.keys(d.k.textures || {}); d.olsun(l.length, "Sunucuda hiç doku yok. Dosyayı seçip Yükle düğmesine bas."); d.olsun(l.some(function (x) { return d.k.textures[x].dosya === "Köy Amblemi.png"; }), "Sunucudaki dosya Köy Amblemi.png değil."); });
dene("Adresi mp.tex:amblem.png", function (d) { d.olsun(d.ortam.mappet.isTextureReady("amblem"), "mp.tex:amblem.png adresinde bir doku yok. Sunucudakiler: " + (Object.keys(d.k.textures).join(", ") || "boş")); });
dene("Adresi kopyaladın", function (d) { d.olsun(d.yapti(/^doku:kopya:amblem\.png/), "Sunucudaki dokuyu seç, Adresi kopyala düğmesine bas."); });
```

```yanlis
k.textures["k_y_amblemi.png"] = { dosya: "Köy Amblemi.png", w: 16, h: 16 };
yap("doku:kopya:k_y_amblemi.png");
```

```yanlis
k.textures["amblem.png"] = { dosya: "Köy Amblemi.png", w: 16, h: 16 };
yap("doku:yuklendi:amblem.png");
```

## Camın üstüne yerleştir
bravo: Amblem köşede. Etrafına bak, yürü: dünya kayar, o yerinde kalır.
bolumler: huds, textures
ac: huds
ortam: {"kip": 1, "kontrol": ["sohbet"]}

**HUD sahneleri** bölümünde her kayıt bir camdır. Cama morph koyarsın: resim, yazı ya da bir model.

Köşede duracak resim için dört ayar yeter:

| Ayar | Ne yapar |
| --- | --- |
| **Ortografik** | Morph düz durur, uzaklık hesabına girmez |
| X ve Y | Ekrandaki yer, 0 ile 1 arası. X soldan sağa, Y **aşağıdan yukarı** sayılır |
| **Translate** | Oradan birkaç piksel kaydırır |
| **Scale** | Büyüklük. Ortografik resimde piksel gibi düşün: 1 bir nokta kadardır, 32 küçük bir amblem |

Formun başındaki küçük resim önizlemedir. Gerçek panelde sahneyi doğrudan dünyanın üstünde görürsün. **Translate**, **Scale** ve **Rotate** orada da İngilizce yazar.

```kurulum
{ "huds": {}, "textures": { "amblem.png": { "dosya": "Köy Amblemi.png", "w": 16, "h": 16 } } }
```

```gorev
`amblem` adında bir sahne kur. İçine amblem resmini koy: ortografik, sol üst köşede, 32 büyüklüğünde. Sonra `/mp hud setup @p amblem` ile kendine aç.
```

```adimlar
1. **+ Ekle**, adı `amblem`.
2. **+ HUD morph ekle**. Morph kutusundan **Resim (blockbuster.image)** seç.
3. **Doku** kutusuna `mp.tex:amblem.png` yaz ya da yapıştır.
4. **Ortografik** kutusunu işaretle. X `0.08`, Y `0.75`.
5. **Scale** satırındaki üç sayıyı da `32` yap.
6. **Kapat**, sohbete `/mp hud setup @p amblem` yaz.
```

```cozum
k.huds.amblem = { fov: 70, gizle: false, genel: false, morphlar: [{ morph: "{Name:\"blockbuster.image\",Texture:\"mp.tex:amblem.png\",Scale:1f}", orto: true, ox: 0.08, oy: 0.75, sure: 0, kay: [0, 0, 0], olcek: [32, 32, 32], don: [0, 0, 0] }] };
yap("komut:/mp hud setup @p amblem");
```

```ipucu
Resim görünmüyorsa önce **Scale** değerine bak. 1 iken resim tek bir piksel kadardır.
```

```ipucu
Amblem altta çıktıysa Y'yi büyüt: 0 en alt, 1 en üsttür.
```

```denetim
function ilkResim(d) { d.olsun(d.k.huds && d.k.huds.amblem, "amblem adında bir HUD sahnesi yok. Var olanlar: " + (Object.keys(d.k.huds || {}).join(", ") || "yok")); d.oyuncu.setupHUD("amblem"); var h = d.hud("amblem"), m = h && h.morflar[0]; d.olsun(m && m.tur, "Sahne açılıyor ama içinde görünen bir şey yok. HUD morph ekle ve bir morph seç."); return m; }
dene("Sahnede amblem resmi var", function (d) { var m = ilkResim(d); d.olsun(m.tur === "resim", "İlk morph bir resim değil. Resim (blockbuster.image) seç."); d.olsun(m.doku === "mp.tex:amblem.png", "Doku kutusunda \"" + m.doku + "\" yazıyor. Adres mp.tex:amblem.png olmalı."); });
dene("Ortografik ve sol üstte", function (d) { var m = ilkResim(d); d.olsun(m.orto, "Ortografik işaretli değil: resim dünyadaki gibi uzakta duruyor, köşeye gelmez."); d.olsun(m.ox < 0.35, "Resim solda değil, X " + m.ox + "."); d.olsun(m.oy > 0.6, "Resim yukarıda değil, Y " + m.oy + ". Y aşağıdan yukarı sayılır."); });
dene("Görünecek kadar büyük", function (d) { var m = ilkResim(d); d.olsun(m.olcekler[0] >= 16 && m.olcekler[1] >= 16, "Scale " + m.olcekler.join(", ") + ". Ortografik resimde 1 tek piksel demektir, 32 dene."); d.olsun(m.olcekler[0] <= 80, "Scale " + m.olcekler[0] + " olunca resim ekranın yarısını kaplıyor."); });
dene("Komutla açtın", function (d) { d.olsun(d.yapti(/^komut:\/mp hud setup \S+ amblem\s*$/), "Sohbete /mp hud setup @p amblem yaz."); });
```

```yanlis
k.huds.amblem = { morphlar: [{ morph: "{Name:\"blockbuster.image\",Texture:\"mp.tex:amblem.png\",Scale:1f}", orto: true, ox: 0.08, oy: 0.1, sure: 0, kay: [0, 0, 0], olcek: [1, 1, 1], don: [0, 0, 0] }] };
yap("komut:/mp hud setup @p amblem");
```

```yanlis
k.huds.amblem = { morphlar: [{ morph: "{Name:\"blockbuster.image\",Texture:\"amblem.png\",Scale:1f}", orto: false, ox: 0.08, oy: 0.75, sure: 0, kay: [0, 0, 0], olcek: [32, 32, 32], don: [0, 0, 0] }] };
yap("komut:/mp hud setup @p amblm");
```

```baska
k.huds.amblem = { morphlar: [{ morph: "{Name:\"blockbuster.image\",Texture:\"mp.tex:amblem.png\",Scale:1f}", orto: true, ox: 0, oy: 1, sure: 0, kay: [24, -40, 0], olcek: [32, 32, 32], don: [0, 0, 0] }] };
yap("komut:/mp hud setup @p amblem");
```

## Hangi ayar hangi işi görür
Sahnenin birkaç ayarı daha var. Çoğu tek bir kutucuktur, ama doğru yerde çok iş kurtarır.

```gorev
Her isteği onu karşılayan ayara taşı.
```

```tasi
- Oyuncu ekran görüntüsü alırken F1'e basınca amblem de kaybolsun => **F1'de gizle** :: F1 kalpleri ve hızlı çubuğu kapatır. Bu kutu işaretli değilse sahnen ekranda kalır.
- Kazananın adı üç saniye dursun, sonra kendiliğinden gitsin => **Sona erme** :: Tick sayar, 60 üç saniyedir. 0 hiç bitmez demektir. Bütün morph'ları biten sahne kapanır.
- Takım puanını aynı dünyadaki herkes görsün => **Genel** :: Bir kişiye açılan genel sahne o dünyadaki öbür oyunculara da gider.
- Ekranın ortasında dönen model daha geniş açıdan görünsün => **Görüş alanı** :: Kameranın açısıdır. Yalnız ortografik olmayan morph'ları etkiler.
```

## Girişte aç
ortam: {"tetik": "giris", "huds": {"amblem": {"morphlar": [{"morph": "{Name:\"blockbuster.image\",Texture:\"mp.tex:amblem.png\",Scale:1f}", "orto": true, "ox": 0.08, "oy": 0.75, "olcek": [32, 32, 32]}, {"morph": "{Name:\"label\",Label:\"§6Altın: 0\",Shadow:1b,AnchorX:0f}", "orto": true, "ox": 0.08, "oy": 0.75, "kay": [20, 0, 0], "olcek": [48, 48, 48]}]}}, "dokular": ["amblem"]}
bravo: Amblem girişte açılıyor. Sahne silinirse ekranda bir şey görmezsin ama günlükte nedenini okursun.

Komutu oyuncular yazmayacak, script yazacak: `p.setupHUD("amblem")` sahneyi o oyuncuya açar. `p.closeHUD("amblem")` kapatır, `p.closeAllHUD()` hepsini.

**Tuzak:** sahne adını yanlış yazarsan ne hata çıkar ne uyarı. `setupHUD` sessizce `false` döndürür, ekranda bir şey olmaz. Dönen cevaba bakmazsan saatlerce morph'u suçlarsın.

Bu script **Oyuncu: giriş yaptı** olayına bağlı.

```gorev
Oyuncu girince `amblem` sahnesini aç. Açılamazsa günlüğe `mappet.getLogger().warning(...)` ile, içinde sahnenin adı geçen bir satır yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.setupHUD("Amblem");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.setupHUD("amblem"))
    {
        mappet.getLogger().warning("HUD sahnesi yok: amblem");
    }
}
```

```ipucu
Sahnenin adı küçük harfle: `amblem`. Büyük ve küçük harf ayrı sayılır.
```

```ipucu
`setupHUD` bir cevap verir, onu doğrudan sorabilirsin: `if (!p.setupHUD("amblem")) { ... }`
```

```denetim
dene("Girişte amblem açılıyor", function (d) { d.calistir(); d.olsun(d.hud("amblem"), "Oyuncu girdi ama amblem sahnesi açılmadı."); });
dene("Sahne varken günlük temiz", function (d) { d.calistir(); d.olsun(!d.kayit("warning").length, "Sahne açıldığı halde günlüğe uyarı düştü: " + d.kayit("warning")[0]); });
dene("Sahne yoksa günlük söylüyor", function (d) { d.calistir(); var l = d.kayit("warning"); d.olsun(l.length, "Sahne silinmişti, setupHUD false döndü ama günlüğe hiçbir uyarı yazılmadı."); d.olsun(l.some(function (x) { return /amblem/.test(x); }), "Uyarıda sahnenin adı geçmiyor: " + l[0]); }, { huds: {} });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.setupHUD("amblem");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    try
    {
        p.setupHUD("amblem");
    }
    catch (e)
    {
        mappet.getLogger().warning("HUD sahnesi yok: amblem");
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var acildi = p.setupHUD("amblem");

    if (acildi) return;

    mappet.getLogger().warning(p.getName() + " için amblem sahnesi açılamadı");
}
```

## Sayı değişince
ortam: {"huds": {"amblem": {"morphlar": [{"morph": "{Name:\"blockbuster.image\",Texture:\"mp.tex:amblem.png\",Scale:1f}", "orto": true, "ox": 0.08, "oy": 0.75, "olcek": [32, 32, 32]}, {"morph": "{Name:\"label\",Label:\"§6Altın: 0\",Shadow:1b,AnchorX:0f}", "orto": true, "ox": 0.08, "oy": 0.75, "kay": [20, 0, 0], "olcek": [48, 48, 48]}]}}, "dokular": ["amblem"], "defterGoster": true}
bravo: Sahneye dokunmadın, içindeki tek morph'u değiştirdin. Amblem kıpırdamadı bile.

Sahnede iki morph var: `0` amblem, `1` yanındaki yazı. Yazıyı değiştirmek için sahneyi kapatıp açman gerekmez:

```javascript
p.changeHUDMorph(sahne, sira, morph);
```

`sira` listedeki yeridir ve 0'dan başlar. `morph` yerine onu anlatan NBT de verebilirsin. Burada öyle yapacağız: `createCompound` kalıbı okur, `setString` yazıyı içine koyar. Yazıyı metne elle yapıştırmak yerine böyle koyarsan içindeki tırnaklar kalıbı bozamaz.

```gorev
`goster` içinde, hazırlanan yazıyı `amblem` sahnesindeki `1` numaralı morph'un yerine koy.
```

```baslangic
function goster(p)
{
    var altin = p.getStates().getNumber("altin");
    var yazi = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0f}');

    yazi.setString("Label", "§6Altın: " + altin);

    // Yazıyı burada sahneye koy
}

function main(c)
{
    var p = c.getSubject();

    if (!p.getDisplayedHUDs().has("amblem")) p.setupHUD("amblem");

    p.getStates().add("altin", 5);
    goster(p);
}
```

```cozum
function goster(p)
{
    var altin = p.getStates().getNumber("altin");
    var yazi = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0f}');

    yazi.setString("Label", "§6Altın: " + altin);

    p.changeHUDMorph("amblem", 1, yazi);
}

function main(c)
{
    var p = c.getSubject();

    if (!p.getDisplayedHUDs().has("amblem")) p.setupHUD("amblem");

    p.getStates().add("altin", 5);
    goster(p);
}
```

```ipucu
Üç bilgi: sahnenin adı, morph'un sırası, yeni morph. `p.changeHUDMorph("amblem", 1, yazi);`
```

```denetim
function yazisi(d) { var h = d.hud("amblem"); d.olsun(h, "amblem sahnesi açık değil."); return h.morflar[1] ? h.morflar[1].yazi || "" : ""; }
dene("Altın kazanınca yazı değişiyor", function (d) { d.calistir(); d.olsun(/Altın: 5$/.test(yazisi(d)), "Beş altın kazanıldı, ekrandaki yazı: \"" + yazisi(d).replace(/§./g, "") + "\"."); d.calistir(); d.calistir(); d.olsun(/Altın: 15$/.test(yazisi(d)), "On beş altın olunca ekrandaki yazı: \"" + yazisi(d).replace(/§./g, "") + "\"."); });
dene("Amblem yerinde duruyor", function (d) { d.calistir(); var h = d.hud("amblem"); d.olsun(h && h.morflar[0].tur === "resim", "Amblemin yerine yazı geçti. Amblem 0, yazı 1 numaradır."); });
dene("Sahne yeniden kurulmuyor", function (d) { d.calistir(); var n = d.hud("amblem").no; d.calistir(); d.olsun(d.hud("amblem").no === n, "Her altında sahne baştan kuruldu. Yalnız içindeki morph'u değiştir."); });
```

```yanlis
function goster(p)
{
    var altin = p.getStates().getNumber("altin");
    var yazi = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0f}');

    yazi.setString("Label", "§6Altın: " + altin);

    p.changeHUDMorph("amblem", 0, yazi);
}

function main(c)
{
    var p = c.getSubject();

    if (!p.getDisplayedHUDs().has("amblem")) p.setupHUD("amblem");

    p.getStates().add("altin", 5);
    goster(p);
}
```

```yanlis
function goster(p)
{
    var altin = p.getStates().getNumber("altin");
    var yazi = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0f}');

    yazi.setString("Label", "§6Altın: " + altin);

    p.setupHUD("amblem");
    p.changeHUDMorph("amblem", 1, yazi);
}

function main(c)
{
    var p = c.getSubject();

    p.getStates().add("altin", 5);
    goster(p);
}
```

```baska
function goster(p)
{
    var altin = p.getStates().getNumber("altin");

    p.changeHUDMorph("amblem", 1, mappet.createMorph('{Name:"label",Label:"§6Altın: ' + altin + '",Shadow:1b,AnchorX:0f}'));
}

function main(c)
{
    var p = c.getSubject();

    if (!p.getDisplayedHUDs().has("amblem")) p.setupHUD("amblem");

    p.getStates().add("altin", 5);
    goster(p);
}
```

## Kimler görür
Sahnenin **Genel** kutusunu işaretledin ve `ada.setupHUD("puan")` yazdın. Sahneyi kimler görür?

```secenek
- [ ] Yalnız Ada, çünkü onun üstünde çağırdın. :: Genel işaretli olmasaydı öyle olurdu.
- [x] Ada ve onunla aynı dünyadaki bütün oyuncular. :: Doğru. closeHUD ve changeHUDMorph da genel sahnede hepsine birden gider. Kişiye özel sayıyı (altın gibi) genel sahneye koyma: herkes son yazılanı görür.
- [ ] Sunucudaki herkes, Nether'dekiler de. :: Yayın dünyayla sınırlıdır. Başka boyuttakilere ayrıca açman gerekir.
```

## Zor hali: tehlike çerçevesi
ortam: {"huds": {"tehlike": {"morphlar": [{"morph": "{Name:\"blockbuster.image\",Texture:\"mp.tex:cerceve.png\",Scale:1f}", "kay": [0, 1, 0], "olcek": [6.5, 5, 5]}]}}, "dokular": ["cerceve"], "can": 20, "kontrol": ["can"], "defterGoster": true}
bravo: Çerçeve yalnız durum değişince açılıp kapanıyor. Aradaki yüzlerce kontrolde sahneye hiç dokunulmadı.

Oyuncunun canı azalınca ekranın kenarları kızarsın. `tehlike` sahnesi hazır: bütün ekranı kaplayan kırmızı bir çerçeve.

`bak(p)` yarım saniyede bir çağrılıyor. Her çağrıda `setupHUD` dersen sahne her seferinde **baştan** başlar: resim titrer, süreli morph'lar hiç bitmez. Yalnız durum **değiştiğinde** iş yap. Hangi durumda olduğunu `tehlike` kaydı söylesin.

```gorev
Can 6 ya da altındayken `tehlike` sahnesini aç, üstüne çıkınca kapat. Durum değişmediyse hiçbir şey yapma.
```

```baslangic
function bak(p)
{
    var defter = p.getStates();
    var az = p.getHp() <= 6;

    // az doğruysa çerçeveyi aç, değilse kapat
}

function tur(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    bak(p);

    c.scheduleScript(10, function (c2)
    {
        tur(c2, ad);
    });
}

function main(c)
{
    tur(c, c.getSubject().getName());
}
```

```cozum
function bak(p)
{
    var defter = p.getStates();
    var az = p.getHp() <= 6;

    if (az === defter.has("tehlike")) return;

    if (az)
    {
        if (p.setupHUD("tehlike")) defter.setNumber("tehlike", 1);
    }
    else
    {
        p.closeHUD("tehlike");
        defter.reset("tehlike");
    }
}

function tur(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    bak(p);

    c.scheduleScript(10, function (c2)
    {
        tur(c2, ad);
    });
}

function main(c)
{
    tur(c, c.getSubject().getName());
}
```

```ipucu
`defter.has("tehlike")` "çerçeve şu an açık mı" sorusudur. Olması gerekenle (`az`) aynıysa çık.
```

```ipucu
Açarken `setupHUD` ve `setNumber("tehlike", 1)`, kapatırken `closeHUD` ve `reset("tehlike")`.
```

```denetim
dene("Can azalınca çerçeve", function (d) { d.calistir(); d.bekle(15); d.olsun(!d.hud("tehlike"), "Can 20 iken çerçeve açık."); d.ben.can = 5; d.bekle(15); d.olsun(d.hud("tehlike"), "Can 5 oldu, bir saniye geçti, çerçeve açılmadı."); });
dene("İyileşince kapanıyor", function (d) { d.ben.can = 6; d.calistir(); d.bekle(15); d.olsun(d.hud("tehlike"), "Can tam 6 iken çerçeve açılmadı."); d.ben.can = 12; d.bekle(15); d.olsun(!d.hud("tehlike"), "Can 12 oldu, çerçeve hâlâ ekranda."); d.ben.can = 3; d.bekle(15); d.olsun(d.hud("tehlike"), "Can ikinci kez azalınca çerçeve açılmadı. Kapatırken kaydı da silmelisin."); });
dene("Sahne bir kez kuruluyor", function (d) { d.ben.can = 4; d.calistir(); d.bekle(15); var h = d.hud("tehlike"); d.olsun(h, "Can 4 iken çerçeve açılmadı."); d.bekle(100); d.olsun((d.hud("tehlike") || {}).no === h.no, "Can hep 4 kaldığı halde sahne yeniden kuruldu. Zaten açıksa dokunma."); });
```

```yanlis
function bak(p)
{
    if (p.getHp() <= 6) p.setupHUD("tehlike");
    else p.closeHUD("tehlike");
}

function tur(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    bak(p);

    c.scheduleScript(10, function (c2)
    {
        tur(c2, ad);
    });
}

function main(c)
{
    tur(c, c.getSubject().getName());
}
```

```yanlis
function bak(p)
{
    var defter = p.getStates();

    if (p.getHp() <= 6 && !defter.has("tehlike"))
    {
        p.setupHUD("tehlike");
        defter.setNumber("tehlike", 1);
    }
    else if (p.getHp() > 6)
    {
        p.closeHUD("tehlike");
    }
}

function tur(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    bak(p);

    c.scheduleScript(10, function (c2)
    {
        tur(c2, ad);
    });
}

function main(c)
{
    tur(c, c.getSubject().getName());
}
```

```baska
function bak(p)
{
    var acik = p.getDisplayedHUDs().has("tehlike");
    var az = p.getHp() <= 6;

    if (az && !acik) p.setupHUD("tehlike");
    if (!az && acik) p.closeHUD("tehlike");
}

function tur(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    bak(p);

    c.scheduleScript(10, function (c2)
    {
        tur(c2, ad);
    });
}

function main(c)
{
    tur(c, c.getSubject().getName());
}
```

## Kendi oyununda yap
Kendi ambleminle dene. Kare, zemini saydam ve küçük bir PNG en iyisidir: 64 ya da 128 piksel yeter.

```liste
- Amblemini yükle :: **Dokular**, **Dosya seç...**, kimliği düzelt, **Yükle**, **Adresi kopyala**.
- Sahneni kur :: **HUD sahneleri**, **+**, adını ver. **Morph** kartındaki düğmeden listeyi aç, sağ tıkla, **HUD morph ekle**. Menüden `blockbuster.image` seç, dokusuna adresi yapıştır.
- Köşeye taşı :: **Ortografik** işaretle, X ve Y ile yerini, **Scale** ile boyunu ayarla. Pencereyi büyütüp küçült: X ve Y oran olduğu için amblem köşede kalmalı.
- Girişe bağla :: Bu dersteki scripti **Oyuncu: giriş yaptı** olayına koy, çık ve gir.
- Komutla aç kapat :: `/mp hud setup @p amblem` açar, `/mp hud close @p amblem` kapatır. Denerken bu ikisi en hızlı yoldur.
```

## Son
Açık sahneler oyuncuyla birlikte kaydedilir: çıkıp giren oyuncuda yine açıktır. Artık istemediğin bir sahneyi bu yüzden `closeHUD` ile kapatmayı unutma.

Görünüm, ses ve ekran tamam. Şimdi hepsini bir araya getireceğin yer geliyor: bir köyün **görevini** baştan sona sen tasarlayacaksın.

Daha fazlası: [HUD rehberi](rehberler/arayuz/hud.md), [setupHUD](api/IScriptPlayer/setupHUD.md), [changeHUDMorph](api/IScriptPlayer/changeHUDMorph.md)
