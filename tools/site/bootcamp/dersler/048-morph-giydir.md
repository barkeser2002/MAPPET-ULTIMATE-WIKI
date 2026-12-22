# Morph: başka bir şeye dönüş
slug: morph-giydir
seviye: orta
bolum: Görünüm, ses, HUD
sure: 13
simge: potion
ozet: Oyuncuyu kurda çevir, eski kılığını kaybetmeden on saniye sonra geri ver.
hedef: Bir morph'un metnini okuyacak, scriptten giydirecek ve eski görünüme güvenle döneceksin.

**Morph** bir kostümdür. Oyuncu ya da NPC onu giyer, herkes onu öyle görür. Kostümün altında hâlâ aynı oyuncu vardır: adı, eşyaları ve state'leri değişmez.

Kostümler iki moddan gelir:

- **Metamorph** canlıları verir: kurt, zombi, tavuk...
- **Blockbuster** insan biçimli modelleri verir: kendi skin'i, boyu ve pozu olur. Şimdiye kadar gördüğün demirci ve muhtar böyledir.

Bu derste ekran çoğunlukla sana önden bakar, çünkü kendini görmen gerekiyor. **Görüş** düğmesi arkadan bakışa ve kendi gözüne çevirir; oyunda bunu **F5** tuşu yapar.

## Tek satırda kurt
ortam: {"gorus": 2}
bravo: Metin morph nesnesine döndü, oyuncu onu giydi. Canına da bak: kurdun canı 8'dir.

Her morph'un bir **metni** vardır. Kurdunki kısadır:

```text
{Name:"minecraft:wolf"}
```

Script metni doğrudan giydiremez. Önce onu nesneye çevirirsin:

- `mappet.createMorph(metin)` metinden morph yapar.
- `p.setMorph(morph)` morph'u giydirir.

Uzun metinleri elle yazmazsın. Oyunda, script düzenleyicisinde sağ tıklayıp **Morph NBT'sini yapıştır...** dersin; menüden seçtiğin morph'un metni koda gelir.

```gorev
Oyuncuya kurt morph'unu giydir. Kurdun metni: `{Name:"minecraft:wolf"}`
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    // Kurt morph'unu burada giydir
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.setMorph(mappet.createMorph('{Name:"minecraft:wolf"}'));
}
```

```ipucu
İki işi iç içe yazabilirsin: `p.setMorph(mappet.createMorph( ... ));`
```

```ipucu
Metnin kendisi tek tırnak arasına girer: `'{Name:"minecraft:wolf"}'`
```

```denetim
dene("Oyuncu kurda dönüştü", function (d) { d.calistir(); d.olsun(d.morfAdi(), "Oyuncu hâlâ insan. createMorph metni okuyamazsa null verir, null giydirilen oyuncu insan kalır."); d.olsun(d.morfAdi() === "wolf", "Oyuncu kurda değil " + d.morfAdi() + " morph'una dönüştü."); });
dene("İkinci kez çalışınca da kurt", function (d) { d.calistir(); d.bekle(20); d.calistir(); d.olsun(d.morfAdi() === "wolf", "İkinci çalıştırmada oyuncu kurt kalmadı."); });
```

```yanlis
function main(c)
{
    c.getSubject().setMorph('{Name:"minecraft:wolf"}');
}
```

```yanlis
function main(c)
{
    c.getSubject().setMorph(mappet.createMorph("{Name:minecraft:wolf}"));
}
```

```baska
var KURT = '{Name:"minecraft:wolf"}';

function main(c)
{
    var m = mappet.createMorph(KURT);

    if (m) c.getSubject().setMorph(m);
}
```

## İki çeşit tırnak
Kitapta yazıları hep çift tırnakla yazdın. Morph metnini ise tek tırnağa aldık: `'{Name:"minecraft:wolf"}'`. Neden?

```secenek
- [ ] Morph metinleri yalnız tek tırnakla çalışır. :: Oyun, tırnağın türünü hiç görmez. Çift tırnakla da yazabilirsin; o zaman içteki her tırnağın önüne `\` gelir. Oyunun kendi yapıştırdığı metin öyledir.
- [x] Metnin içinde çift tırnak var. :: Doğru. Çift tırnakla açsaydın yazı `Name:` sözünden hemen sonra biterdi. Uzun bir metinde bir tırnak kaçar ve createMorph null verir.
- [ ] Tek tırnak daha hızlı okunur. :: İkisi arasında hız farkı yoktur.
```

