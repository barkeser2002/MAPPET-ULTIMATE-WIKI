# Kendi sesin ve müziğin
slug: kendi-sesin
seviye: orta
bolum: Görünüm, ses, HUD
sure: 13
simge: hopper
ozet: Kendi müziğini sunucuya yükle, köye giren duysun, çıkarken usulca kısılsın.
hedef: Kendi ses dosyanı panelden yükleyecek, scriptten çalacak ve istediğin anda susturacaksın.

Şimdiye kadar oyunun kendi seslerini çaldın. Bu derste **senin** dosyan çalacak: köyün müziği, NPC'nin sesi, kapının gıcırtısı.

`playStaticSound` bir zile basmaktır: bastın, çaldı, bitti. Bugün kuracağın şey ise açık duran bir **radyo**. Radyoyu kısabilir, durdurabilir, istasyonu değiştirebilirsin. Bunun için kumandayı elinde tutman gerekir.

Ses açık değilse de dersi yapabilirsin: çalan her dosyanın adı ve düzeyi oyunun sol üstünde yazar. Taklit oyun senin dosyanın yerine küçük bir ezgi çalar.

## Dosyayı sunucuya yükle
bravo: Dosya artık sunucuda. Oyunculara kendiliğinden gider, kimsenin bir şey indirip kurması gerekmez.
bolumler: sounds
ac: sounds

Mappet panelinde **Sesler** bölümü vardır. Bilgisayarındaki dosyayı buradan sunucuya yollarsın.

- Kabul edilen dosyalar: `.mp3`, `.ogg`, `.wav`. Sunucu hepsini kendisi OGG biçimine çevirir.
- Sınır: dosya başına en çok **50 MB**. Sunucu sahibi bunu değiştirebilir.
- **Ses kimliği** scriptte yazacağın addır. Uzantısı yoktur, Türkçe harf ve boşluk almaz.

Panel kimliği dosya adından kendisi önerir ve olmayan harflerin yerine `_` koyar. `Köy Müziği.mp3` için önerdiği ad pek okunaklı değildir, elle düzelt.

```kurulum
{ "sounds": {}, "bilgisayar": { "sesler": [ { "ad": "Köy Müziği.mp3", "mb": 4.2, "sn": 96 }, { "ad": "tatil videosu.mp4", "mb": 38, "sn": 210 }, { "ad": "konser kaydı.wav", "mb": 212, "sn": 1260 } ] } }
```

```gorev
`Köy Müziği.mp3` dosyasını `koy_muzigi` kimliğiyle yükle, sonra **Dinle** düğmesine bas.
```

```adimlar
1. **Dosya seç...** düğmesine bas, `Köy Müziği.mp3` dosyasını seç.
2. **Ses kimliği** kutusuna `koy_muzigi` yaz.
3. **Yükle** düğmesine bas ve çubuğun dolmasını bekle.
4. **Sunucuda** listesinde seçili gelir. **Dinle** düğmesine bas.
```

```cozum
k.sounds.koy_muzigi = { dosya: "Köy Müziği.mp3", mb: 4.2, sn: 96 };
yap("ses:yuklendi:koy_muzigi"); yap("ses:dinle:koy_muzigi");
```

```ipucu
Kimliği yanlış yazdıysan **Sil** düğmesiyle kaldır, dosyayı yeniden seç.
```

```denetim
dene("Müzik sunucuda", function (d) { var l = Object.keys(d.k.sounds || {}); d.olsun(l.length, "Sunucuda listesi boş. Dosyayı seçip Yükle düğmesine bas."); d.olsun(l.some(function (x) { return d.k.sounds[x].dosya === "Köy Müziği.mp3"; }), "Sunucudaki dosya Köy Müziği.mp3 değil."); });
dene("Kimliği koy_muzigi", function (d) { d.olsun(d.k.sounds.koy_muzigi, "koy_muzigi kimlikli bir ses yok. Sunucudakiler: " + (Object.keys(d.k.sounds).join(", ") || "boş")); d.olsun(d.oyuncu.playStaticAudio("koy_muzigi"), "Script koy_muzigi sesini çalamadı."); });
dene("Dinledin", function (d) { d.olsun(d.yapti(/^ses:dinle:koy_muzigi/), "Sunucudaki sesi seç ve Dinle düğmesine bas."); });
```

```yanlis
k.sounds.k_y_m_zi_i = { dosya: "Köy Müziği.mp3", mb: 4.2, sn: 96 };
yap("ses:dinle:k_y_m_zi_i");
```

