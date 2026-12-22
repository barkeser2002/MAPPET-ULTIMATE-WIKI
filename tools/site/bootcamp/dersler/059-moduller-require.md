# Dosyalara böl: require ve kütüphaneler
slug: moduller-require
seviye: zor
bolum: Temiz kod
sure: 15
simge: bookshelf
ozet: Aynı kod üç scriptte duruyorsa hata da üç yerde durur. Ortak işi bir modüle taşı, require ile iste.
hedef: Ortak kodu lib klasöründeki bir modüle taşıyacak, onu üç scriptten require ile isteyeceksin.

Market, görev ve günlük ödül scriptlerin aynı işi yapıyor: altına bakıyor, altını alıyor, altın veriyor. Bu kod üç dosyada ayrı ayrı duruyor. Birinde bir hata düzelttin, öteki ikisinde unuttun. Tanıdık geldi mi?

Modül kalıbı dersinde kodu tek bir nesnenin içine topladın. Şimdi o nesneyi **kendi dosyasına** taşıyacak ve istediğin scriptten çağıracaksın.

## Modülü dışarı aç
bravo: Kapı açıldı: market, cüzdanın iki işini adıyla çağırıyor.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 12}, "defterGoster": true}

`lib/cuzdan` adında yeni bir script var. İçinde iki fonksiyon duruyor. `market` onu şöyle istiyor:

```javascript
var cuzdan = require("lib/cuzdan");
```

**`require`** başka bir script dosyasını yükler ve sana bir nesne verir. Hangi nesneyi? Modülün **`module.exports`** kutusuna koyduğunu.

Bu bir dükkân tezgâhı gibidir. Arka odada ne varsa var, müşteri yalnız tezgâha konanı görür. `lib/cuzdan` tezgâha hiçbir şey koymamış. `market` scriptini çalıştır ve hatayı gör.

Tuzak: `exports = { ... }` yazmak bir şey açmaz. O satır yalnız `exports` adlı kutuyu başka bir nesneye çevirir, dışarıya giden nesne eskisi kalır. Doğrusu **`module.exports = { ... };`** satırıdır.

Listede bir şey daha göreceksin: `lib/cuzdan` için **Benzersiz** kapalı. Bu kutu açık olan her scripti Mappet sunucu açılırken kendi başına çalıştırır. Modülün ise `module` kutusu ancak onu biri isteyince vardır. **Modül dosyalarında Benzersiz kapalı durur.**

```kurulum
{"araclar": ["ayar"], "betik": {"lib/cuzdan": {"benzersiz": false}}, "scripts": {"lib/cuzdan": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n", "market": "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n"}}
```

```gorev
`lib/cuzdan` modülü `bakiye` ve `harca` fonksiyonlarını dışarı versin. Sonra sohbete `/mp script reload market` yaz, `market` scriptini çalıştırıp ekmek al.
```

```adimlar
1. `market` seçiliyken **Çalıştır**. Hata: `cuzdan.harca is not a function`.
2. `lib/cuzdan` scriptini aç, en sona yaz:

        module.exports = {
            bakiye: bakiye,
            harca: harca
        };

3. **Kaydet**, paneli kapat, sohbete yaz: `/mp script reload market`. `market` modülün eski halini belleğinde tutuyor; nedeni 5. adımda.
4. `market` scriptini yeniden çalıştır.
```

```cozum
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca\n};\n";
yap("calistir:market");
yap("komut:/mp script reload market");
yap("calistir:market");
```

```ipucu
Nesnenin solundaki ad dışarıdan görünen addır, sağındaki içerideki fonksiyondur. Parantez koyma: `harca: harca` fonksiyonun kendisini verir, `harca: harca()` onu o anda çalıştırır.
```

```denetim
dene("Modül iki işi dışarı veriyor", function (d) { var h = d.scriptHatasi("market"); d.olsun(!h || !/is not a function/.test(h.mesaj), "market çağırınca \"" + (h || {}).mesaj + "\" hatası geldi: modül bu fonksiyonu dışarı vermemiş. module.exports nesnesinde bakiye ve harca olmalı."); d._bak({ hata: h }); }, { defter: { altin: 12 } });
dene("12 altınla ekmek alınıyor, 7 kalıyor", function (d) { d.script("market"); d.olsun(d.puan("altin") === 7, "12 altından 5 düşmeliydi, defterde " + d.puan("altin") + " var."); d.olsun(d.oyuncudaki("bread") === 1, "Altın gitti ama ekmek gelmedi."); }, { defter: { altin: 12 } });
dene("3 altınla ekmek yok", function (d) { d.script("market"); d.olsun(d.oyuncudaki("bread") === 0 && d.puan("altin") === 3, "Altın yetmediği halde satış oldu."); d.olsun(d.gordu(/3 altin var/), "Yetmeyince kesedeki altın yazmalıydı, ekranda: " + d.sonMesaj()); }, { defter: { altin: 3 } });
dene("market scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^(calistir|f6):market/) || d.yapti(/^komut:\/?mp script exec \S+ market/), "market scriptini bir kez çalıştır ve ekmeği al."); });
dene("Ekmek oyunda da geldi", function (d) { var y = d.k.yapilan || [], r = -1, c = -1; y.forEach(function (x, i) { if (/^komut:\/?mp script reload (market|\*)(\.js)?\s*$/.test(x)) r = i; if (/^(calistir|f6):market|^komut:\/?mp script exec \S+ market/.test(x)) c = i; }); d.olsun(r >= 0, "market modülün eski halini belleğinde tutuyor. Sohbete yaz: /mp script reload market"); d.olsun(c > r, "Yeniden yükledin. Şimdi market scriptini bir kez daha çalıştır, ekmek gelsin."); });
```

```baska
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nexports.bakiye = bakiye;\nexports.harca = harca;\n";
yap("calistir:market");
yap("komut:/mp script reload market");
yap("calistir:market");
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nexports = {\n    bakiye: bakiye,\n    harca: harca\n};\n";
yap("calistir:market");
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nmodule.exports = {\n    harca: harca\n};\n";
yap("calistir:market");
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nmodule.exports = {\n    bakiye: bakiye(),\n    harca: harca()\n};\n";
yap("calistir:market");
```

## Ad bir yoldur
bravo: İki script de aynı dosyayı buldu. Klasörü, harfi ve tırnağı tamam.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 12}, "defterGoster": true}

