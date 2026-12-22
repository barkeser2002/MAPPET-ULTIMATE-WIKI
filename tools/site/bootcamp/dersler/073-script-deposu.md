# Script deposu: defterden ayrı kayıt
slug: script-deposu
seviye: zor
bolum: Kalıcı veri
sure: 12
simge: chest
ozet: Her kayıtlı scriptin kendi çekmecesi var: c.getStorage(). Neyi deftere, neyi eşyaya, neyi depoya yazacağını seç.
hedef: Bir mini oyunun sayacını ve rekorunu scriptin kendi deposunda tutacak, dört kayıt yerinden doğru olanı seçeceksin.

Sunucu defterini aç: kapılar, sayaçlar, rekorlar, çekiliş listeleri, geçen yılın etkinliği. Hepsi aynı sayfada. Hangisini hangi script yazıyor, silsen ne bozulur? Kimse bilmiyor.

Defter ortak panodur. **Script deposu** ise scriptin kendi çekmecesidir: yalnız o script açar, kimse karıştırmaz, sunucu kapanınca da kalır.

## Çekmeceyi aç
bravo: Sayaç 42. Sunucu kapanıp açılsa da oradan devam eder.
ortam: {"taze": "kod", "scriptAd": "oyun", "defterGoster": true, "depolar": {"oyun": {"oyun_sayisi": 41}}}

`c.getStorage()` bu scriptin deposunu verir. Kullanımı deftere benzer, ama daha kısa: koymak için hep **`set`**, sayı almak için **`getNumber`**.

```javascript
var depo = c.getStorage();

depo.set("acilis", 3);
depo.getNumber("acilis");     // 3
```

Mappet depoyu `<dünya>/mappet/script_data/oyun.json` dosyasına yazar. Dosyanın adı scriptin adıdır: her scriptin kendi dosyası.

Fonksiyonların dışına yazdığın `var sayac` ile karıştırma. O kutu script yeniden yüklenince ya da sunucu kapanınca silinir.

```gorev
`oyun` scripti her çalıştığında depodaki `oyun_sayisi` bir artsın ve oyuncuya `Bu oyun 42 kez oynandı.` gibi yazsın. Depoda şu an 41 var.
```

```baslangic
var oyunSayisi = 0;

function main(c)
{
    var p = c.getSubject();

    oyunSayisi++;
    p.send("§eBu oyun " + oyunSayisi + " kez oynandı.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage();

    depo.set("oyun_sayisi", depo.getNumber("oyun_sayisi") + 1);
    p.send("§eBu oyun " + depo.getNumber("oyun_sayisi") + " kez oynandı.");
}
```

```ipucu
Önce oku, bir ekle, geri koy: `depo.set("oyun_sayisi", depo.getNumber("oyun_sayisi") + 1);`
```

```ipucu
Dışarıdaki `var oyunSayisi` artık gerekmiyor.
```

```denetim
dene("41'den devam ediyor", function (d) { d.calistir(); d.olsun(d.gordu(/ 42 kez/), "Depoda 41 vardı, 42 yazmalıydı. Ekranda: " + d.sonMesaj()); }, { depolar: { oyun: { oyun_sayisi: 41 } } });
dene("Yeni değer depoda", function (d) { d.calistir(); d.calistir(); d.olsun(d.depo().oyun_sayisi === 43, "İki oyundan sonra depoda oyun_sayisi 43 olmalı, şu an " + d.depo().oyun_sayisi + "."); }, { depolar: { oyun: { oyun_sayisi: 41 } } });
dene("Boş depoda 1'den başlıyor", function (d) { d.calistir(); d.olsun(d.gordu(/ 1 kez/), "İlk oyunda 1 yazmalıydı. Ekranda: " + d.sonMesaj()); d.olsun(d.depo().oyun_sayisi === 1, "Sayı depoya yazılmadı ya da başka bir adla yazıldı. Ad: oyun_sayisi"); }, { depolar: {} });
```

```baska
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        n = depo.has("oyun_sayisi") ? depo.get("oyun_sayisi") : 0;

    n = n + 1;
    depo.set("oyun_sayisi", n);
    p.send("§eBu oyun " + n + " kez oynandı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        n = depo.getNumber("oyun_sayisi") + 1;

    p.send("§eBu oyun " + n + " kez oynandı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = p.getStates();

    depo.setNumber("oyun_sayisi", depo.getNumber("oyun_sayisi") + 1);
    p.send("§eBu oyun " + depo.getNumber("oyun_sayisi") + " kez oynandı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage();

    depo.set("oyun_sayisi", depo.getString("oyun_sayisi") + 1);
    p.send("§eBu oyun " + depo.getString("oyun_sayisi") + " kez oynandı.");
}
```

## Yoksa ne gelir?
bravo: İlk yarışçının rekoru da yazıldı, çünkü önce rekor var mı diye sordun.
ortam: {"taze": "kod", "ad": "Oyuncu", "scriptAd": "oyun", "defterGoster": true, "depolar": {}, "defter": {"sure": 48}}

Depoda olmayan bir adı okursan hata çıkmaz. Ne geldiği, nasıl sorduğuna bağlıdır:

- `depo.get("rekor")` için **`null`**
- `depo.getNumber("rekor")` için **`0`**
- `depo.getString("rekor")` için boş yazı
- `depo.has("rekor")` için `false`

Tuzak: bu oyunda **küçük süre iyidir**. Rekor yokken `getNumber` 0 verir. Hiçbir oyuncu parkuru 0 saniyeden kısa sürede bitiremez, yani ilk rekor hiç yazılmaz.

Bir tuzak daha: sayı koyduğun adı `getString` ile okuma. 48 değil `48.0` gelir.

```gorev
Parkurun rekorunu tut: süre `rekor` süresinden kısaysa **ya da** hiç rekor yoksa `rekor` ve `rekor_sahibi` yazılsın. Süre oyuncunun defterindeki `sure` satırında.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        sure = p.getStates().getNumber("sure");

    if (sure < depo.getNumber("rekor"))
    {
        depo.set("rekor", sure);
        depo.set("rekor_sahibi", p.getName());
        p.send("§6Yeni rekor: " + sure + " saniye");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        sure = p.getStates().getNumber("sure");

    if (!depo.has("rekor") || sure < depo.getNumber("rekor"))
    {
        depo.set("rekor", sure);
        depo.set("rekor_sahibi", p.getName());
        p.send("§6Yeni rekor: " + sure + " saniye");
    }
}
```

```ipucu
İki sebepten biri yeter: rekor hiç yok, ya da yeni süre daha kısa. "Ya da" `||` ile yazılır, "yok" `!depo.has(...)` ile.
```

```denetim
dene("İlk koşan rekortmen oluyor", function (d) { d.calistir(); d.olsun(d.depo().rekor === 48, "Depo boştu ve oyuncu 48 saniyede bitirdi, ama depoda rekor " + (d.depo().rekor === undefined ? "yok" : d.depo().rekor) + "."); d.olsun(d.depo().rekor_sahibi === "Oyuncu", "rekor_sahibi " + d.depo().rekor_sahibi + " oldu, oyuncunun adı olmalıydı."); }, { depolar: {}, defter: { sure: 48 } });
dene("Daha kısa süre rekoru alıyor", function (d) { d.calistir(); d.olsun(d.depo().rekor === 48 && d.depo().rekor_sahibi === "Oyuncu", "48 saniye 61'den kısa ama rekor değişmedi: " + d.depo().rekor + ", " + d.depo().rekor_sahibi); }, { depolar: { oyun: { rekor: 61, rekor_sahibi: "Naz" } }, defter: { sure: 48 } });
dene("Daha uzun süre rekoru bozmuyor", function (d) { d.calistir(); d.olsun(d.depo().rekor === 48 && d.depo().rekor_sahibi === "Naz", "61 saniye 48'i geçmemeliydi, depoda " + d.depo().rekor + ", " + d.depo().rekor_sahibi + " yazıyor."); }, { depolar: { oyun: { rekor: 48, rekor_sahibi: "Naz" } }, defter: { sure: 61 } });
```

```baska
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        sure = p.getStates().getNumber("sure"),
        rekor = depo.get("rekor");

    if (rekor === null || sure < rekor)
    {
        depo.set("rekor", sure);
        depo.set("rekor_sahibi", String(p.getName()));
        p.send("§6Yeni rekor: " + sure + " saniye");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        sure = p.getStates().getNumber("sure");

    if (sure > depo.getNumber("rekor"))
    {
        depo.set("rekor", sure);
        depo.set("rekor_sahibi", p.getName());
        p.send("§6Yeni rekor: " + sure + " saniye");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        sure = p.getStates().getNumber("sure");

    if (depo.has("rekor") && sure < depo.getNumber("rekor"))
    {
        depo.set("rekor", sure);
        depo.set("rekor_sahibi", p.getName());
        p.send("§6Yeni rekor: " + sure + " saniye");
    }
}
```

## Liste koymak istersen
bravo: Liste yazıya döndü, depoya sığdı, okurken yine liste oldu.
ortam: {"taze": "kod", "ad": "Oyuncu", "scriptAd": "oyun", "defterGoster": true, "depolar": {"oyun": {"son_uc": "[\"Ece\",\"Can\",\"Naz\"]"}}}

Depo üç tür değer tutar: **yazı, sayı, doğru/yanlış**. Dizi ya da nesne koyarsan Mappet durur ve ne yapacağını söyler:

```text
Script storage keeps only text, numbers and true/false; save objects as text with JSON.stringify
```

Çaresini biliyorsun: koyarken `JSON.stringify`, okurken `JSON.parse`. Boş depoda okunacak yazı olmadığını da unutma.

Bir scriptin deposu en çok 1 MB yer tutar. On binlerce satırlık kayıt için değil, sayaçlar ve kısa listeler içindir.