## Kodsuz: tıkla ve dönüş
bravo: Morph bloğu doluysa giydirir, boşsa çıkarır. Bölge ve NPC tetikleyicilerinde de aynısını kurabilirsin.
bolumler: scripts
ac: blocks/0
ortam: {"gorus": 1, "kip": 1, "kontrol": ["sag", "sol", "kip"], "bloklar": [["stonebrick",-1,64,4],["stonebrick",0,64,4],["stonebrick",1,64,4],["stonebrick",-1,65,4],["stonebrick",1,65,4],["stonebrick",-1,66,4],["stonebrick",0,66,4],["stonebrick",1,66,4]]}

Yalnız kostüm değiştirecek bir yer için script gerekmez. Tetikleyicilerde **Morph** adında bir blok vardır:

- İçinde morph seçiliyse onu giydirir.
- Morph seçili değilse giyili olanı çıkarır. Adı da ona göre değişir: **Morph'u kaldır**.

Bir tuzağı var. **Sunucu ayarları** bölümündeki olaylarda yalnız boş bir Morph bloğu varsa Mappet o olayı boş sayar ve hiç çalıştırmaz. Orada yanına bir blok daha koyarsın. Tıklanan blokta bu sorun yoktur.

```kurulum
{ "scripts": {}, "blocks": [{ "id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [], "carpisir": true }] }
```

```gorev
Duvardaki bloğu kostüm odası yap: sağ tıklayan kurda dönüşsün, sol tıklayan insana dönsün. İkisini de dene.
```

```adimlar
1. **Sağ tıklamada olayı tetikle** satırında **Tetikleyicileri düzenle...**, sonra **+ Ekle**, **Morph**. Listeden **Kurt** seç, **Tamam**.
2. **Sol tıklamada olayı tetikle** satırında yine bir **Morph** ekle. Bu kez morph seçme, **Tamam**.
3. **Kapat**. **Mod** kutusunda **Hayatta kalma** seç: yaratıcı kipte tıklama bloğun ekranını açar.
4. Bloğa sağ tıkla, sonra sol tıkla.
```

```cozum
k.blocks[0].sag = [{ tur: "morph", siklik: 1, morph: "{Name:\"minecraft:wolf\"}", hedef: "subject" }];
k.blocks[0].sol = [{ tur: "morph", siklik: 1, morph: "", hedef: "subject" }];
yap("blok:sag"); yap("blok:sol");
```

```ipucu
Sol tık listesindeki blok "Morph'u kaldır" yazmalı. Morph kutusunda **(morph yok)** seçili dursun.
```

```denetim
dene("Sağ tıklayan kurt oluyor", function (d) { d.olsun((d.k.blocks[0].sag || []).length, "Sağ tık listesi boş."); d.blokaTikla("sag"); d.olsun(d.morfAdi() === "wolf", d.morfAdi() ? "Sağ tıklayınca kurt yerine " + d.morfAdi() + " oldun." : "Sağ tıklayınca görünüşün değişmedi. Morph bloğunda bir morph seçili mi?"); }, { kip: 0 });
dene("Sol tıklayan insana dönüyor", function (d) { d.olsun((d.k.blocks[0].sol || []).length, "Sol tık listesi boş."); d.oyuncu.setMorph(d.ortam.mappet.createMorph('{Name:"minecraft:zombie"}')); d.blokaTikla("sol"); d.olsun(!d.morfAdi(), "Sol tıkladıktan sonra hâlâ " + d.morfAdi() + " kılığındasın. Sol tıktaki Morph bloğunun morph'u boş olmalı."); }, { kip: 0 });
dene("İki tıklamayı da denedin", function (d) { d.olsun(d.yapti(/^blok:sag/) && d.yapti(/^blok:sol/), "Bloğa bir kez sağ, bir kez sol tıkla."); });
```

```yanlis
k.blocks[0].sag = [{ tur: "morph", siklik: 1, morph: "{Name:\"minecraft:wolf\"}", hedef: "subject" }];
k.blocks[0].sol = [{ tur: "morph", siklik: 1, morph: "{Name:\"minecraft:villager\"}", hedef: "subject" }];
yap("blok:sag"); yap("blok:sol");
```