```yanlis
k.sounds.koy_muzigi = { dosya: "Köy Müziği.mp3", mb: 4.2, sn: 96 };
```

## Scriptten çal
ortam: {"sesler": {"koy_muzigi": {"sn": 96}}}
bravo: Müzik döngüde. Bitince baştan başlar, sen durdurana kadar da susmaz.

Yüklenen sesi oyuncunun **kulağında** çalmak için:

```javascript
p.playStaticAudio(kimlik, dongu, ses, perde);
```

| Yer | Ne |
| --- | --- |
| kimlik | Paneldeki ses kimliği, uzantısız |
| dongu | `true` ise bitince baştan başlar |
| ses | 0 ile 1 arası düzey |
| perde | Çalma hızı, 0.5 ile 2 arası. `1.0` olağandır |

Düzeyi veriyorsan perdeyi de vermelisin. Üç bilgiyle çağırırsan oyun yöntemi tanımaz ve hata verir.

```gorev
Köyün müziğini döngüde ve `0.6` düzeyinde çal.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);
}
```

```ipucu
Sıra önemli: önce ad, sonra `true`, sonra düzey, sonra perde.
```

```denetim
dene("Müzik çalıyor", function (d) { d.calistir(); d.bekle(5); d.olsun(d.calan().length, "Hiçbir ses çalmıyor. Kimlik panelde koy_muzigi, sonunda .ogg ya da .mp3 yok."); d.olsun(d.calan()[0].ad.replace(/^upload:/, "") === "koy_muzigi", "Çalan ses: " + d.calan()[0].ad); });
dene("Düzeyi 0.6", function (d) { d.calistir(); d.bekle(5); var s = d.calan()[0]; d.olsun(s && Math.abs(s.guc - 0.6) < 0.01, "Sesin düzeyi " + (s ? s.guc : 0) + " oldu."); });
dene("Bitince baştan başlıyor", function (d) { d.calistir(); d.bekle(96 * 20 + 60); d.olsun(d.calan().length === 1, "Doksan altı saniyelik parça bitti ve köy sessiz kaldı. Döngü için ikinci bilgi true olmalı."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi.ogg", true, 0.6, 1.0);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi", true, 0.6);
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("upload:koy_muzigi", true, 0.6, 1.0);
}
```

## Kulakta mı, dünyada mı
Aynı dosyayı üç yerde çalabilirsin. **Konumsuz** ses kulaklıktan gelir gibidir, yürümek onu değiştirmez. **Konumlu** ses bir noktadan gelir; uzaklaştıkça azalır.

```gorev
Her işi ona uygun çağrıya taşı.
```

```tasi
- Yalnız bu oyuncunun duyacağı köy müziği => `p.playStaticAudio(ad, ...)` :: Kulağında çalar. Oyuncu nereye yürürse yürüsün aynı düzeyde duyar.
- Meydandaki çeşmenin şırıltısı => `dunya.playAudio(ad, x, y, z, 16, ...)` :: Yeri sabittir. Son sayı kaç bloktan duyulacağını söyler; yakındaki herkes duyar.
- Dolaşan satıcının türküsü => `npc.playAudio(ad, 16, ...)` :: Ses NPC'ye bağlıdır, o yürüdükçe onunla gider.
```

## Kumandayı elinde tut
ortam: {"sesler": {"koy_muzigi": {"sn": 96}}}
bravo: Tutamaç sende olduğu için sesi sonradan bulabildin. Sıfıra kısılan ses kendiliğinden durur.

Çalmaya başlayan her ses sana bir **tutamaç** döndürür. Tutamaç o sesin kumandasıdır, uzun bir yazı biçimindedir. Ses bulunamazsa tutamaç yerine **null** gelir.

Kumandayı dünya nesnesinde kullanırsın:

- `dunya.fadeAudio(tutamac, 0, 40)` sesi 40 tickte sıfıra indirir, sonra durdurur.
- `dunya.setAudioVolume(tutamac, 0.3)` düzeyi hemen değiştirir.
- `dunya.stopAudio(tutamac)` anında keser.

Bitmiş ya da bilinmeyen bir tutamaç hata vermez, `false` döner.

```gorev
Müziği çal, tutamacını sakla. Beş saniye sonra (100 tick) `fadeAudio(tutamac, 0, 40)` ile iki saniyede (40 tick) kısılarak sussun.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);

    c.scheduleScript(100, function (c2)
    {
        // Müziği burada kıs
    });
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var tutamac = p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);

    c.scheduleScript(100, function (c2)
    {
        c2.getWorld().fadeAudio(tutamac, 0, 40);
    });
}
```