Modülün adı, scripts klasöründen başlayan yoldur: `lib` klasöründeki `cuzdan.js` için **`"lib/cuzdan"`**. Kurallar kısa:

- `"lib/cuzdan"`, `"lib/cuzdan.js"` ve `"./lib/cuzdan"` aynı dosyadır.
- Klasör `/` ile ayrılır. Ters bölü ve `..` olmaz.
- Büyük küçük harf aynı olmalı. Kendi bilgisayarında fark etmeyen harf, Linux sunucuda dosyayı buldurmaz.
- Ad **tırnak içinde, bir bütün** yazılır. Mappet modülleri script çalışmadan önce arar, o sırada kutuların içi daha dolmamıştır.

Bu iki scriptin ikisi de modülü bulamıyor. Çalıştır, hatayı oku, nedenini kurallardan seç.

```kurulum
{"araclar": ["ayar"], "betik": {"lib/cuzdan": {"benzersiz": false}}, "scripts": {"lib/cuzdan": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca\n};\n", "market": "var cuzdan = require(\"cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n", "gorev": "var DOSYA = \"cuzdan\",\n    cuzdan = require(\"lib/\" + DOSYA);\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev bitti. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n}\n"}}
```

```gorev
`market` ve `gorev` scriptlerindeki `require` satırlarını düzelt. İkisi de `lib/cuzdan` modülünü istesin, ikisini de bir kez çalıştır.
```

```adimlar
1. `market`: klasör eksik. `var cuzdan = require("lib/cuzdan");`
2. `gorev`: ad toplanarak kuruluyor. İlk iki satırın yerine `var cuzdan = require("lib/cuzdan");`
3. İkisini de aç, **Çalıştır**.
```

```cozum
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev bitti. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n}\n";
yap("calistir:market");
yap("calistir:gorev");
```

```ipucu
`gorev` içinde adı iki parçadan toplayan bir satır var. Mappet kodu çalıştırmadan okurken o iki parçayı birleştiremez.
```

```denetim
dene("market modülü buluyor", function (d) { d._bak({ hata: d.scriptHatasi("market") }); d.olsun(d.puan("altin") === 7, "Modül bulundu ama 12 altından 5 düşmedi. Yalnız require satırına dokun."); }, { defter: { altin: 12 } });
dene("gorev modülü buluyor", function (d) { d._bak({ hata: d.scriptHatasi("gorev") }); d.olsun(d.gordu(/22 altin var/), "Görev sonunda 22 altın yazmalıydı, ekranda: " + d.sonMesaj()); }, { defter: { altin: 12 } });
dene("Modül yerinde duruyor", function (d) { d.olsun(d.k.scripts["lib/cuzdan"] !== undefined, "lib/cuzdan artık yok. Modülün adını değiştirmek yerine onu isteyen satırları düzelt."); });
dene("İkisini de çalıştırdın", function (d) { d.olsun(["market", "gorev"].every(function (x) { return d.yapti(new RegExp("^(calistir|f6):" + x)) || d.yapti(new RegExp("^komut:/?mp script exec \\S+ " + x)); }), "Her iki scripti de bir kez çalıştır."); });
```

```baska
k.scripts["market"] = "var cuzdan = require(\"./lib/cuzdan.js\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var DOSYA = \"cuzdan\",\n    cuzdan = require('lib/cuzdan');\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev bitti. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n}\n";
yap("calistir:market");
yap("calistir:gorev");
```

```yanlis
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
yap("calistir:market");
yap("calistir:gorev");
```

```yanlis
k.scripts["market"] = "var cuzdan = require(\"lib\\\\cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev bitti. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n}\n";
yap("calistir:market");
yap("calistir:gorev");
```

```yanlis
k.scripts["market"] = "var cuzdan = require(\"lib/Cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev bitti. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n}\n";
yap("calistir:market");
yap("calistir:gorev");
```

## Öteki yol: kütüphaneler listesi
bravo: Tek tık, iki fonksiyon. Kod sanki aynı dosyada yazılmış gibi çalıştı.
bolumler: scripts
ac: scripts/kapi
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 3}, "defterGoster": true}

Mappet'te ortak kodun ikinci bir yolu var: scriptin **kütüphaneler listesi**. Listeye bir script eklersen Mappet onun kodunu, senin kodunun **önüne yapıştırır** ve ikisini tek dosyaymış gibi çalıştırır. `require` satırı gerekmez, `module.exports` gerekmez. Fonksiyonlar adlarıyla hazırdır.

`kapi` scripti `bilgi` ve `uyari` adlı iki fonksiyon kullanıyor. İkisi de `ortak` scriptinde. Şu an çalıştırırsan `"uyari" is not defined` görürsün.

**Genel kütüphane** kutusu aynı işi bütün scriptler için yapar: o kutusu açık script, her scriptin önüne kendiliğinden eklenir.

```kurulum
{"araclar": ["ayar", "kutuphane"], "scripts": {"kapi": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().getNumber(\"altin\") < 1)\n    {\n        uyari(p, \"Geçiş bir altın.\");\n\n        return;\n    }\n\n    p.getStates().add(\"altin\", -1);\n    bilgi(p, \"Geçebilirsin.\");\n}\n", "ortak": "function bilgi(p, yazi)\n{\n    p.send(\"§8[§eKöy§8] §f\" + yazi);\n}\n\nfunction uyari(p, yazi)\n{\n    p.send(\"§8[§cKöy§8] §c\" + yazi);\n}\n"}}
```

```gorev
`kapi` scriptine `ortak` kütüphanesini ekle. Koda dokunma. Sonra `kapi` scriptini çalıştır.
```

```adimlar
1. `kapi` açıkken **Kütüphaneleri yönet...**.
2. **Kütüphane ekle...** listesinden `ortak`. **Kapat**.
3. **Çalıştır**.
```

```cozum
k.betik = { kapi: { benzersiz: true, genel: false, kutuphaneler: ["ortak"] } };
yap("calistir:kapi");
```

```ipucu
Liste, açık olan scriptin listesidir. Önce solda `kapi` seçili olmalı.
```