```yanlis
k.blocks[0].sag = [{ tur: "morph", siklik: 1, morph: "", hedef: "subject" }, { tur: "morph", siklik: 1, morph: "{Name:\"minecraft:wolf\"}", hedef: "subject" }];
yap("blok:sag"); yap("blok:sol");
```

## Eski kılığın metni
ortam: {"gorus": 2, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/tuccar.png\"}"}
bravo: İnsanda boş yazı, kılıkta morph'un metni. Artık her görünüm deftere sığar.

Oyuncu her zaman insan olarak gelmez. Belki tüccar kılığındadır ve o kılığı bir görevden kazanmıştır. Kurda çevirip sonra `setMorph(null)` dersen kılığı kaybolur.

O yüzden dönüştürmeden önce eskisinin metnini alırsın:

- `p.getMorph()` giyili morph'u verir. Oyuncu insansa **null** verir.
- `mappet.toNBT(m).stringify()` morph'u yeniden metne çevirir.

Metin bir yazıdır, state defterine konur. `createMorph` onu geri okur.

```gorev
`eskisi(p)` giyili morph'un metnini döndürsün. Oyuncu insansa `""` döndürsün.
```

```baslangic
function eskisi(p)
{
    return "";
}

function main(c)
{
    var p = c.getSubject();

    p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));
}
```

```cozum
function eskisi(p)
{
    var m = p.getMorph();

    return m ? mappet.toNBT(m).stringify() : "";
}

function main(c)
{
    var p = c.getSubject();

    p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));
}
```

```ipucu
Önce `var m = p.getMorph();`. Sonra `m` boş mu diye bak.
```

```denetim
dene("Tüccarın metni geliyor", function (d) { d.calistir(); var m = d.ortam.script.degisken("eskisi")(d.oyuncu); d.olsun(/tuccar/.test(String(m)), "Tüccar kılığındaki oyuncu için dönen: \"" + m + "\"."); d.olsun(typeof m === "string", "Dönen şey yazı değil. toNBT'den sonra stringify() ile metne çevir."); });
dene("İnsanda boş yazı", function (d) { d.calistir(); var m = d.ortam.script.degisken("eskisi")(d.oyuncu); d.olsun(m === "", "İnsan oyuncu için \"\" beklenirken " + (m === undefined ? "hiçbir şey" : "\"" + m + "\"") + " döndü."); }, { morph: "" });
dene("Metin geri okunuyor", function (d) { d.calistir(); var m = d.ortam.mappet.createMorph(d.ortam.script.degisken("eskisi")(d.oyuncu)); d.olsun(m, "Dönen metinden createMorph bir morph yapamadı."); });
```

```yanlis
function eskisi(p)
{
    return mappet.toNBT(p.getMorph()).stringify();
}

function main(c)
{
    var p = c.getSubject();

    p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));
}
```

```yanlis
function eskisi(p)
{
    return p.getMorph() || "";
}

function main(c)
{
    var p = c.getSubject();

    p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));
}
```

```baska
function eskisi(p)
{
    if (p.getMorph() === null) return "";

    return String(mappet.toNBT(p.getMorph()));
}

function main(c)
{
    var p = c.getSubject();

    p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));
}
```

## On saniyelik kurt iksiri
ortam: {"gorus": 2, "tetik": "sagtik", "elde": {"id": "potion", "ad": "§6Kurt iksiri"}, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/tuccar.png\"}", "defterGoster": true}
bravo: Tüccar içti, kurt oldu, on saniye sonra yine tüccar. Aradaki tıklamalar eski kılığı bozamadı.

Parçaları birleştir. İksiri içen oyuncu:

1. Eski görünümünü deftere yazar.
2. Kurt olur.
3. On saniye sonra eski görünümüne döner.

**Tuzak:** oyuncu kurtken iksire bir daha basar. Kodun o anda "eskisi" diye **kurdu** saklar ve tüccar kılığı bir daha gelmez. Defterde kayıt varsa üstüne yazma.

`don` hazır. Metin boşsa `null` giydirir, yani insana döndürür.

```gorev
`main` içini doldur: `morph_eski` kaydı varsa hiçbir şey yapma. Yoksa eskisini sakla, kurdu giydir, 200 tick sonra `don` çağır.
```

```baslangic
var KURT = '{Name:"minecraft:wolf"}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();

    p.setMorph(mappet.createMorph(KURT));
}
```