```ipucu
`playStaticAudio` satırının başına `var tutamac =` koy. Bekletilen iş bu kutuyu görür.
```

```denetim
dene("Müzik çalıyor", function (d) { d.calistir(); d.bekle(60); var s = d.calan()[0]; d.olsun(s, "Üçüncü saniyede hiçbir ses çalmıyor."); d.olsun(Math.abs(s.guc - 0.6) < 0.01, "Üçüncü saniyede düzey " + s.guc + "; kısılma beşinci saniyede başlamalı."); });
dene("Usulca kısılıyor", function (d) { d.calistir(); d.bekle(122); var s = d.calan()[0]; d.olsun(s, "Müzik kısılmadan birden kesildi. stopAudio yerine fadeAudio kullan."); d.olsun(s.guc < 0.5 && s.guc > 0.05, "Altıncı saniyede düzey " + s.guc + ", yarıya inmiş olmalıydı."); });
dene("Sonunda susuyor", function (d) { d.calistir(); d.bekle(160); d.olsun(!d.calan().length, "Sekizinci saniyede müzik hâlâ çalıyor, düzeyi " + (d.calan()[0] || {}).guc + "."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var tutamac = p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);

    c.scheduleScript(100, function (c2)
    {
        c2.getWorld().stopAudio(tutamac);
    });
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);

    c.scheduleScript(100, function (c2)
    {
        c2.getWorld().fadeAudio("koy_muzigi", 0, 40);
    });
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var dunya = c.getWorld();
    var t = p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);

    if (t === null) return;

    c.scheduleScript(100, function (c2)
    {
        dunya.fadeAudio(t, 0.0, 40);
    });
}
```

## Köye girince başlasın
bravo: Giriş ve çıkış aynı kaydı paylaşıyor. Müzik hiçbir zaman üst üste binmiyor.
bolumler: scripts, regions
ac: scripts/koy_sesi
ortam: {"kip": 0, "konum": [0.5, 0.5], "kontrol": ["yuru"], "yerler": [["Köye gir", 0.5, 9.5], ["Köyden çık", 0.5, 0.5]], "defterGoster": true}

Köyün çevresinde bir bölge var. Girişi `giris`, çıkışı `cikis` fonksiyonuna bağlı. İki ayrı çalıştırma bunlar: `giris` içindeki `var` kutusunu `cikis` göremez.

O yüzden tutamacı **deftere** yazarsın. O bir yazıdır, `setString` ile saklanır.

**Tuzak:** tutamacı saklamadan çalarsan çıkışta susturacak kumandan olmaz. Oyuncu köye her girişte bir müzik daha başlatır ve hepsi üst üste biner. Sol üstteki listede bunu görürsün.

```kurulum
{ "scripts": { "koy_sesi": "function giris(c)\n{\n    var p = c.getSubject();\n\n    p.playStaticAudio(\"koy_muzigi\", true, 0.6, 1.0);\n}\n\nfunction cikis(c)\n{\n    var p = c.getSubject();\n    var tutamac = p.getStates().getString(\"muzik\");\n\n    // Müziği burada kıs ve kaydı sil\n}\n" }, "sounds": { "koy_muzigi": { "dosya": "Köy Müziği.mp3", "mb": 4.2, "sn": 96 } }, "blocks": [ { "id": "region", "x": 0, "y": 64, "z": 9, "sekiller": [ { "tur": "box", "x": 0, "y": 1, "z": 0, "bx": 4.5, "by": 2, "bz": 3.5 } ], "giris": [ { "tur": "script", "siklik": 1, "ad": "koy_sesi", "fonksiyon": "giris" } ], "cikis": [ { "tur": "script", "siklik": 1, "ad": "koy_sesi", "fonksiyon": "cikis" } ] } ] }
```

```gorev
`giris` tutamacı `muzik` kaydına yazsın. `cikis` müziği `fadeAudio(tutamac, 0, 40)` ile 40 tickte kısıp sustursun, kaydı silsin. Sonra köye gir, çık, yeniden gir.
```

```adimlar
1. `giris` içinde dönen değeri kutuya al, `muzik` adıyla deftere yaz. Ses bulunamazsa null gelir, onun yerine `""` yaz.
2. `cikis` içinde tutamaç boşsa çık. Doluysa `fadeAudio(tutamac, 0, 40)` ile kıs, `muzik` kaydını sil.
3. **Kaydet**, **Kapat**. **Köye gir**, **Köyden çık**, yine **Köye gir**.
```