```denetim
dene("kapi iki fonksiyonu tanıyor", function (d) { var h = d.scriptHatasi("kapi"); d.olsun(!h || !/is not defined/.test(h.mesaj), "kapi hâlâ " + (h || {}).mesaj + " diyor. ortak, kapi scriptinin kendi listesinde olmalı."); d._bak({ hata: h }); d.olsun(d.gordu("gecebilirsin"), "Altını olan oyuncu geçemedi. Ekranda: " + d.sonMesaj()); }, { defter: { altin: 3 } });
dene("Koda dokunmadın", function (d) { d.olsun(!/function (bilgi|uyari)|require/.test(d.k.scripts.kapi), "Fonksiyonları kapi içine kopyalamak eski derde döner. Bu adımda yalnız listeyi kullan."); d.olsun(/function bilgi/.test(d.k.scripts.ortak || ""), "ortak scripti olduğu gibi durmalı."); });
dene("kapi scriptini çalıştırdın", function (d) { d.olsun(d.yapti(/^(calistir|f6):kapi/) || d.yapti(/^komut:\/?mp script exec \S+ kapi/), "kapi scriptini bir kez çalıştır."); });
```

```baska
k.betik = { ortak: { benzersiz: true, genel: true, kutuphaneler: [] } };
yap("calistir:kapi");
```

```yanlis
k.betik = { ortak: { benzersiz: true, genel: false, kutuphaneler: ["kapi"] } };
yap("calistir:kapi");
```

```yanlis
k.scripts["kapi"] = "function bilgi(p, yazi)\n{\n    p.send(\"§8[§eKöy§8] §f\" + yazi);\n}\n\nfunction uyari(p, yazi)\n{\n    p.send(\"§8[§cKöy§8] §c\" + yazi);\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (p.getStates().getNumber(\"altin\") < 1)\n    {\n        uyari(p, \"Geçiş bir altın.\");\n\n        return;\n    }\n\n    p.getStates().add(\"altin\", -1);\n    bilgi(p, \"Geçebilirsin.\");\n}\n";
yap("calistir:kapi");
```

## Hangisi hangisi?

İki yol da ortak kodu tek yerde tutar. Fark, o kodun senin scriptine **nasıl** girdiğidir.

| | `require` | Kütüphaneler listesi |
| --- | --- | --- |
| Nerede yazar | Kodun içinde, gözünün önünde | Panelde, kodda iz bırakmaz |
| Ne verir | Seçtiğin adla tek bir nesne | Bütün fonksiyonları, kendi adlarıyla |
| Aynı ad iki yerde varsa | Sorun yok: `cuzdan.sil`, `kapi.sil` | Sonra gelen öncekinin üstüne yazar, kimse haber vermez |

`cuzdan` ve `kapi` dosyalarının ikisinde de `sil` adında bir fonksiyon var, ikisini de kullanman gerekiyor. Hangi cümle doğru?

```secenek
- [ ] İkisi de aynı işi yapar, fark yalnız yazılışta. :: Listede iki `sil` tek kutuya düşer ve sonra gelen kazanır. `require` ile ikisi ayrı nesnede durur.
- [x] `require` modülü istediğin adla bir değer olarak verir; liste kodu aynı scriptin içine ekler. :: Doğru. O yüzden `require` ile iki `sil` çakışmaz: biri `cuzdan.sil`, öteki `kapi.sil`.
- [ ] Liste daha güvenlidir, çünkü iki `sil` varsa Mappet hata verir. :: Hata vermez. Sonra eklenen, öncekinin üstüne sessizce yazar ve yanlış `sil` çalışır.
- [ ] `require` her çağrıda dosyayı diskten yeniden okur, liste bir kez okur. :: İkisi de script yüklenirken okunur. Birazdan bunun başına ne açtığını göreceksin.
```

## Değiştirdim ama değişmedi
bravo: Artık biliyorsun: modülü değiştirince, onu isteyen scripti yeniden yüklersin.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 12}}

Modülü düzelttin, kaydettin, oyunda hâlâ eskisi çalışıyor. En çok zaman yiyen tuzak budur.

Nedeni şu: Benzersiz açık bir script **bir kez** yüklenir ve öyle kalır. `require` ile gelen modül de o sırada yüklenir, scriptle birlikte bellekte durur. Buna modül **önbelleği** denir. `market` scriptini kaydetmek onu yeniden yükler. Ama `lib/cuzdan` dosyasını kaydetmek `market` scriptini yüklemez, çünkü değişen o değildir.

Çözüm bir komut:

| Komut | Ne yükler |
| --- | --- |
| `/mp script reload market` | Yalnız `market`, istediği modüllerle birlikte |
| `/mp script reload *` | Bütün scriptler |

Köyün parası altından gümüşe döndü. Yazıyı modülde değiştir ve komutu yazmadan önce bir kez dene: eski yazıyı kendi gözünle gör.

```kurulum
{"araclar": ["ayar"], "betik": {"lib/cuzdan": {"benzersiz": false}}, "scripts": {"lib/cuzdan": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction yazi(p)\n{\n    return bakiye(p) + \" altın\";\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    yazi: yazi\n};\n", "market": "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    c.getSubject().send(\"§eKesende: §f\" + cuzdan.yazi(c.getSubject()));\n}\n"}}
```

```gorev
`lib/cuzdan` içinde `" altın"` yazısını `" gümüş"` yap. `market` scriptini yeniden yükle, sonra çalıştır: ekranda gümüş yazsın.
```

```adimlar
1. `lib/cuzdan` içinde yazıyı değiştir, **Kaydet**.
2. `market` scriptini çalıştır. Hâlâ altın yazıyor.
3. Paneli kapat, sohbete yaz: `/mp script reload market`
4. `market` scriptini yeniden çalıştır (F6 da olur).
```

```cozum
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction yazi(p)\n{\n    return bakiye(p) + \" gümüş\";\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    yazi: yazi\n};\n";
yap("calistir:market");
yap("komut:/mp script reload market");
yap("calistir:market");
```

```ipucu
Bellekte eski modülü tutan, onu isteyen scripttir. Yeniden yüklenecek olan da odur.
```