```cozum
var KURT = '{Name:"minecraft:wolf"}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();

    if (defter.has("morph_eski")) return;

    var m = p.getMorph();

    defter.setString("morph_eski", m ? mappet.toNBT(m).stringify() : "");
    p.setMorph(mappet.createMorph(KURT));

    var ad = p.getName();

    c.scheduleScript(200, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) don(o);
    });
}
```

```ipucu
İlk satırın bekçi olsun: `if (p.getStates().has("morph_eski")) return;`
```

```ipucu
Oyuncu insansa deftere `""` yaz. Boş yazı da bir kayıttır, `has` onu görür.
```

```ipucu
Bekletmede oyuncuyu adıyla yeniden bul: `c2.getServer().getPlayer(ad)`. Çıkmışsa null gelir.
```

```denetim
dene("İnsan içiyor, on saniye sonra insan", function (d) { d.calistir(); d.olsun(d.morfAdi() === "wolf", "İksirden sonra oyuncu kurt olmadı."); d.bekle(150); d.olsun(d.morfAdi() === "wolf", "Kurt, on saniye dolmadan geri döndü."); d.bekle(70); d.olsun(!d.morfAdi(), "On bir saniye geçti, oyuncu hâlâ " + d.morfAdi() + "."); }, { morph: "" });
dene("Tüccar kılığı geri geliyor", function (d) { d.calistir(); d.bekle(220); d.olsun(/tuccar/.test(d.morfMetni()), d.morfAdi() ? "Süre bitince tüccar yerine şu göründü: " + d.morfMetni() : "Tüccar olarak içen oyuncu insana döndü, kılığı kayboldu."); });
dene("Kurtken yeniden basmak bozmuyor", function (d) { d.calistir(); d.bekle(60); d.calistir(); d.bekle(60); d.calistir(); d.bekle(420); d.olsun(d.morfAdi() !== "wolf", "İki kez daha basıldı ve süre doldu, oyuncu hâlâ kurt."); d.olsun(/tuccar/.test(d.morfMetni()), "Kurtken yeniden basınca tüccar kılığı kayboldu."); });
dene("Kayıt siliniyor, iksir yine çalışıyor", function (d) { d.calistir(); d.bekle(240); d.calistir(); d.olsun(d.morfAdi() === "wolf", "İksir ikinci kez içilince çalışmadı. İş bitince morph_eski kaydı silinmeli."); });
```

```yanlis
var KURT = '{Name:"minecraft:wolf"}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();
    var m = p.getMorph();

    p.getStates().setString("morph_eski", m ? mappet.toNBT(m).stringify() : "");
    p.setMorph(mappet.createMorph(KURT));

    var ad = p.getName();

    c.scheduleScript(200, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) don(o);
    });
}
```

```yanlis
var KURT = '{Name:"minecraft:wolf"}';

function main(c)
{
    var p = c.getSubject();

    p.setMorph(mappet.createMorph(KURT));

    c.scheduleScript(200, function (c2)
    {
        p.setMorph(null);
    });
}
```

```baska
var KURT = '{Name:"minecraft:wolf"}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();
    var m = p.getMorph();

    if (m && m.name === "minecraft:wolf") return;

    p.getStates().setString("morph_eski", m ? mappet.toNBT(m).stringify() : "");
    p.setMorph(mappet.createMorph(KURT));

    c.scheduleScript(200, function (c2)
    {
        don(p);
    });
}
```

## Boyu ve canı da morph'ta
ortam: {"gorus": 2, "kontrol": ["can"]}
bravo: 1,5 kat boy, 30 can. Morph çıkınca can yine 20 üzerinden sayılır.

Kurt olunca kalplerin azaldı. Çünkü morph, giyenin **en çok canını** da değiştirir: kurtta 8, tavukta 4, demir golemde 100. Oran korunur, yarım canlı oyuncu yarım canlı kurt olur.

Kendi değerini metne yazarsın:

| Parça | Ne yapar |
| --- | --- |
| `Scale:1.5f` | Blockbuster modelini büyütür. 1 olağan boydur. |
| `Settings:{HP:30}` | Giyenin en çok canı |

Metinde her parça virgülle ayrılır. Bir virgül eksikse metnin tamamı okunmaz, `createMorph` hata vermeden null döndürür.

```gorev
Muhafız morph'unu dev yap: boyu 1.5 kat, canı 30 olsun.
```