```cozum
k.scripts.koy_sesi = 'function giris(c)\n{\n    var p = c.getSubject();\n    var tutamac = p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);\n\n    p.getStates().setString("muzik", tutamac || "");\n}\n\nfunction cikis(c)\n{\n    var p = c.getSubject();\n    var tutamac = p.getStates().getString("muzik");\n\n    if (!tutamac) return;\n\n    c.getWorld().fadeAudio(tutamac, 0, 40);\n    p.getStates().reset("muzik");\n}\n';
yap("bolge:gir:0"); yap("bolge:cik:0");
```

```ipucu
`p.getStates().setString("muzik", tutamac || "");` Sağ taraftaki `||` null gelirse boş yazı koyar.
```

```ipucu
`cikis` sırası: tutamacı oku, boşsa `return`, `c.getWorld().fadeAudio(...)`, `reset("muzik")`.
```

```denetim
dene("Köye girince çalıyor", function (d) { d.isinla(0.5, 9.5); d.olsun(d.calan().length === 1, "Köye girince " + d.calan().length + " ses çalıyor, bir tane olmalıydı."); d.olsun(Math.abs(d.calan()[0].guc - 0.6) < 0.05, "Müziğin düzeyi " + d.calan()[0].guc + " oldu, 0.6 kalsın."); });
dene("Çıkınca usulca susuyor", function (d) { d.isinla(0.5, 9.5); d.bekle(40); d.isinla(0.5, 0.5); d.bekle(16); var s = d.calan()[0]; d.olsun(s, "Çıkınca müzik birden kesildi, kısılarak susmalıydı."); d.olsun(s.guc < 0.55, "Çıktın ama müzik aynı düzeyde sürüyor. cikis tutamacı bulamamış olabilir: deftere yazdın mı?"); d.bekle(40); d.olsun(!d.calan().length, "Çıktıktan üç saniye sonra müzik hâlâ çalıyor."); });
dene("Beş kez gir çık, tek müzik", function (d) { for (var i = 0; i < 5; i++) { d.isinla(0.5, 9.5); d.bekle(10); d.isinla(0.5, 0.5); d.bekle(60); } d.isinla(0.5, 9.5); d.bekle(5); d.olsun(d.calan().length === 1, "Altıncı girişte " + d.calan().length + " müzik üst üste çalıyor."); });
dene("Çıkınca kayıt siliniyor", function (d) { d.isinla(0.5, 9.5); d.olsun(d.durum("muzik", false), "Köydeyken defterde muzik kaydı yok ya da boş."); d.isinla(0.5, 0.5); d.bekle(60); d.olsun(!d.durum("muzik", false), "Müzik sustu ama muzik kaydı defterde duruyor."); });
dene("Köyü dinledin", function (d) { d.olsun(d.yapti(/^bolge:cik:0/), "Şimdi kulağınla dene: köye gir, müziği duy, sonra köyden çık."); });
```

```yanlis
k.scripts.koy_sesi = 'function giris(c)\n{\n    var p = c.getSubject();\n\n    p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);\n}\n\nfunction cikis(c)\n{\n    var tutamac = c.getSubject().getStates().getString("muzik");\n\n    c.getWorld().fadeAudio(tutamac, 0, 40);\n}\n';
```

```yanlis
k.scripts.koy_sesi = 'var tutamac = null;\n\nfunction giris(c)\n{\n    tutamac = c.getSubject().playStaticAudio("koy_muzigi", true, 0.6, 1.0);\n    c.getSubject().getStates().setString("muzik", tutamac);\n}\n\nfunction cikis(c)\n{\n    c.getWorld().stopAudio(tutamac);\n}\n';
```

```baska
k.scripts.koy_sesi = 'function giris(c)\n{\n    var p = c.getSubject();\n    var t = p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);\n\n    if (t) p.getStates().setString("muzik", t);\n}\n\nfunction cikis(c)\n{\n    var p = c.getSubject();\n    var s = p.getStates();\n\n    if (s.has("muzik")) c.getWorld().fadeAudio(s.getString("muzik"), 0, 40);\n\n    s.reset("muzik");\n}\n';
yap("bolge:gir:0"); yap("bolge:cik:0");
```

## Ses çıkmıyorsa
Script çalıştı, hata yok, ama kulağında bir şey de yok. `playStaticAudio` null döndürmüş. Nedenini nereden öğrenirsin?