```denetim
dene("Yazı gümüş oldu", function (d) { d.script("market"); d.olsun(d.gordu("12 gumus"), "Ekranda \"12 gümüş\" yazmalıydı, yazan: " + d.sonMesaj()); }, { defter: { altin: 12 } });
dene("Değişiklik modülde, tek yerde", function (d) { d.olsun(sade(d.k.scripts["lib/cuzdan"]).indexOf("gumus") >= 0 && sade(d.k.scripts.market).indexOf("gumus") < 0, "Yazıyı market içinde değil lib/cuzdan içinde değiştir. Yarın onu gösteren ikinci bir script olacak."); });
dene("market yeniden yüklendi ve sonra çalıştı", function (d) { var y = d.k.yapilan || [], r = -1, c = -1; y.forEach(function (x, i) { if (/^komut:\/?mp script reload (market|\*)(\.js)?\s*$/.test(x)) r = i; if (/^(calistir|f6):market|^komut:\/?mp script exec \S+ market/.test(x)) c = i; }); d.olsun(r >= 0, y.some(function (x) { return /script reload lib\/cuzdan/.test(x); }) ? "Modülün kendisini yeniden yükledin. Bellekte eskisini tutan market: /mp script reload market" : "market hâlâ bellekteki eski modülle çalışıyor. Sohbete yaz: /mp script reload market"); d.olsun(c > r, "Yeniden yükledin. Şimdi market scriptini bir kez daha çalıştır ve yeni yazıyı gör."); });
```

```baska
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction yazi(p)\n{\n    return bakiye(p) + \" gümüş\";\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    yazi: yazi\n};\n";
yap("komut:/mp script reload *");
yap("f6:market");
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction yazi(p)\n{\n    return bakiye(p) + \" gümüş\";\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    yazi: yazi\n};\n";
yap("komut:/mp script reload lib/cuzdan");
yap("calistir:market");
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction yazi(p)\n{\n    return bakiye(p) + \" gümüş\";\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    yazi: yazi\n};\n";
yap("calistir:market");
```

```yanlis
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    c.getSubject().send(\"§eKesende: §f\" + cuzdan.bakiye(c.getSubject()) + \" gümüş\");\n}\n";
yap("komut:/mp script reload market");
yap("calistir:market");
```

## Modül herkes için tektir
bravo: Herkesin sepeti ayrı. Modül tek, içindeki kutular kişi sayısı kadar.
bolumler: scripts
ac: scripts/lib/sepet
ortam: {"kontrol": ["f6", "sohbet"], "oyuncular": ["Ece"]}

Modül bellekte **bir kez** durur. Scripti Ece de çalıştırsa sen de çalıştırsan aynı modül kullanılır. Yani modülün en üstündeki kutu ikinizin ortak kutusudur.

`lib/sepet` bunu unutmuş. Senin ekmeğin Ece'nin sepetinde çıkıyor. Dene: `sepet` scriptini kendin çalıştır, sonra Ece için çalıştır.

Modülde oyuncuya özel bilgi tutmanın yolu, her oyuncuya ayrı bir göz ayırmaktır. Gözün etiketi `p.getUniqueId()` olsun. Ad değişebilir, bu kimlik değişmez.

İki şeyi daha bil:

- `market` ile `gorev` aynı modülü isterse her birinin **kendi kopyası** olur. Modül kutusu scriptler arasında bilgi taşımaz.
- Sunucu kapanınca ya da script yeniden yüklenince modül kutusu boşalır. Kalıcı olması gereken bilgi deftere yazılır.

```kurulum
{"araclar": ["ayar"], "betik": {"lib/sepet": {"benzersiz": false}}, "scripts": {"lib/sepet": "var urunler = [];\n\nfunction ekle(p, ad)\n{\n    urunler.push(ad);\n}\n\nfunction listele(p)\n{\n    return urunler.join(\", \");\n}\n\nmodule.exports = {\n    ekle: ekle,\n    listele: listele\n};\n", "sepet": "var sepet = require(\"lib/sepet\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    sepet.ekle(p, \"ekmek\");\n    p.send(\"§eSepetin: §f\" + sepet.listele(p));\n}\n"}}
```

```gorev
`lib/sepet` modülünde her oyuncunun sepeti ayrı olsun. Dışarı verilen iki fonksiyonun adı ve kullanımı değişmesin.
```

```adimlar
1. En üstte tek dizi yerine boş bir nesne: `var sepetler = {};`
2. Oyuncunun gözünü veren bir fonksiyon yaz:

        function kutu(p)
        {
            var id = p.getUniqueId();

            if (!sepetler[id]) sepetler[id] = [];

            return sepetler[id];
        }

3. `ekle` içinde `kutu(p).push(ad);`, `listele` içinde `return kutu(p).join(", ");`
4. `/mp script reload sepet`, sonra kendin ve Ece için çalıştır: `/mp script exec Ece sepet`
```

```cozum
k.scripts["lib/sepet"] = "var sepetler = {};\n\nfunction kutu(p)\n{\n    var id = p.getUniqueId();\n\n    if (!sepetler[id]) sepetler[id] = [];\n\n    return sepetler[id];\n}\n\nfunction ekle(p, ad)\n{\n    kutu(p).push(ad);\n}\n\nfunction listele(p)\n{\n    return kutu(p).join(\", \");\n}\n\nmodule.exports = {\n    ekle: ekle,\n    listele: listele\n};\n";
```

```ipucu
Bir nesne burada çekmeceli dolap gibidir: `sepetler["kimlik"]` o oyuncunun çekmecesidir. Çekmece yoksa önce boş bir dizi koy.
```

```denetim
function kos(d, kim) { d.temizle(); d._bak(d.sistem.calistir("sepet", "main", d.sistem.baglam(kim))); return d.sonMesaj(kim).replace(/^.*?:\s*/, ""); }
dene("Kendi sepetin birikiyor", function (d) { kos(d, d.oyuncu); var s = kos(d, d.oyuncu); d.olsun(s === "ekmek, ekmek", "İki ekmekten sonra sepette \"ekmek, ekmek\" yazmalıydı, yazan: " + s); });
dene("Ece'nin sepeti ayrı", function (d) { var e = d.ortam.oyuncular[1]; kos(d, d.oyuncu); var s = kos(d, e); d.olsun(s === "ekmek", "Ece ilk ekmeğini aldı ama sepetinde \"" + s + "\" var. Senin sepetin ona karışmış."); }, { oyuncular: ["Ece"] });
dene("Araya Ece girince seninki silinmiyor", function (d) { var e = d.ortam.oyuncular[1]; kos(d, d.oyuncu); kos(d, e); var s = kos(d, d.oyuncu); d.olsun(s === "ekmek, ekmek", "Sen iki ekmek aldın, araya Ece girdi. Sepetinde \"" + s + "\" kaldı."); }, { oyuncular: ["Ece"] });
```