```baslangic
var DEV = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png"}';

function main(c)
{
    var p = c.getSubject();
    var m = mappet.createMorph(DEV);

    if (!m)
    {
        p.send("§cMorph metni okunmadı");
        return;
    }

    p.setMorph(m);
    p.send("Canın: " + p.getHp() + " / " + p.getMaxHp());
}
```

```cozum
var DEV = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png",Scale:1.5f,Settings:{HP:30}}';

function main(c)
{
    var p = c.getSubject();
    var m = mappet.createMorph(DEV);

    if (!m)
    {
        p.send("§cMorph metni okunmadı");
        return;
    }

    p.setMorph(m);
    p.send("Canın: " + p.getHp() + " / " + p.getMaxHp());
}
```

```ipucu
Yeni parçalar son `}` işaretinden önce gelir: `...muhafiz.png",Scale:1.5f,Settings:{HP:30}}`. Sonda iki tane `}` olur.
```

```denetim
dene("Metin okunuyor", function (d) { d.calistir(); d.olsun(d.morfAdi(), "createMorph metni okuyamadı. Virgülleri ve süslü ayraçları say."); d.olsun(d.gor() && /player/.test(d.gor().tur), "Muhafız modeli görünmüyor. Name kısmını değiştirme."); });
dene("Boyu 1,5 kat", function (d) { d.calistir(); var g = d.gor() || {}; d.olsun(g.olcek === 1.5, g.olcek ? "Boyu " + g.olcek + " kat oldu." : "Boyu değişmedi. Scale en dıştaki ayraçta durmalı, Settings içinde değil."); });
dene("Canı 30", function (d) { d.calistir(); d.olsun(d.ben.enCok === 30, "En çok canı " + d.ben.enCok + " oldu. HP, Settings içinde durmalı."); });
```

```yanlis
var DEV = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png",Scale:1.5f,HP:30}';

function main(c)
{
    var p = c.getSubject();
    var m = mappet.createMorph(DEV);

    if (m) p.setMorph(m);
}
```

```yanlis
var DEV = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png" Scale:1.5f,Settings:{HP:30}}';

function main(c)
{
    var p = c.getSubject();
    var m = mappet.createMorph(DEV);

    if (m) p.setMorph(m);
}
```

## Zor hali: kurt gibi koşmak
ortam: {"gorus": 2, "tetik": "sagtik", "elde": {"id": "potion", "ad": "§6Kurt iksiri"}, "defterGoster": true}
bravo: Hız morph'un içindeydi, morph çıkınca hız da gitti. Geri alınacak ayrı bir şey kalmadı.

Kurt oldun ama insan gibi yürüyorsun. Aklına `p.setWalkSpeed(0.2)` gelebilir. İki sorunu var: morph giyiliyken yürüme hızını her tick **morph** yazar, senin yazdığın görünmez. Morph çıkınca da senin hızın kalır ve insan koşar durur.

Doğru yer morph'un kendisidir: `Settings` içindeki `Speed`. Olağan hız `0.1f`, iki katı `0.2f` olur.

`Settings` yazınca kurdun hazır ayarı kullanılmaz. Canının yine 8 olmasını istiyorsan `HP:8` de yaz.

```gorev
İksirle kurt olan oyuncu iki kat hızlı yürüsün (`0.2`), canı 8 olsun. İnsana dönünce hız `0.1` olsun. Morph metninde can ile hızın yeri: `Settings:{HP:8,Speed:0.2f}`
```

```baslangic
var KURT = '{Name:"minecraft:wolf"}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();

    if (defter.has("morph_eski")) return;

    var m = p.getMorph();

    defter.setString("morph_eski", m ? mappet.toNBT(m).stringify() : "");
    p.setMorph(mappet.createMorph(KURT));

    var ad = p.getName();

    c.scheduleScript(200, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) don(o);
    });
}
```

```cozum
var KURT = '{Name:"minecraft:wolf",Settings:{HP:8,Speed:0.2f}}';

function don(p)
{
    var metin = p.getStates().getString("morph_eski");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    p.getStates().reset("morph_eski");
}