```secenek
- [ ] **Loglar** bölümünden: her çalınamayan ses oraya düşer. :: Bulunamayan ses hata sayılmaz, script sürer. Günlüğe kendiliğinden bir satır düşmesini bekleme.
- [x] `mappet.getAudioError(kimlik)` nedenini yazar. :: Doğru. "not found" diye başlarsa kimlik yanlıştır, başka cümleler dosyanın kendisiyle ilgilidir. Sorun yoksa null döner.
- [ ] Döndürdüğü tutamaçtan: neden onun içinde yazar. :: Tutamaç null, yani ortada bakılacak bir şey yok. Neden ayrı sorulur.
```

## Zor hali: gündüz ve gece
bolumler: scripts, regions
ac: scripts/koy_sesi
bravo: Köy günün saatine göre çalıyor. Parça değişirken ikisi hiç üst üste binmedi.
ortam: {"kip": 0, "konum": [0.5, 0.5], "zaman": 12000, "kontrol": ["yuru", "gun", "gece"], "yerler": [["Köye gir", 0.5, 9.5], ["Köyden çık", 0.5, 0.5]], "defterGoster": true}

Köyün iki parçası var: `koy_gunduz` ve `koy_gece`. Oyuncu köydeyken gece olursa müzik değişmeli.

Bunun için bölgenin **içindeyken** çalışan tetikleyicisi `icinde` fonksiyonuna bağlı, saniyede bir çalışıyor. `cal` hazır, ama her çağrıldığında yeni bir müzik başlatır. **Hangi parçanın** çaldığını da hatırlaman gerek.

```kurulum
{ "scripts": { "koy_sesi": "function parca(c)\n{\n    var saat = c.getWorld().getTime() % 24000;\n\n    return saat >= 13000 && saat < 23000 ? \"koy_gece\" : \"koy_gunduz\";\n}\n\nfunction sustur(c, p)\n{\n    var s = p.getStates();\n\n    if (s.getString(\"muzik\")) c.getWorld().fadeAudio(s.getString(\"muzik\"), 0, 40);\n\n    s.reset(\"muzik\");\n    s.reset(\"muzik_ad\");\n}\n\nfunction cal(c, p, ad)\n{\n    var tutamac = p.playStaticAudio(ad, true, 0.6, 1.0);\n\n    p.getStates().setString(\"muzik\", tutamac || \"\");\n}\n\nfunction icinde(c)\n{\n    var p = c.getSubject();\n    var ad = parca(c);\n\n    // Çalan parça ad ile aynıysa dokunma. Değilse eskisini sustur, yenisini çal.\n    cal(c, p, ad);\n}\n\nfunction cikis(c)\n{\n    sustur(c, c.getSubject());\n}\n" }, "sounds": { "koy_gunduz": { "dosya": "gunduz.ogg", "mb": 3.1, "sn": 88 }, "koy_gece": { "dosya": "gece.ogg", "mb": 2.8, "sn": 74 } }, "blocks": [ { "id": "region", "x": 0, "y": 64, "z": 9, "sekiller": [ { "tur": "box", "x": 0, "y": 1, "z": 0, "bx": 4.5, "by": 2, "bz": 3.5 } ], "giris": [], "tik": [ { "tur": "script", "siklik": 1, "ad": "koy_sesi", "fonksiyon": "icinde" } ], "siklik": 20, "cikis": [ { "tur": "script", "siklik": 1, "ad": "koy_sesi", "fonksiyon": "cikis" } ] } ] }
```

```gorev
Çalan parçanın adını `muzik_ad` kaydında tut. `icinde` aynı parça çalarken hiçbir şey yapmasın; saat değişince eskisini kısıp yenisini başlatsın. Sonra köye gir, **Gece** kutusunu aç ve dinle.
```

```adimlar
1. `cal` içinde, tutamacın yanına parçanın adını da yaz: `muzik_ad`.
2. `icinde` başında `muzik_ad` ile `ad` aynıysa çık.
3. Farklıysa önce `sustur(c, p)`, sonra `cal(c, p, ad)`.
4. **Kaydet**, **Kapat**, köye gir. **Gece** kutusunu açıp kapat, sol üstteki adı izle.
```

```cozum
k.scripts.koy_sesi = k.scripts.koy_sesi.replace('tutamac || "");', 'tutamac || "");\n    p.getStates().setString("muzik_ad", ad);').replace('    cal(c, p, ad);', '    if (p.getStates().getString("muzik_ad") === ad) return;\n\n    sustur(c, p);\n    cal(c, p, ad);');
yap("bolge:gir:0");
```