```baska
k.scripts["lib/sepet"] = "function ekle(p, ad)\n{\n    var s = p.getStates(),\n        eski = s.getString(\"sepet\");\n\n    s.setString(\"sepet\", eski ? eski + \", \" + ad : ad);\n}\n\nfunction listele(p)\n{\n    return p.getStates().getString(\"sepet\");\n}\n\nmodule.exports = {\n    ekle: ekle,\n    listele: listele\n};\n";
```

```yanlis
k.scripts["lib/sepet"] = "var urunler = [],\n    son = null;\n\nfunction ekle(p, ad)\n{\n    if (son !== p.getUniqueId()) urunler = [];\n\n    son = p.getUniqueId();\n    urunler.push(ad);\n}\n\nfunction listele(p)\n{\n    return urunler.join(\", \");\n}\n\nmodule.exports = {\n    ekle: ekle,\n    listele: listele\n};\n";
```

```yanlis
k.scripts["lib/sepet"] = "var urunler = [];\n\nfunction ekle(p, ad)\n{\n    urunler = [];\n    urunler.push(ad);\n}\n\nfunction listele(p)\n{\n    return urunler.join(\", \");\n}\n\nmodule.exports = {\n    ekle: ekle,\n    listele: listele\n};\n";
```

## Birbirini isteyen iki modül
bravo: Döngü kırıldı: cüzdan günlüğü bilir, günlük cüzdanı bilmez.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 12}, "defterGoster": true}

`lib/cuzdan` harcamayı günlüğe yazmak için `lib/gunluk` modülünü istiyor. `lib/gunluk` da kalan parayı yazmak için `lib/cuzdan` modülünü istiyor. Buna **döngüsel bağ** denir.

Mappet sonsuza kadar dönmez. Sırayı izle:

1. `market`, cüzdanı ister. Cüzdan çalışmaya başlar.
2. İlk satırında günlüğü ister. Günlük çalışmaya başlar.
3. Günlük cüzdanı ister. Cüzdan daha bitmemiş, `module.exports` satırına gelmemiştir. Günlüğe **yarım**, yani boş bir nesne verilir.
4. Ekmek satılırken günlük o boş nesnede `bakiye` arar ve bulamaz.

Hata, yanlış yazılmış bir satırdan değil sıradan doğar. En temiz çözüm bağı tek yöne indirmektir: **alttaki modül üsttekini istemesin.** Günlüğün bilmesi gereken sayıyı ona çağıran versin.

```kurulum
{"araclar": ["ayar"], "betik": {"lib/cuzdan": {"benzersiz": false}, "lib/gunluk": {"benzersiz": false}}, "scripts": {"lib/cuzdan": "var gunluk = require(\"lib/gunluk\");\n\nfunction bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n    gunluk.yaz(p, \"harcadı: \" + tutar);\n\n    return true;\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca\n};\n", "lib/gunluk": "var cuzdan = require(\"lib/cuzdan\");\n\nfunction yaz(p, olay)\n{\n    mappet.getLogger().info(p.getName() + \" \" + olay + \", kalan: \" + cuzdan.bakiye(p));\n}\n\nmodule.exports = {\n    yaz: yaz\n};\n", "market": "var cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n"}}
```

```gorev
`market` çalışınca ekmek satılsın ve günlüğe `Oyuncu harcadı: 5, kalan: 7` biçiminde bir satır düşsün. `lib/gunluk`, `lib/cuzdan` modülünü istemesin; kalan parayı üçüncü bilgi olarak alsın.
```

```adimlar
1. `market` scriptini çalıştır, hatayı oku: `cuzdan.bakiye is not a function`, satır `lib/gunluk` içinde.
2. `lib/gunluk`: `require` satırını sil. `function yaz(p, olay, kalan)` yap, satırın sonuna `cuzdan.bakiye(p)` yerine `kalan` yaz.
3. `lib/cuzdan`: `gunluk.yaz(p, "harcadı: " + tutar, bakiye(p));`
4. `/mp script reload market`, sonra `market` scriptini çalıştır.
```

```cozum
k.scripts["lib/cuzdan"] = "var gunluk = require(\"lib/gunluk\");\n\nfunction bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n    gunluk.yaz(p, \"harcadı: \" + tutar, bakiye(p));\n\n    return true;\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca\n};\n";
k.scripts["lib/gunluk"] = "function yaz(p, olay, kalan)\n{\n    mappet.getLogger().info(p.getName() + \" \" + olay + \", kalan: \" + kalan);\n}\n\nmodule.exports = {\n    yaz: yaz\n};\n";
```

```ipucu
`require` satırını fonksiyonun içine taşımak da hatayı susturur, çünkü o sırada cüzdan tamamlanmıştır. Ama iki modül hâlâ birbirine bağlıdır. Burada bağı gerçekten kesmeni istiyoruz.
```

```denetim
dene("Ekmek satılıyor", function (d) { d._bak({ hata: d.scriptHatasi("market") }); d.olsun(d.oyuncudaki("bread") === 1 && d.puan("altin") === 7, "12 altından 5 düşmeli ve ekmek gelmeliydi. Altın: " + d.puan("altin")); }, { defter: { altin: 12 } });
dene("Günlükte kalan para yazıyor", function (d) { d.script("market"); var l = d.kayit("info"); d.olsun(l.length === 1, "Günlüğe bir satır beklenirken " + l.length + " satır düştü."); d.olsun(/harcad. ?: ?5, kalan: 7$/.test(l[0]), "Günlükte \"harcadı: 5, kalan: 7\" yazmalıydı, yazan: " + l[0]); }, { defter: { altin: 12 } });
dene("Bağ tek yönlü", function (d) { d.olsun(!/require\s*\(\s*["'](\.\/)?lib\/cuzdan/.test(d.k.scripts["lib/gunluk"]), "lib/gunluk hâlâ lib/cuzdan modülünü istiyor. Kalan parayı yaz fonksiyonuna üçüncü bilgi olarak ver."); d.olsun(/require/.test(d.k.scripts["lib/cuzdan"]), "Günlük işi lib/gunluk içinde kalsın; cüzdan onu istemeye devam etsin."); });
```