function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();

    if (defter.has("morph_eski")) return;

    var m = p.getMorph();

    defter.setString("morph_eski", m ? mappet.toNBT(m).stringify() : "");
    p.setMorph(mappet.createMorph(KURT));

    var ad = p.getName();

    c.scheduleScript(200, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) don(o);
    });
}
```

```ipucu
Yalnız `KURT` metni değişecek: `Settings:{HP:8,Speed:0.2f}`.
```

```denetim
dene("Kurt iki kat hızlı", function (d) { d.calistir(); d.bekle(5); d.olsun(d.morfAdi() === "wolf", "İksirden sonra oyuncu kurt olmadı. Metin bozulmuş olabilir."); d.olsun(Math.abs(d.hiz() - 0.2) < 0.01, "Kurdun yürüme hızı " + Math.round(d.hiz() * 100) / 100 + ", 0.2 olmalıydı."); });
dene("Canı 8 kaldı", function (d) { d.calistir(); d.olsun(d.ben.enCok === 8, "Kurdun en çok canı " + d.ben.enCok + " oldu. Settings yazınca HP'yi de söylemelisin."); });
dene("İnsana dönünce hız normal", function (d) { d.calistir(); d.bekle(230); d.olsun(!d.morfAdi(), "On bir saniye sonra oyuncu insana dönmedi."); d.olsun(Math.abs(d.hiz() - 0.1) < 0.001, "İnsan oldu ama hızı " + Math.round(d.hiz() * 100) / 100 + " kaldı."); });
```

```yanlis
var KURT = '{Name:"minecraft:wolf"}';

function main(c)
{
    var p = c.getSubject();

    p.setMorph(mappet.createMorph(KURT));
    p.setWalkSpeed(0.2);

    c.scheduleScript(200, function (c2)
    {
        p.setMorph(null);
    });
}
```

```yanlis
var KURT = '{Name:"minecraft:wolf",Settings:{Speed:0.2f}}';

function main(c)
{
    var p = c.getSubject();

    p.setMorph(mappet.createMorph(KURT));

    c.scheduleScript(200, function (c2)
    {
        p.setMorph(null);
    });
}
```

```baska
var KURT = '{Name:"minecraft:wolf"}';
var HIZ = "generic.movementSpeed";

function main(c)
{
    var p = c.getSubject();

    if (p.getMorph()) return;

    p.setMorph(mappet.createMorph(KURT));
    p.setModifier(HIZ, 0.1);

    c.scheduleScript(200, function (c2)
    {
        p.removeModifier(HIZ);
        p.setMorph(null);
    });
}
```

## Kendi oyununda yap
Şimdi aynısını kendi dünyanda kur. İstersen kendi modelini de yükle.

```liste
- Bir morph'un metnini al :: Script düzenleyicisinde kodun içine sağ tıkla, **Morph NBT'sini yapıştır...** de. **Morph seç...** ile menüden bir kurt ya da kendi skin'inle bir model seç, sonra **Ekle**. Metin imlecin yerine tırnaklarıyla gelir.
- Metni çalıştır :: Gelen metni olduğu gibi `mappet.createMorph(...)` içine al, `p.setMorph(...)` ile giy. **F5** ile kendine arkadan bak.
- Geri dön :: Scriptin son satırını `p.setMorph(null);` yapıp bir kez daha çalıştır.
- İksiri dene :: Kurt iksiri scriptini bir eşyanın sağ tıkına bağla. İçtikten sonra bir daha tıkla ve on saniye bekle: eski görünümün gelmeli.
- Yarıda çıkanı düşün :: Kurtken oyundan çıkıp geri gir. Bekletilen iş seni bulamadı, kurt kaldın. **Oyuncu: giriş yaptı** olayına, `morph_eski` kaydı varsa `don(p)` çağıran bir script bağla.
- Kendi modelini yükle :: Panelde **Modeller** bölümünü aç, **Dosya seç...** ile Blockbuster modelini seç, adını yaz, **Yükle** de. Model bütün oyunculara gider; **Adı kopyala** düğmesi adını verir. Morph metninde `Name:"blockbuster.model_adi"` olur.
```

## Son
Kostümün metni defterde, giymesi tek satır. Başkasının emeği olan bir modeli ya da skin'i sunucuna koymadan önce iznini sor.

Görüntü tamam, ama köy hâlâ sessiz. Sonraki derste **kendi müziğini** çalacaksın.

Daha fazlası: [morph oluşturma](rehberler/morph/morph-olusturma.md), [duruma göre animasyon](rehberler/morph/duruma-gore-animasyon.md)