```ipucu
`if (p.getStates().getString("muzik_ad") === ad) return;`
```

```denetim
dene("Gündüz tek parça", function (d) { d.gece(false); d.isinla(0.5, 9.5); d.bekle(130); d.olsun(d.calan().length === 1, "Köyde altı saniye durunca " + d.calan().length + " müzik çalıyor, bir tane olmalıydı."); d.olsun(d.calan()[0].ad === "koy_gunduz", "Gündüz çalan parça: " + d.calan()[0].ad); });
dene("Gece olunca parça değişiyor", function (d) { d.gece(false); d.isinla(0.5, 9.5); d.bekle(60); d.gece(); d.bekle(80); d.olsun(d.calan().length === 1, "Gece olduktan dört saniye sonra " + d.calan().length + " müzik birden çalıyor."); d.olsun(d.calan()[0].ad === "koy_gece", "Gece oldu, hâlâ " + d.calan()[0].ad + " çalıyor."); });
dene("Köyden çıkınca sessiz", function (d) { d.gece(); d.isinla(0.5, 9.5); d.bekle(60); d.isinla(0.5, 0.5); d.bekle(80); d.olsun(!d.calan().length, "Köyden çıktın, hâlâ " + d.calan().length + " müzik çalıyor."); d.isinla(0.5, 9.5); d.bekle(40); d.olsun(d.calan().length === 1, "Köye yeniden girince müzik başlamadı. Çıkarken muzik_ad da silinmeli."); });
dene("Köyü dinledin", function (d) { d.olsun(d.yapti(/^bolge:gir:0/), "Şimdi kulağınla dene: köye gir, Gece kutusunu aç, müziğin değiştiğini duy."); });
```

```yanlis
k.scripts.koy_sesi = k.scripts.koy_sesi.replace('    cal(c, p, ad);', '    if (p.getStates().getString("muzik")) return;\n\n    cal(c, p, ad);');
```

```yanlis
k.scripts.koy_sesi = k.scripts.koy_sesi.replace('tutamac || "");', 'tutamac || "");\n    p.getStates().setString("muzik_ad", ad);').replace('    cal(c, p, ad);', '    if (p.getStates().getString("muzik_ad") === ad) return;\n\n    cal(c, p, ad);');
```

## Kendi oyununda yap
Kısa bir ses dosyası bul: kendi kaydın, serbest lisanslı bir parça ya da kendi yaptığın bir ezgi.

```liste
- Dosyanın iznine bak :: Radyoda çalan bir şarkıyı sunucuna koyma. Sahibinin izni olmadan yayınlamış olursun, videonu çeken oyuncunun yayını da kapanabilir. Lisansında serbest kullanım yazan parçaları seç.
- Panelden yükle :: **Sesler**, **Yüklemeler**, **Dosya seç...**. Kimliği düzelt, **Yükle** de, durumun **hazır** olmasını bekle, **Dinle**.
- Scriptten çal :: `p.playStaticAudio("senin_kimligin", true, 0.6, 1.0)` satırını kendine karşı çalıştır. Ses gelmezse `p.send(String(mappet.getAudioError("senin_kimligin")));` yaz.
- Bölgeye bağla :: Bu dersteki `giris` ve `cikis` fonksiyonlarını evinin bölgesine bağla. Gir, çık, bir daha gir.
- Büyük dosyayı önceden hazırlat :: İlk çalışta dosya hazırlanırken kısa bir gecikme olabilir. Sunucu açılınca `mappet.loadAudio("senin_kimligin");` çağırırsan hazırlık baştan yapılır; `mappet.isAudioReady(...)` hazır olunca `true` verir.
```

## Son
Ses başlatan her kod onu nasıl susturacağını da bilmeli. Tutamaç defterde durduğu sürece bu tek satırdır.

Oyuncu sunucudan çıkınca onun kulağındaki sesler kapanır, defterdeki eski tutamaç da işe yaramaz olur. Girişte `muzik` kaydını silmek temiz bir alışkanlıktır.

Köyün sesi var, yüzü var. Sonraki derste ekrana **kendi resmini** koyacaksın.

Daha fazlası: [ses çalma](api/IScriptPlayer/playStaticAudio.md), [sesi kısma](api/IScriptWorld/fadeAudio.md), [neden çalmadı](api/IScriptFactory/getAudioError.md)