```yanlis
k.scripts["lib/gunluk"] = "function yaz(p, olay)\n{\n    var cuzdan = require(\"lib/cuzdan\");\n\n    mappet.getLogger().info(p.getName() + \" \" + olay + \", kalan: \" + cuzdan.bakiye(p));\n}\n\nmodule.exports = {\n    yaz: yaz\n};\n";
```

```yanlis
k.scripts["market"] = "var gunluk = require(\"lib/gunluk\");\nvar cuzdan = require(\"lib/cuzdan\");\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cAltının yetmiyor. Kesende \" + cuzdan.bakiye(p) + \" altın var.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan altın: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/gunluk"] = "function yaz(p, olay, kalan)\n{\n    mappet.getLogger().info(p.getName() + \" \" + olay + \", kalan: \" + kalan);\n}\n\nmodule.exports = {\n    yaz: yaz\n};\n";
```

## Görev: üç script, tek cüzdan
bravo: Üç kopya bire indi. Paranın kuralı artık tek dosyada yazıyor.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"altin": 12}, "defterGoster": true}

Şimdi hepsini baştan kendin yap. `market`, `gorev` ve `gunluk` çalışıyor, ama üçü de altın satırını kendi biliyor.

Klasör düzeni için basit bir alışkanlık edin: **oyunun çağırdığı scriptler üstte, yalnız başka scriptlerin istediği dosyalar `lib` klasöründe.** Listeye bakınca hangisinin düğmeye, NPC'ye, bölgeye bağlı olduğunu hemen anlarsın.

Gerçek panelde klasör açmak için script listesine sağ tıklar, **Klasör ekle** dersin. Bu kopyada adı `lib/cuzdan` diye yazman yeter.

```kurulum
{"araclar": ["ayar"], "scripts": {"market": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (bakiye(p) < 5)\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.getStates().add(\"altin\", -5);\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + bakiye(p));\n}\n", "gorev": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    p.getStates().add(\"altin\", 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + bakiye(p));\n}\n", "gunluk": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    p.getStates().add(\"altin\", 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + bakiye(p));\n}\n"}}
```

```gorev
`lib/cuzdan` modülünü aç. Dışarı `bakiye(p)`, `harca(p, tutar)` ve `ver(p, tutar)` versin; `harca` para yetmezse `false` döndürsün. Üç scripti de bu modülü kullanacak hale getir. `"altin"` yazısı yalnız modülde kalsın.
```

```adimlar
1. **+ Ekle**, adı `lib/cuzdan`. İçindeki hazır kodu sil, üç fonksiyonu ve `module.exports` nesnesini yaz.
2. Sol altta **Benzersiz** kutusunu kapat.
3. Üç scriptin başına `var cuzdan = require("lib/cuzdan");` yaz, içlerindeki `bakiye` kopyasını sil.
4. `market`: `if (!cuzdan.harca(p, 5))`. `gorev`: `cuzdan.ver(p, 10);`. `gunluk`: `cuzdan.ver(p, 3);`. Yazılarda `cuzdan.bakiye(p)`.
5. **Kaydet**, üçünü de dene.
```