```gorev
Oyunu bitiren son üç kişi `son_uc` adıyla depoda dursun, en yeni başta olsun. Sohbete `Son oynayanlar: Oyuncu, Ece, Can` gibi yazılsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        liste = depo.get("son_uc") || [];

    liste.unshift(p.getName());
    liste = liste.slice(0, 3);

    depo.set("son_uc", liste);
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        liste = depo.has("son_uc") ? JSON.parse(depo.getString("son_uc")) : [];

    liste.unshift(p.getName());
    liste = liste.slice(0, 3);

    depo.set("son_uc", JSON.stringify(liste));
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

```ipucu
Okurken: `depo.has("son_uc") ? JSON.parse(depo.getString("son_uc")) : []`. Yazarken: `JSON.stringify(liste)`.
```

```denetim
dene("Boş depoda ilk ad yazılıyor", function (d) { d.calistir(); d.olsun(d.gordu(/oynayanlar: oyuncu$/), "Boş depoyla \"Son oynayanlar: Oyuncu\" yazmalıydı. Ekranda: " + d.sonMesaj()); }, { depolar: {} });
dene("En yeni başta, en çok üç kişi", function (d) { d.calistir(); d.olsun(d.gordu(/oyuncu, ece, can$/), "Ece, Can, Naz varken Oyuncu bitirdi: \"Oyuncu, Ece, Can\" yazmalıydı. Ekranda: " + d.sonMesaj()); }, { depolar: { oyun: { son_uc: "[\"Ece\",\"Can\",\"Naz\"]" } } });
dene("Depodaki yazı yeniden okunabiliyor", function (d) { d.calistir(); d.calistir(); var y = d.depo().son_uc, l; try { l = JSON.parse(y); } catch (e) { l = null; } d.olsun(Array.isArray(l) && l.length === 2, "Depodaki son_uc bir listeye çevrilemiyor: " + y); }, { depolar: {} });
```

```baska
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        yazi = depo.getString("son_uc"),
        liste = yazi === "" ? [] : yazi.split(",");

    liste = JSON.parse(yazi || "[]");
    liste.splice(0, 0, p.getName());

    if (liste.length > 3) liste.length = 3;

    depo.set("son_uc", JSON.stringify(liste));
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        liste = depo.has("son_uc") ? JSON.parse(depo.getString("son_uc")) : [];

    liste.unshift(p.getName());
    liste = liste.slice(0, 3);

    depo.set("son_uc", liste);
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        liste = JSON.parse(depo.getString("son_uc"));

    liste.unshift(p.getName());
    liste = liste.slice(0, 3);

    depo.set("son_uc", JSON.stringify(liste));
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        depo = c.getStorage(),
        liste = depo.has("son_uc") ? JSON.parse(depo.getString("son_uc")) : [];

    liste.push(p.getName());
    liste = liste.slice(0, 3);

    depo.set("son_uc", JSON.stringify(liste));
    p.send("§eSon oynayanlar: " + liste.join(", "));
}
```

## Nereye yazmalı?

Artık dört kayıt yerin var. Yanlış yere yazılan bilgi silinmez, **bulunamaz**. Seçerken iki soru sor: bu bilgi **kime ait** ve **başka kim okuyacak**?

- **Oyuncu defteri**: o oyuncuya ait. Koşul blokları, diyaloglar ve başka scriptler de okur.
- **Sunucu defteri**: herkese ait ve ortak. Bölge koşulu, görev, başka script okur.
- **Eşya etiketi**: eşyanın kendisine ait. Eşya kimdeyse bilgi ondadır.
- **Script deposu**: yalnız bir scriptin işine yarayan bilgi. Panelde görünmez, koşul bloğu okuyamaz.

```gorev
Her bilgiyi en uygun yerine taşı.
```

```tasi
- Ece'nin kaç altını var => Oyuncu defteri :: Ece'ye ait ve market, görev, sandık hepsi okuyor.
- Zindan kapısı açık mı, bölge koşulu da okuyor => Sunucu defteri :: Herkes için aynı ve script dışından okunuyor.
- Bu kılıç kaç zombi kesti => Eşya etiketi :: Kılıç el değiştirirse sayı da onunla gider.
- Parkurun rekoru, yalnız parkur scripti yazıp okuyor => Script deposu :: Başka kimse okumuyor. Ortak panoda yer kaplamasın.
- Oyuncu eğitimi bitirdi mi, diyalog da soruyor => Oyuncu defteri :: Kişiye ait. Diyalogdaki koşul bloğu depoyu göremez, defteri görür.
- Bu biletin seri numarası => Eşya etiketi :: Numara bilete ait. Sandığa konsa da üstünde kalır.
- Çekiliş scriptinin 300 adlık listesi => Script deposu :: Uzun ve tek scripte özel. Defter listesini kalabalıklaştırmaz.
```

## Çekmecenin sahibi kim?
bravo: Kodun bir adı oldu, adı olunca deposu da oldu.
bolumler: scripts, blocks
ortam: {"kontrol": ["sag", "kip"], "defterGoster": true}

Duvardaki düğme bir tetikleyici bloğu. İçine **Satır içi** kod yazılmış ve o kod depoyu istiyor. Tıkla, hatayı gör:

```text
Only a saved script has storage (not inline trigger code or the REPL)
```

Deponun adı scriptin adından gelir. Satır içi kodun ve REPL'in **adı yoktur**, o yüzden çekmecesi de yoktur. Yalnız **Scriptler** panelinde kayıtlı bir scriptin deposu olur.

Bu ad bağı bir tuzak daha kurar: scripti **yeniden adlandırırsan** depo peşinden gelmez. Yeni ad yeni ve boş bir çekmecedir; eskisi `script_data` klasöründe eski adıyla durur.

```kurulum
{"scripts": {"sayac": "function main(c)\n{\n    var depo = c.getStorage();\n\n    depo.set(\"basildi\", depo.getNumber(\"basildi\") + 1);\n    c.getSubject().send(\"§eDüğmeye \" + depo.getNumber(\"basildi\") + \" kez basıldı.\");\n}\n"}, "blocks": [{"id": "trigger", "x": 0, "y": 65, "z": 4, "sol": [], "sag": [{"tur": "script", "siklik": 1, "ad": "", "fonksiyon": "", "satirici": true, "kod": "var depo = c.getStorage();\n\ndepo.set(\"basildi\", depo.getNumber(\"basildi\") + 1);\nc.getSubject().send(\"§eDüğmeye \" + depo.getNumber(\"basildi\") + \" kez basıldı.\");"}], "carpisir": true}]}
```

```gorev
Düğmeyi düzelt: sağ tık, satır içi kod yerine kayıtlı `sayac` scriptini çalıştırsın. Sonra düğmeye bir kez bas.
```

```adimlar
1. Bloğa sağ tıkla ve hatayı gör. Yaratıcı moda geç, bloğa sağ tıkla, paneli açılır.
2. Tetikleyicide **Satır içi** kutusunu kapat, **Script** alanında `sayac` seç.
3. Kaydet, hayatta kalma moduna dön, bloğa yeniden sağ tıkla.
```

```cozum
k.blocks[0].sag[0].satirici = false;
k.blocks[0].sag[0].ad = "sayac";
yap("blok:sag");
```

```ipucu
**Satır içi** açık kalırsa kutunun içindeki kod da çalışır ve aynı hatayı verir. Önce onu kapat.
```

```denetim
dene("Düğme sayıyor", function (d) { d.blokaTikla("sag"); d.olsun(d.gordu(/1 kez/), "Düğmeye basınca \"Düğmeye 1 kez basıldı.\" yazmalıydı. Ekranda: " + (d.sonMesaj() || "hiçbir şey")); });
dene("Sayı sayac scriptinin deposunda", function (d) { d.blokaTikla("sag"); d.blokaTikla("sag"); d.olsun(d.depo("sayac").basildi === 2, "İki basıştan sonra sayac deposunda basildi 2 olmalıydı, şu an " + (d.depo("sayac").basildi === undefined ? "yok" : d.depo("sayac").basildi) + "."); });
dene("Düzelttikten sonra bastın", function (d) { var y = d.k.yapilan || []; d.olsun(y.map(function (x) { return /^blok:sag/.test(x); }).lastIndexOf(true) > y.lastIndexOf("kaydet"), "Hayatta kalma modunda bloğa bir kez sağ tıkla."); });
```

```baska
k.scripts["dugme"] = "function main(c)\n{\n    var depo = c.getStorage();\n\n    depo.set(\"basildi\", depo.getNumber(\"basildi\") + 1);\n    c.getSubject().send(\"§eDüğmeye \" + depo.getNumber(\"basildi\") + \" kez basıldı.\");\n}\n";
k.blocks[0].sag[0] = { tur: "script", siklik: 1, ad: "sayac", fonksiyon: "main", satirici: false, kod: "" };
yap("blok:sag");
```

```yanlis
yap("blok:sag");
```

```yanlis
k.blocks[0].sag[0].kod = "var depo = c.getServer().getStates();\n\ndepo.setNumber(\"basildi\", depo.getNumber(\"basildi\") + 1);\nc.getSubject().send(\"§eDüğmeye \" + depo.getNumber(\"basildi\") + \" kez basıldı.\");";
yap("blok:sag");
```

```yanlis
k.blocks[0].sag[0].ad = "sayac";
yap("blok:sag");
```

## Komşu script okuyabilir mi?

`parkur` scripti rekoru kendi deposunda tutuyor. Şimdi `tabela` adında ikinci bir script yazdın ve parkur rekorunu göstermek istiyorsun. `tabela` içinde `c.getStorage().getNumber("rekor")` yazarsan ne gelir?

```secenek
- [x] `0`, çünkü `tabela` kendi boş deposuna bakar :: Her script yalnız kendi çekmecesini açar, başka bir scriptin deposunu isteyen bir emir yoktur. İki script okuyacaksa bilgi sunucu defterinde durmalı ya da tabelayı da `parkur` scriptinin içindeki bir fonksiyon yazmalı.
- [ ] Parkurun rekoru, çünkü ad aynı :: Ad aynı ama çekmece başka. Depo önce scriptin adıyla ayrılır, sonra değerin adıyla.
- [ ] Hata, çünkü başkasının deposuna bakılmaz :: Hata çıkmaz. tabela kayıtlı bir script olduğu için onun da deposu vardır, yalnız boştur. Sessiz yanlış budur.
- [ ] `null`, çünkü öyle bir değer yok :: `get` böyle verir. `getNumber` olmayan değer için 0 verir.
```

## Görev: rekoru taşı
bravo: Naz'ın 120 puanı yeni evinde, sunucu defteri üç satır hafifledi.
bolumler: scripts
ac: scripts/oyun
ortam: {"kontrol": ["f6", "sohbet"], "defter": {"puan": 90}, "sunucuDefter": {"oyun_rekor": 120, "oyun_rekor_sahibi": "Naz", "oyun_sayisi": 14, "kapi_acik": 1}, "defterGoster": true}

`oyun` scripti çalışan bir sunucuda. Üç kaydını sunucu defterinde tutuyor: `oyun_rekor`, `oyun_rekor_sahibi`, `oyun_sayisi`. Bunları kendi deposuna geçir.

Zor kısım kod değil, **eski kayıt**. Yalnız `d` yerine `depo` yazarsan script çalışır, ama depo boştur: Naz'ın aylardır duran 120 puanı bir anda yok olur.

Taşıma bir kez olur ve şöyle ilerler: eski satır duruyor mu, duruyorsa kopyala, sonra eskisini `reset` ile sil. İkinci çalışmada eski satır olmadığı için taşıma kendiliğinden atlanır.

```kurulum
{"scripts": {"oyun": "function main(c)\n{\n    var p = c.getSubject(),\n        d = c.getServer().getStates(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    d.add(\"oyun_sayisi\", 1);\n\n    if (puan > d.getNumber(\"oyun_rekor\"))\n    {\n        d.setNumber(\"oyun_rekor\", puan);\n        d.setString(\"oyun_rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var d = c.getServer().getStates();\n\n    c.getSubject().send(\"§eRekor \" + d.getNumber(\"oyun_rekor\") + \", \" + d.getString(\"oyun_rekor_sahibi\") + \". Oynanan: \" + d.getNumber(\"oyun_sayisi\"));\n}\n"}}
```

```gorev
`oyun` scriptinin iki fonksiyonu da depoyu kullansın (`rekor`, `rekor_sahibi`, `oyun_sayisi`). Eski üç satır ilk çalışmada depoya taşınıp defterden silinsin. `kapi_acik` satırına dokunma.
```

```adimlar
1. En üste taşımayı yapan `depoAl(c)` fonksiyonunu yaz: `d.has("oyun_rekor")` doğruysa üç değeri `depo.set` ile koy, sonra üç satırı `d.reset` ile sil. En sonda `return depo;`
2. `main` içinde `d` yerine `depo = depoAl(c)` kullan. Depoda `add` yoktur: `depo.set("oyun_sayisi", depo.getNumber("oyun_sayisi") + 1);`
3. `tablo` da `depoAl(c)` ile başlasın. Oyundan önce tablo açılabilir.
4. **Çalıştır** ve deftere bak: üç satır gitmiş, depo dolmuş olmalı.
```

```cozum
k.scripts["oyun"] = "function depoAl(c)\n{\n    var depo = c.getStorage(),\n        d = c.getServer().getStates();\n\n    if (d.has(\"oyun_rekor\"))\n    {\n        depo.set(\"rekor\", d.getNumber(\"oyun_rekor\"));\n        depo.set(\"rekor_sahibi\", d.getString(\"oyun_rekor_sahibi\"));\n        depo.set(\"oyun_sayisi\", d.getNumber(\"oyun_sayisi\"));\n        d.reset(\"oyun_rekor\");\n        d.reset(\"oyun_rekor_sahibi\");\n        d.reset(\"oyun_sayisi\");\n    }\n\n    return depo;\n}\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        depo = depoAl(c),\n        puan = p.getStates().getNumber(\"puan\");\n\n    depo.set(\"oyun_sayisi\", depo.getNumber(\"oyun_sayisi\") + 1);\n\n    if (puan > depo.getNumber(\"rekor\"))\n    {\n        depo.set(\"rekor\", puan);\n        depo.set(\"rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var depo = depoAl(c);\n\n    c.getSubject().send(\"§eRekor \" + depo.getNumber(\"rekor\") + \", \" + depo.getString(\"rekor_sahibi\") + \". Oynanan: \" + depo.getNumber(\"oyun_sayisi\"));\n}\n";
```

```ipucu
İki defteri karıştırma: `d` sunucu defteri, `depo` çekmece. Taşıma `d`den okur, `depo`ya yazar.
```

```ipucu
Sırayı bozma: önce kopyala, sonra sil. Arada hata çıkarsa eski kayıt hâlâ yerinde olur.
```

```denetim
dene("Eski rekor kaybolmuyor", function (d) { d.script("oyun"); var x = d.depo("oyun"); d.olsun(x.rekor === 120 && x.rekor_sahibi === "Naz", "Defterde 120, Naz vardı. Şimdi depoda: " + (x.rekor === undefined ? "rekor yok" : x.rekor + ", " + x.rekor_sahibi)); d.olsun(x.oyun_sayisi === 15, "14 oyun vardı, bir tane daha oynandı. Depoda " + (x.oyun_sayisi || "sayı yok") + "."); }, { sunucuDefter: { oyun_rekor: 120, oyun_rekor_sahibi: "Naz", oyun_sayisi: 14, kapi_acik: 1 }, defter: { puan: 90 } });
dene("Defter temizlendi, başkasının satırı durdu", function (d) { d.script("oyun"); var l = ["oyun_rekor", "oyun_rekor_sahibi", "oyun_sayisi"].filter(function (x) { return d.durum(x) !== null; }); d.olsun(!l.length, "Sunucu defterinde hâlâ duruyor: " + l.join(", ")); d.olsun(d.durum("kapi_acik") === 1, "kapi_acik satırı silinmiş. Yalnız bu scriptin üç satırını kaldır."); }, { sunucuDefter: { oyun_rekor: 120, oyun_rekor_sahibi: "Naz", oyun_sayisi: 14, kapi_acik: 1 }, defter: { puan: 90 } });
dene("İkinci oyun rekoru sıfırlamıyor", function (d) { d.script("oyun"); d.oyuncu.getStates().setNumber("puan", 150); d.script("oyun"); d.script("oyun"); var x = d.depo("oyun"); d.olsun(x.rekor === 150 && x.oyun_sayisi === 17, "Üç oyundan sonra rekor 150, sayı 17 olmalıydı. Depoda rekor " + (x.rekor || "yok") + ", sayı " + (x.oyun_sayisi || "yok") + "."); }, { sunucuDefter: { oyun_rekor: 120, oyun_rekor_sahibi: "Naz", oyun_sayisi: 14, kapi_acik: 1 }, defter: { puan: 90 } });
dene("Tablo tek başına da doğru", function (d) { d.script("oyun", "tablo"); d.olsun(d.gordu(/rekor 120, naz\. oynanan: 14/), "Sunucu açılınca ilk iş tablo gösterilirse \"Rekor 120, Naz. Oynanan: 14\" yazmalıydı. Ekranda: " + d.sonMesaj()); }, { sunucuDefter: { oyun_rekor: 120, oyun_rekor_sahibi: "Naz", oyun_sayisi: 14, kapi_acik: 1 }, defter: { puan: 90 } });
```

```baska
k.scripts["oyun"] = "function depoAl(c)\n{\n    var depo = c.getStorage(),\n        d = c.getServer().getStates();\n\n    if (!depo.has(\"tasindi\"))\n    {\n        depo.set(\"rekor\", d.getNumber(\"oyun_rekor\"));\n        depo.set(\"rekor_sahibi\", d.getString(\"oyun_rekor_sahibi\"));\n        depo.set(\"oyun_sayisi\", d.getNumber(\"oyun_sayisi\"));\n        depo.set(\"tasindi\", true);\n        d.reset(\"oyun_rekor\");\n        d.reset(\"oyun_rekor_sahibi\");\n        d.reset(\"oyun_sayisi\");\n    }\n\n    return depo;\n}\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        depo = depoAl(c),\n        puan = p.getStates().getNumber(\"puan\");\n\n    depo.set(\"oyun_sayisi\", depo.getNumber(\"oyun_sayisi\") + 1);\n\n    if (puan > depo.getNumber(\"rekor\"))\n    {\n        depo.set(\"rekor\", puan);\n        depo.set(\"rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var depo = depoAl(c);\n\n    c.getSubject().send(\"§eRekor \" + depo.getNumber(\"rekor\") + \", \" + depo.getString(\"rekor_sahibi\") + \". Oynanan: \" + depo.getNumber(\"oyun_sayisi\"));\n}\n";
```

```yanlis
k.scripts["oyun"] = "function main(c)\n{\n    var p = c.getSubject(),\n        d = c.getStorage(),\n        puan = p.getStates().getNumber(\"puan\");\n\n    d.set(\"oyun_sayisi\", d.getNumber(\"oyun_sayisi\") + 1);\n\n    if (puan > d.getNumber(\"rekor\"))\n    {\n        d.set(\"rekor\", puan);\n        d.set(\"rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var d = c.getStorage();\n\n    c.getSubject().send(\"§eRekor \" + d.getNumber(\"rekor\") + \", \" + d.getString(\"rekor_sahibi\") + \". Oynanan: \" + d.getNumber(\"oyun_sayisi\"));\n}\n";
```

```yanlis
k.scripts["oyun"] = "function depoAl(c)\n{\n    var depo = c.getStorage(),\n        d = c.getServer().getStates();\n\n    {\n        depo.set(\"rekor\", d.getNumber(\"oyun_rekor\"));\n        depo.set(\"rekor_sahibi\", d.getString(\"oyun_rekor_sahibi\"));\n        depo.set(\"oyun_sayisi\", d.getNumber(\"oyun_sayisi\"));\n        d.reset(\"oyun_rekor\");\n        d.reset(\"oyun_rekor_sahibi\");\n        d.reset(\"oyun_sayisi\");\n    }\n\n    return depo;\n}\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        depo = depoAl(c),\n        puan = p.getStates().getNumber(\"puan\");\n\n    depo.set(\"oyun_sayisi\", depo.getNumber(\"oyun_sayisi\") + 1);\n\n    if (puan > depo.getNumber(\"rekor\"))\n    {\n        depo.set(\"rekor\", puan);\n        depo.set(\"rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var depo = depoAl(c);\n\n    c.getSubject().send(\"§eRekor \" + depo.getNumber(\"rekor\") + \", \" + depo.getString(\"rekor_sahibi\") + \". Oynanan: \" + depo.getNumber(\"oyun_sayisi\"));\n}\n";
```

```yanlis
k.scripts["oyun"] = "function depoAl(c)\n{\n    var depo = c.getStorage(),\n        d = c.getServer().getStates();\n\n    if (d.has(\"oyun_rekor\"))\n    {\n        depo.set(\"rekor\", d.getNumber(\"oyun_rekor\"));\n        depo.set(\"rekor_sahibi\", d.getString(\"oyun_rekor_sahibi\"));\n        depo.set(\"oyun_sayisi\", d.getNumber(\"oyun_sayisi\"));\n        d.reset(\"oyun_rekor\");\n        d.reset(\"oyun_rekor_sahibi\");\n        d.reset(\"oyun_sayisi\");\n    }\n\n    return depo;\n}\n\nfunction main(c)\n{\n    var p = c.getSubject(),\n        depo = depoAl(c),\n        puan = p.getStates().getNumber(\"puan\");\n\n    depo.set(\"oyun_sayisi\", depo.getNumber(\"oyun_sayisi\") + 1);\n\n    if (puan > depo.getNumber(\"rekor\"))\n    {\n        depo.set(\"rekor\", puan);\n        depo.set(\"rekor_sahibi\", p.getName());\n        p.send(\"§6Yeni rekor: \" + puan);\n    }\n}\n\nfunction tablo(c)\n{\n    var depo = c.getStorage();\n\n    c.getSubject().send(\"§eRekor \" + depo.getNumber(\"rekor\") + \", \" + depo.getString(\"rekor_sahibi\") + \". Oynanan: \" + depo.getNumber(\"oyun_sayisi\"));\n}\n";
```

## Zor hali: sürüm ve geciken iş
bravo: Eski çekmece yeni düzene geçti, iki saniye sonra çalışan iş de deposunu biliyor.
ortam: {"taze": "kod", "scriptAd": "oyun", "defterGoster": true, "depolar": {"oyun": {"rekor": 120, "rekor_sahibi": "Naz"}}, "defter": {"puan": 90}}

Oyun büyüdü: tek rekor değil **ilk üç** tutulacak. Eski depoda `rekor` ve `rekor_sahibi` var, yenisinde `rekorlar` adında bir JSON listesi olacak. Veri sürümü dersindeki fikir burada da geçerli: depoya **`surum`** koy.

Sürümü olmayan depoda `getNumber("surum")` 0 verir, yani "2'den küçük" sorusu hem eski depoyu hem bomboş depoyu yakalar.

Kodda bir tuzak daha var. Sonuç iki saniye sonra yazılıyor ve zamanlanan fonksiyona gelen `c2` olayının **script adı yoktur**: `c2.getStorage()` aynı "Only a saved script" hatasını verir. Depoyu **önceden**, `c` ile al; içerideki fonksiyon o kutuyu görür.

```gorev
`hazirla(depo)` eski depoyu 2. sürüme geçirsin: eski rekor varsa listenin ilk elemanı olsun, eski iki alan `remove` ile silinsin, `surum` 2 olsun. Sonra gecikmeli mesajı çalışır hale getir.
```

```baslangic
function hazirla(depo)
{
    // surum yoksa eski iki alanı listeye çevir

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(c2.getStorage().getString("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

```cozum
function hazirla(depo)
{
    var liste = [];

    if (depo.getNumber("surum") < 2)
    {
        if (depo.has("rekor"))
        {
            liste.push({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") });
        }

        depo.set("rekorlar", JSON.stringify(liste));
        depo.remove("rekor");
        depo.remove("rekor_sahibi");
        depo.set("surum", 2);
    }

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(depo.getString("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

```ipucu
Üç durum var: eski depo, boş depo, zaten 2. sürüm. İlk ikisinde de `rekorlar` yazılmalı, yoksa `JSON.parse` boş yazıda durur.
```

```ipucu
Gecikmeli fonksiyonda `c2.getStorage()` yerine dışarıdaki `depo` kutusunu kullan.
```

```denetim
dene("Eski rekor listeye taşındı", function (d) { d.calistir(); d.bekle(45); var x = d.depo(), l = JSON.parse(x.rekorlar || "[]"); d.olsun(l.length === 2 && l[0].ad === "Naz" && l[0].puan === 120 && l[1].puan === 90, "Naz 120 ile birinci, Oyuncu 90 ile ikinci olmalıydı. Depodaki liste: " + x.rekorlar); d.olsun(x.surum === 2 && x.rekor === undefined && x.rekor_sahibi === undefined, "Taşımadan sonra surum 2 olmalı, rekor ile rekor_sahibi silinmeli. Depoda: " + Object.keys(x).join(", ") + ", surum " + (x.surum || "yok")); }, { depolar: { oyun: { rekor: 120, rekor_sahibi: "Naz" } }, defter: { puan: 90 } });
dene("Boş depoda da çalışıyor", function (d) { d.calistir(); d.bekle(45); var l = JSON.parse(d.depo().rekorlar || "[]"); d.olsun(l.length === 1 && l[0].puan === 90, "Boş depoda yalnız bu oyunun sonucu olmalıydı: " + d.depo().rekorlar); }, { depolar: {}, defter: { puan: 90 } });
dene("Yeni depo ikinci kez taşınmıyor", function (d) { d.calistir(); d.calistir(); d.calistir(); d.bekle(45); var l = JSON.parse(d.depo().rekorlar || "[]"); d.olsun(l.length === 3 && l[0].ad === "Ece" && l[0].puan === 200, "2. sürüm depoda Ece 200 ile birinciydi. Üç oyundan sonra liste: " + d.depo().rekorlar); }, { depolar: { oyun: { surum: 2, rekorlar: "[{\"ad\":\"Ece\",\"puan\":200}]" } }, defter: { puan: 90 } });
dene("İki saniye sonra birinci yazıyor", function (d) { d.calistir(); d.bekle(45); d.olsun(d.gordu(/birinci: naz, 120/), "İki saniye sonra \"Birinci: Naz, 120\" yazmalıydı. Ekranda: " + (d.sonMesaj() || "hiçbir şey")); }, { depolar: { oyun: { rekor: 120, rekor_sahibi: "Naz" } }, defter: { puan: 90 } });
```

```baska
function hazirla(depo)
{
    if (!depo.has("surum"))
    {
        depo.set("rekorlar", depo.get("rekor") === null ? "[]" : JSON.stringify([{ puan: depo.get("rekor"), ad: depo.get("rekor_sahibi") }]));
        depo.remove("rekor");
        depo.remove("rekor_sahibi");
        depo.set("surum", 2);
    }

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(depo.get("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

```yanlis
function hazirla(depo)
{
    var liste = [];

    if (depo.getNumber("surum") < 2)
    {
        if (depo.has("rekor"))
        {
            liste.push({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") });
        }

        depo.set("rekorlar", JSON.stringify(liste));
        depo.remove("rekor");
        depo.remove("rekor_sahibi");
        depo.set("surum", 2);
    }

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(c2.getStorage().getString("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

```yanlis
function hazirla(depo)
{
    var liste = [];

    if (depo.getNumber("surum") < 2)
    {
        {
            liste.push({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") });
        }

        depo.set("rekorlar", JSON.stringify(liste));
        depo.remove("rekor");
        depo.remove("rekor_sahibi");
        depo.set("surum", 2);
    }

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(depo.getString("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

```yanlis
function hazirla(depo)
{
    var liste = [];

    if (depo.getNumber("surum") < 2)
    {
        if (depo.has("rekor"))
        {
            liste.push({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") });
        }

        depo.set("rekorlar", JSON.stringify(liste));
        depo.remove("rekor");
        depo.remove("rekor_sahibi");
    }

    return depo;
}

function main(c)
{
    var p = c.getSubject(),
        depo = hazirla(c.getStorage()),
        liste = JSON.parse(depo.getString("rekorlar"));

    liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });
    liste.sort(function (a, b) { return b.puan - a.puan; });
    depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));

    c.scheduleScript(40, function (c2)
    {
        var ilk = JSON.parse(depo.getString("rekorlar"))[0];

        p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);
    });
}
```

## Kendi oyununda yap

Kendi dünyanda bir sayaçla başla, sonra dosyasını gözünle gör.

```liste
- Depoya yazan bir script kaydet ve iki kez çalıştır. :: Sayı artmalı. Satır içi kodda ya da REPL'de deneme, orada depo yoktur.
- `<dünya>/mappet/script_data/` klasörünü aç. :: Scriptinin adıyla bir `.json` dosyası vardır. Mappet onu birkaç saniyede bir ve dünya kapanırken yazar, hemen görünmeyebilir. Dünya açıkken dosyayı elle değiştirme.
- Dünyadan çık, geri gir, scripti yeniden çalıştır. :: Sayı kaldığı yerden sürmeli. Baştan başlıyorsa değer depoda değil, bir kutudadır.
- Sunucu defterini aç, tek bir scriptin kullandığı satırları bul. :: Depoya taşımaya aday olanlar bunlardır. Koşul bloğu, diyalog ya da başka script okuyorsa yerinde kalsın.
```

## Son
- `c.getStorage()` kayıtlı scriptin kendi deposudur. Satır içi kodda, REPL'de ve zamanlanan fonksiyonun `c2` olayında yoktur.
- Yazı, sayı ve doğru/yanlış tutar. Liste ve nesne `JSON.stringify` ile girer.
- Olmayan değer: `get` ile `null`, `getNumber` ile 0. Var mı diye `has` sorar.
- Kişiye ait bilgi oyuncu defterine, ortak bilgi sunucu defterine, eşyaya ait bilgi etikete, scriptin kendi işi depoya.
- Yer değiştirirken eski kaydı taşı, sonra sil.

Kayıtların kalıcı. Bazıları ise kendiliğinden bitmeli: on dakikalık bir güç gibi. Sıradaki ders **Süreli durumlar**.