```cozum
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(\"altin\", tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.betik = { "lib/cuzdan": { benzersiz: false, genel: false, kutuphaneler: [] } };
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```ipucu
`harca` iki iş yapar: önce bakar, yetmezse `false` döndürür. Yeterse düşer ve `true` döndürür. O yüzden market onu doğrudan şartın içinde çağırabilir.
```

```ipucu
Modülde iki `add` olacak: `harca` içinde `-tutar`, `ver` içinde `tutar`.
```

```denetim
var SAHTE = "function bakiye(p) { return p.getStates().getNumber(\"elmas\"); } function ver(p, n) { p.getStates().add(\"elmas\", n); } function harca(p, n) { if (bakiye(p) < n) return false; ver(p, -n); return true; } module.exports = { bakiye: bakiye, harca: harca, ver: ver };";
function hazir(d) { d.olsun(d.k.scripts["lib/cuzdan"] !== undefined, "lib/cuzdan adında bir script yok. + Ekle ile aç; adı klasörüyle birlikte yaz."); }
dene("Oyun eskisi gibi çalışıyor", function (d) { hazir(d); d.script("gorev"); d.olsun(d.puan("altin") === 10, "Görev 10 altın vermeliydi, kesede " + d.puan("altin") + " var."); d.script("market"); d.olsun(d.puan("altin") === 5 && d.oyuncudaki("bread") === 1, "Market 5 altına bir ekmek vermeliydi. Altın: " + d.puan("altin")); d.script("gunluk"); d.script("gunluk"); d.olsun(d.puan("altin") === 8, "Günlük ödül günde bir kez 3 altın vermeli. Beklenen 8, defterde " + d.puan("altin") + "."); }, { defter: {} });
dene("Altın yetmezse satış yok", function (d) { hazir(d); d.script("market"); d.olsun(d.puan("altin") === 2 && d.oyuncudaki("bread") === 0, "2 altını olan oyuncu ekmek alabildi. Altın: " + d.puan("altin")); }, { defter: { altin: 2 } });
dene("Üçü de cüzdana yalnız modülden bakıyor", function (d) { hazir(d); d.k.scripts["lib/cuzdan"] = SAHTE; d.sistem.kur(d.k); d.sistem.komut("mp script reload *", null, true); d.script("gorev"); d.olsun(d.puan("elmas") === 10, "Modüldeki para adını değiştirdik, gorev hâlâ kendi bildiği altına yazıyor. cuzdan.ver kullanmalı."); d.script("market"); d.olsun(d.puan("elmas") === 5, "Modüldeki para adını değiştirdik, market hâlâ eskisine bakıyor. cuzdan.harca kullanmalı."); d.script("gunluk"); d.olsun(d.puan("elmas") === 8, "Modüldeki para adını değiştirdik, gunluk hâlâ eskisine yazıyor. cuzdan.ver kullanmalı."); d.olsun(d.puan("altin") === 0, "Scriptlerden biri altın satırına doğrudan yazıyor."); }, { defter: {} });
dene("Modülün Benzersiz kutusu kapalı", function (d) { hazir(d); d.olsun((((d.k.betik || {})["lib/cuzdan"]) || { benzersiz: true }).benzersiz === false, "lib/cuzdan için Benzersiz açık. Sunucu açılırken kendi başına yüklenir ve \"module is not defined\" hatası yazar. Kutuyu kapat."); });
```

```baska
k.scripts["lib/cuzdan"] = "var ANAHTAR = \"altin\";\n\nexports.bakiye = function (p) { return p.getStates().getNumber(ANAHTAR); };\nexports.ver = function (p, n) { p.getStates().add(ANAHTAR, n); };\nexports.harca = function (p, n)\n{\n    if (exports.bakiye(p) < n) return false;\n\n    exports.ver(p, -n);\n\n    return true;\n};\n";
k.betik = { "lib/cuzdan": { benzersiz: false, genel: false, kutuphaneler: [] } };
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(\"altin\", tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.betik = { "lib/cuzdan": { benzersiz: false, genel: false, kutuphaneler: [] } };
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(\"altin\", tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/cuzdan"] = "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(\"altin\", tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.betik = { "lib/cuzdan": { benzersiz: false, genel: false, kutuphaneler: [] } };
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

## Zor hali: ayarlar da modül
bravo: Fiyat değiştirmek için artık kod okumuyorsun. Tek dosya, dört satır.
bolumler: scripts
ac: scripts/market
ortam: {"kontrol": ["f6", "sohbet"], "defterGoster": true}

Bir hafta sonra "ekmek 5 değil 8 altın olsun" diyeceksin. Sayı `market` içinde, ödüller başka iki dosyada. Bunların hepsi **ayar**dır ve hepsi tek dosyada durabilir.

Modül yalnız fonksiyon vermez, sayı ve yazı da verir. Üstelik bir modül başka bir modülü isteyebilir: para satırının adı da ayar olsun, `lib/cuzdan` onu ayar dosyasından alsın.

```kurulum
{"araclar": ["ayar"], "betik": {"lib/cuzdan": {"benzersiz": false}}, "scripts": {"gorev": "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, 10);\n    p.send(\"§aGörev ödülü 10 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n", "gunluk": "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, 3);\n    p.send(\"§aGünlük ödül 3 altın. Kesende: \" + cuzdan.bakiye(p));\n}\n", "lib/cuzdan": "function bakiye(p)\n{\n    return p.getStates().getNumber(\"altin\");\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(\"altin\", -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(\"altin\", tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n", "market": "var cuzdan = require(\"lib/cuzdan\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, 5))\n    {\n        p.send(\"§cEkmek 5 altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n"}}
```

```gorev
`lib/ayarlar` modülünü aç: `PARA: "altin"`, `EKMEK: 5`, `GOREV: 10`, `GUNLUK: 3`. Dört dosyadaki sayıları ve `"altin"` yazısını buradan aldır. Ekrana yazılan sayılar da ayardan gelsin.
```

```adimlar
1. **+ Ekle**, `lib/ayarlar`. **Benzersiz** kapalı.

        module.exports = {
            PARA: "altin",
            EKMEK: 5,
            GOREV: 10,
            GUNLUK: 3
        };

2. `lib/cuzdan` başına `var ayar = require("lib/ayarlar");`, üç yerde `"altin"` yerine `ayar.PARA`.
3. Üç scriptin başına aynı satırı ekle, `5`, `10` ve `3` yerine `ayar.EKMEK`, `ayar.GOREV`, `ayar.GUNLUK` yaz.
```

```cozum
k.scripts["lib/ayarlar"] = "module.exports = {\n    PARA: \"altin\",\n    EKMEK: 5,\n    GOREV: 10,\n    GUNLUK: 3\n};\n";
k.betik["lib/ayarlar"] = { benzersiz: false, genel: false, kutuphaneler: [] };
k.scripts["lib/cuzdan"] = "var ayar = require(\"lib/ayarlar\");\n\nfunction bakiye(p)\n{\n    return p.getStates().getNumber(ayar.PARA);\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(ayar.PARA, -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(ayar.PARA, tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, ayar.EKMEK))\n    {\n        p.send(\"§cEkmek \" + ayar.EKMEK + \" altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, ayar.GOREV);\n    p.send(\"§aGörev ödülü \" + ayar.GOREV + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, ayar.GUNLUK);\n    p.send(\"§aGünlük ödül \" + ayar.GUNLUK + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```ipucu
İki modülü birden istemek için: `var cuzdan = require("lib/cuzdan"), ayar = require("lib/ayarlar");`
```

```denetim
function yeni(d) { d.olsun(d.k.scripts["lib/ayarlar"] !== undefined, "lib/ayarlar adında bir script yok."); d.k.scripts["lib/ayarlar"] = "module.exports = { PARA: \"puan\", EKMEK: 8, GOREV: 20, GUNLUK: 6 };"; d.sistem.kur(d.k); d.sistem.komut("mp script reload *", null, true); }
dene("Eski sayılarla oyun aynı", function (d) { d.script("gorev"); d.script("market"); d.script("gunluk"); d.olsun(d.puan("altin") === 8, "10 al, 5 harca, 3 al: 8 altın kalmalıydı, defterde " + d.puan("altin") + "."); });
dene("Ödül ve ekmek fiyatı ayardan geliyor", function (d) { yeni(d); d.script("gorev"); d.olsun(d.puan("puan") !== 0, "Ayardaki PARA değişti, cüzdan hâlâ altın satırına yazıyor. lib/cuzdan da lib/ayarlar modülünü istemeli."); d.olsun(d.puan("puan") === 20, "GOREV 20 yapıldı, verilen " + d.puan("puan") + "."); d.script("market"); d.olsun(d.puan("puan") === 12, "EKMEK 8 yapıldı, marketten sonra 12 kalmalıydı, kalan " + d.puan("puan") + "."); });
dene("Günlük ödül ayardan geliyor", function (d) { yeni(d); d.script("gunluk"); d.olsun(d.puan("puan") === 6, "GUNLUK 6 yapıldı, verilen " + d.puan("puan") + "."); });
dene("Ayar dosyası da modül gibi duruyor", function (d) { d.olsun((((d.k.betik || {})["lib/ayarlar"]) || { benzersiz: true }).benzersiz === false, "lib/ayarlar için de Benzersiz kapalı olmalı."); });
dene("Ekrandaki sayılar da ayardan", function (d) { yeni(d); d.script("market"); d.olsun(!/(^|\D)5(\D|$)/.test(d.sonMesaj()), "EKMEK 8 yapıldı, parası yetmeyene hâlâ \"" + d.sonMesaj() + "\" yazıyor. Yazıdaki 5 yerine ayar.EKMEK koy."); d.oyuncu.getStates().setNumber("puan", 100); d.script("gorev"); d.olsun(/(^|\D)20(\D|$)/.test(d.sonMesaj()), "GOREV 20 yapıldı, ekranda \"" + d.sonMesaj() + "\" yazıyor. Yazıdaki 10 yerine ayar.GOREV koy."); d.script("gunluk"); d.olsun(/(^|\D)6(\D|$)/.test(d.sonMesaj()), "GUNLUK 6 yapıldı, ekranda \"" + d.sonMesaj() + "\" yazıyor. Yazıdaki 3 yerine ayar.GUNLUK koy."); });
```

```yanlis
k.scripts["lib/ayarlar"] = "module.exports = {\n    PARA: \"altin\",\n    EKMEK: 5,\n    GOREV: 10,\n    GUNLUK: 3\n};\n";
k.betik["lib/ayarlar"] = { benzersiz: false, genel: false, kutuphaneler: [] };
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, ayar.EKMEK))\n    {\n        p.send(\"§cEkmek \" + ayar.EKMEK + \" altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, ayar.GOREV);\n    p.send(\"§aGörev ödülü \" + ayar.GOREV + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, ayar.GUNLUK);\n    p.send(\"§aGünlük ödül \" + ayar.GUNLUK + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/ayarlar"] = "module.exports = {\n    PARA: \"altin\",\n    EKMEK: 5,\n    GOREV: 10,\n    GUNLUK: 3\n};\n";
k.betik["lib/ayarlar"] = { benzersiz: false, genel: false, kutuphaneler: [] };
k.scripts["lib/cuzdan"] = "var ayar = require(\"lib/ayarlar\");\n\nfunction bakiye(p)\n{\n    return p.getStates().getNumber(ayar.PARA);\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(ayar.PARA, -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(ayar.PARA, tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, ayar.EKMEK))\n    {\n        p.send(\"§cEkmek \" + ayar.EKMEK + \" altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, ayar.GOREV);\n    p.send(\"§aGörev ödülü \" + ayar.GOREV + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

```yanlis
k.scripts["lib/ayarlar"] = "module.exports = {\n    PARA: \"altin\",\n    EKMEK: 5,\n    GOREV: 10,\n    GUNLUK: 3\n};\n";
k.scripts["lib/cuzdan"] = "var ayar = require(\"lib/ayarlar\");\n\nfunction bakiye(p)\n{\n    return p.getStates().getNumber(ayar.PARA);\n}\n\nfunction harca(p, tutar)\n{\n    if (bakiye(p) < tutar) return false;\n\n    p.getStates().add(ayar.PARA, -tutar);\n\n    return true;\n}\n\nfunction ver(p, tutar)\n{\n    p.getStates().add(ayar.PARA, tutar);\n}\n\nmodule.exports = {\n    bakiye: bakiye,\n    harca: harca,\n    ver: ver\n};\n";
k.scripts["market"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!cuzdan.harca(p, ayar.EKMEK))\n    {\n        p.send(\"§cEkmek \" + ayar.EKMEK + \" altın.\");\n\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aEkmek aldın. Kalan: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gorev"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    cuzdan.ver(p, ayar.GOREV);\n    p.send(\"§aGörev ödülü \" + ayar.GOREV + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
k.scripts["gunluk"] = "var cuzdan = require(\"lib/cuzdan\"),\n    ayar = require(\"lib/ayarlar\");\n\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        bugun = Math.floor(Date.now() / 86400000);\n\n    if (p.getStates().getNumber(\"odul_gunu\") === bugun)\n    {\n        p.send(\"§7Bugünkü ödülünü aldın.\");\n\n        return;\n    }\n\n    p.getStates().setNumber(\"odul_gunu\", bugun);\n    cuzdan.ver(p, ayar.GUNLUK);\n    p.send(\"§aGünlük ödül \" + ayar.GUNLUK + \" altın. Kesende: \" + cuzdan.bakiye(p));\n}\n";
```

## Kendi oyununda yap

Kendi scriptlerinde en az iki yerde geçen bir iş bul: para, mesaj, konum, yetki sorusu.

```liste
- Script listesine sağ tıkla, **Klasör ekle**, `lib`. :: Klasör seçiliyken + ile eklediğin script onun içine girer. Dosya `<dünya>/mappet/scripts/lib` klasöründedir ve uzantısı `.js` olur. TypeScript ya da yeni JavaScript yazılmaz.
- Ortak kodu modüle taşı, **Benzersiz** kutusunu kapat. :: Kutu, script listesinin altındaki **Script ayarları** kartındadır.
- Onu isteyen scriptleri `require` ile bağla ve hepsini çalıştır. :: Bulunamadı hatası gelirse klasörü, harfleri ve tırnağı karşılaştır.
- Modülde bir yazıyı değiştir, `/mp script reload *` yaz. :: Eski yazı kaldıysa onu isteyen script yeniden yüklenmemiştir. `require` hiç çalışmıyorsa sunucu ayarlarında `scripts.allow_require` kapalı olabilir.
```

## Son
- `module.exports` tezgâhtır: modülün dışarı verdiği nesne. `exports = ...` bir şey açmaz.
- Ad, scripts klasöründen yoldur ve tırnak içinde bir bütün yazılır: `require("lib/cuzdan")`.
- Kütüphaneler listesi kodu scriptin içine ekler, `require` istediğin adla bir nesne verir.
- Modülü değiştirince onu **isteyen** scripti yeniden yükle: `/mp script reload market`.
- Modülün üstündeki kutu herkesindir. Kişiye özel bilgi, kimlikle ayrılmış gözde ya da defterde durur.
- İki modül birbirini isterse biri yarım kalır. Bağ tek yönlü olsun.

Dosyaların düzenli. Peki listedeki on oyuncudan birinin kaydı bozuksa öteki dokuzuna ne olur? Sıradaki ders **Yakala ve sürdür**.
