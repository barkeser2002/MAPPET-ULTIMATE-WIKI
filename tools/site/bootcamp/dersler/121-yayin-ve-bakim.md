# Yayınla ve bak
slug: yayin-ve-bakim
seviye: zor
bolum: Sunucuya çıkış
sure: 15
simge: redstone_torch
ozet: Yeni özelliği kapalı koy, üç kişiyle dene, bozulursa bir komutla kapat, düzelince herkese aç.
hedef: Bir özelliği açma kapama anahtarına bağlayacak, canlı sunucuya küçük adımlarla yayınlayacak ve günlükten gelen ilk hatada sakin kalacaksın.

Yeni bir lamba takacaksın. Önce sigortayı kapatır, lambayı takar, sonra düğmeye basarsın. Duman çıkarsa düğmeyi kapatırsın; evi yıkmazsın.

Oyuncular içerideyken yayın yapmak da böyledir. Kodu **koymak** ile özelliği **açmak** iki ayrı iştir. Bu derste ikisinin arasına düğmeyi koyuyorsun.

## Kapalı doğan özellik
bravo: Script sunucuda duruyor ama kimse görmüyor. Açmak artık tek satırlık bir komut.
ortam: {"kontrol": ["sohbet"], "defterGoster": true}

Anahtar, **sunucunun defterindeki** tek satırdır:

```text
mp state set ~ acik_carsi acik
mp state set ~ acik_carsi kapali
```

Script her çalıştığında önce bu satıra bakar. Satırı konsoldan değiştirirsin; scripti açmadan, sunucuyu kapatmadan etkisi bir sonraki tıklamada görülür.

Tuzak: "`kapali` yazıyorsa kapat" demek. Yeni kurduğun sunucuda o satır **hiç yoktur** ve özellik, dosyayı koyduğun anda herkese açılır. Tersini sor: **`acik` yazmıyorsa kapalıdır**.

Dene: sohbete `/mp state set ~ acik_carsi acik` yaz, sonra **Çalıştır**.

```gorev
Çarşı yalnız sunucu defterinde `acik_carsi` satırı `acik` ise çalışsın. Değilse oyuncuya `§7Çarşı henüz kapalı.` yaz ve ekmek verme. Satırı `c.getServer().getStates().getString("acik_carsi")` okur.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        defter = c.getServer().getStates();

    if (defter.getString("acik_carsi") !== "acik")
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```ipucu
`getString`, satır yoksa boş yazı verir. Boş yazı `"acik"` değildir; kapalı sayılması için ayrıca bir şey yapman gerekmez.
```

```ipucu
Mesajdan sonra `return;` yazmazsan script alttaki satırlara devam eder.
```

```denetim
function dolu(d) { return d.esya("bread"); }
dene("Satır yokken kapalı", function (d) { d.calistir(); d.olsun(dolu(d) === 0, "Defterde acik_carsi satırı hiç yok ama çarşı ekmek verdi. Yeni kurulan sunucuda özellik kendiliğinden açılmış olur."); d.olsun(d.gordu("henüz kapalı"), "Oyuncu neden bir şey olmadığını bilmiyor: Çarşı henüz kapalı. yazısı gelmedi."); }, { sunucuDefter: {} });
dene("acik yazınca açılıyor", function (d) { d.calistir(); d.olsun(dolu(d) === 1, "acik_carsi = acik iken " + dolu(d) + " ekmek geldi, 1 olmalı."); d.olsun(!d.gordu("henüz kapalı"), "Çarşı açıkken de kapalı yazısı geliyor."); }, { sunucuDefter: { acik_carsi: "acik" } });
dene("kapali yazınca kapanıyor", function (d) { d.calistir(); d.olsun(dolu(d) === 0, "acik_carsi = kapali iken çarşı yine ekmek verdi. Mesajdan sonra scriptin durması gerekir."); }, { sunucuDefter: { acik_carsi: "kapali" } });
```

```baska
function main(c)
{
    var p = c.getSubject(),
        acik = c.getServer().getStates().getString("acik_carsi") === "acik";

    if (acik)
    {
        p.giveItem(mappet.createItem("minecraft:bread", 1));
        p.send("§aÇarşıdan bir ekmek aldın.");
    }
    else
    {
        p.send("§7Çarşı henüz kapalı.");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = c.getServer().getStates();

    if (defter.getString("acik_carsi") === "kapali")
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = c.getServer().getStates();

    if (defter.getString("acik_carsi") !== "acik")
    {
        p.send("§7Çarşı henüz kapalı.");
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (p.getStates().getString("acik_carsi") !== "acik")
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

## Görev: özelliği anahtara bağla
bravo: Üç konumlu bir düğmen var: kapalı, yalnız denemeciler, herkes. Bundan sonra her yeni özelliğin ilk satırı bu olsun.
ortam: {"kontrol": ["sohbet"], "defterGoster": true, "sunucuDefter": {"acik_carsi": "deneme"}}

Açık ve kapalı arasında bir durak daha lazım: **deneme**. Özelliği önce güvendiğin üç kişi görür. Sorun çıkarsa üç kişi fark eder, bütün sunucu değil.

| `acik_carsi` | Kim girer? |
|---|---|
| `herkes` | herkes |
| `deneme` | defterinde `deneyen` satırı olan oyuncular |
| yok, boş ya da başka bir yazı | kimse |

Denemeciyi konsoldan seçersin: `mp state set Ece deneyen 1`. Oyuncu o sırada içeride olmalı.

Kuralı tek fonksiyona yaz: `acikMi(c, ozellik, p)`. Özelliğin adı dışarıdan gelir; yarın `ev`, öbür gün `arena` aynı fonksiyonu kullanır.

```gorev
`acikMi` fonksiyonunu yaz. `"acik_" + ozellik` satırı `herkes` ise true, `deneme` ise yalnız `deneyen` satırı olan oyuncuya true, geri kalan her durumda false versin. Oyuncunun satırına `p.getStates().has("deneyen")` ile bak.
```

```baslangic
function acikMi(c, ozellik, p)
{
    // herkes, deneme ya da kapalı

    return true;
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```cozum
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik);

    if (d === "herkes") return true;

    return d === "deneme" && p.getStates().has("deneyen");
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```ipucu
İki soru yeter: `d === "herkes"` ise hemen `return true;`. Kalanlar için `d === "deneme"` **ve** `p.getStates().has("deneyen")`.
```

```denetim
function al(d) { d.calistir(); return d.esya("bread"); }
dene("Yazı yokken kimse giremiyor", function (d) { d.oyuncu.getStates().setNumber("deneyen", 1); d.olsun(al(d) === 0, "acik_carsi satırı yok ama çarşı açık. Satır yoksa cevap false olmalı."); }, { sunucuDefter: {} });
dene("deneme: yalnız denemeciler", function (d) { d.olsun(al(d) === 0, "deneyen satırı olmayan oyuncu da girdi. deneme konumunda oyuncunun kendi defterine bakmalısın."); d.oyuncu.getStates().setNumber("deneyen", 1); d.calistir(); d.olsun(d.esya("bread") === 1, "deneyen satırı olan oyuncu giremedi."); }, { sunucuDefter: { acik_carsi: "deneme" } });
dene("herkes: herkes giriyor", function (d) { d.olsun(al(d) === 1, "acik_carsi = herkes iken deneyen satırı olmayan oyuncu giremedi."); }, { sunucuDefter: { acik_carsi: "herkes" } });
dene("Özellikler karışmıyor", function (d) { d.oyuncu.getStates().setNumber("deneyen", 1); d.olsun(al(d) === 0, "acik_ev = herkes çarşıyı da açtı. Anahtarın adını ozellik değişkeninden kur: \"acik_\" + ozellik."); }, { sunucuDefter: { acik_ev: "herkes", acik_carsi: "kapali" } });
```

```baska
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik);

    if (d === "herkes")
    {
        return true;
    }
    else if (d === "deneme" && p.getStates().getNumber("deneyen") === 1)
    {
        return true;
    }

    return false;
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik) || "herkes";

    if (d === "herkes") return true;

    return d === "deneme" && p.getStates().has("deneyen");
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik);

    if (d === "herkes") return true;

    return d === "deneme" && c.getServer().getStates().has("deneyen");
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik);

    if (d === "herkes") return true;

    return d === "deneme";
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

```yanlis
function acikMi(c, ozellik, p)
{
    var d = c.getServer().getStates().getString("acik_" + ozellik);

    if (c.getServer().getStates().getString("acik_ev") === "herkes") return true;

    return d === "deneme" && p.getStates().has("deneyen");
}

function main(c)
{
    var p = c.getSubject();

    if (!acikMi(c, "carsi", p))
    {
        p.send("§7Çarşı henüz kapalı.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 1));
    p.send("§aÇarşıdan bir ekmek aldın.");
}
```

## Neden bu kadar uğraştık?

Yeni çarşın bir gece bozuldu. İçeride 25 oyuncu var; kimi evini kuruyor, kimi arenada.

Anahtar sana ne kazandırır?

```secenek
- [x] Sunucuyu kapatmadan yalnız çarşıyı kapatırsın. :: Bir komut, bir satır. Ev kuran ve arenada olan oyuncular hiçbir şey fark etmez. Hatayı da acele etmeden, deneme sunucusunda ararsın.
- [ ] Çarşının hatasını kendiliğinden düzeltir. :: Anahtar yalnız kapatır. Hatayı yine sen bulursun, ama artık acelen yoktur.
- [ ] Scripti silmeden önce bir yedek almış olursun. :: Anahtar yedek değildir. Yedeği ayrıca alırsın; ikisi birbirinin yerine geçmez.
```

## Üç kişiye aç
bravo: Yeni kod canlıda ve onu yalnız üç kişi görüyor. Geri dönmek istersen paketin de hazır.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

İki sunucun olmalı. **Deneme** sunucusunda her şeyi bozabilirsin, orada kimse yoktur. **Canlı** sunucuda oyuncular vardır; oraya yalnız denenmiş ve küçük değişiklikler gider.

Yayının sırası hep aynı:

1. **Geri dönüş**: canlıda o anki içeriğin paketi. `mp pack export onceki`
2. **Koy**: dosya denemeden canlıya kopyalanır, script onaylanır.
3. **Aç**: anahtar önce `deneme`, birkaç gün sonra `herkes`.

Küçük adım budur: bir yayında tek değişiklik. Beş değişiklik koyarsan ve bir şey bozulursa, hangisi olduğunu bilemezsin.

Tuzak: önce koyup sonra yedek almak. O pakette artık yeni dosya vardır, geri dönecek yerin kalmaz.

```kurulum
{"scripts": {"selam": "function main(c)\n{\n    c.getSubject().send(\"§eHoş geldin!\");\n}\n"}, "guvenlik": {"ben": "Kaptan", "opler": ["Kaptan"], "acik": false}, "sunucu": {"canli": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/mappet/states.json": {"ic": {"para_basla": 10}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "oyuncular": {"Ece": {}, "Can": {}, "Naz": {}, "Kaan": {}}}, "deneme": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/mappet/states.json": {"ic": {"acik_carsi": "herkes", "test_puan": 999}, "gun": "bugün"}, "world/mappet/scripts/carsi.js": {"ic": "function acikMi(c, ozellik, p)\n{\n    var d = c.getServer().getStates().getString(\"acik_\" + ozellik);\n\n    if (d === \"herkes\") return true;\n\n    return d === \"deneme\" && p.getStates().has(\"deneyen\");\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!acikMi(c, \"carsi\", p))\n    {\n        p.send(\"§7Çarşı henüz kapalı.\");\n        return;\n    }\n\n    p.giveItem(mappet.createItem(\"minecraft:bread\", 1));\n    p.send(\"§aÇarşıdan bir ekmek aldın.\");\n}\n", "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "oyuncular": {}}}}
```

```gorev
Çarşıyı canlıya yayınla: önce `onceki` paketini al, dosyayı kopyala ve onayla, anahtarı `deneme` yap. Denemeciler Ece, Can ve Naz.

- Onay: `mp security approve carsi`
- Anahtar: `mp state set ~ acik_carsi deneme`
- Her denemeci için: `mp state set Ece deneyen 1`
```

```adimlar
1. `canli` konsoluna `mp pack export onceki` yaz.
2. `deneme` sekmesinde `world/mappet/scripts/carsi.js` dosyasını **Kopyala**. `canli` sekmesinde aynı klasöre **Buraya yapıştır**.
3. `canli` konsoluna `mp security approve carsi`, sonra `mp state set ~ acik_carsi deneme` yaz.
4. Üç denemeci için: `mp state set Ece deneyen 1`, `mp state set Can deneyen 1`, `mp state set Naz deneyen 1`
```

```cozum
yap("sunucu:canli:konsol:mp pack export onceki");
yap("sunucu:deneme:kopyala:world/mappet/scripts/carsi.js>canli!world/mappet/scripts/carsi.js");
yap("sunucu:canli:konsol:mp security approve carsi");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi deneme");
yap("sunucu:canli:konsol:mp state set Ece deneyen 1");
yap("sunucu:canli:konsol:mp state set Can deneyen 1");
yap("sunucu:canli:konsol:mp state set Naz deneyen 1");
```

```ipucu
Konsolun başlığında hangi sunucuda olduğun yazar. Bütün komutlar **canli** içindir.
```

```ipucu
Yukarı ok tuşu son komutu geri getirir; yalnız adı değiştirirsin.
```

```denetim
dene("Geri dönüş paketi hazır", function (d) { var z = d.dosya("canli", "world/mappet-packs/onceki.zip"); d.olsun(z, "canli sunucuda world/mappet-packs/onceki.zip yok. Konsoluna: mp pack export onceki"); d.olsun(!z.zip["scripts/carsi.js"], "onceki paketinin içinde carsi.js de var: paketi yeni dosyayı koyduktan sonra almışsın."); });
dene("Çarşı canlıda ve onaylı", function (d) { d.olsun(d.dosya("canli", "world/mappet/scripts/carsi.js"), "canli sunucunun scripts klasöründe carsi.js yok."); d.olsun(d.butunluk("carsi") === "APPROVED", "carsi onaysız duruyor. canli konsoluna: mp security approve carsi"); });
dene("Yalnız üç kişiye açık", function (d) {
  var s = d.k.sunucu.canli; d.olsun(s.acik && s.bellek, "canli sunucu kapalı: içerideki herkes düştü, komutlar da işlenmez. Yayın sunucu açıkken yapılır, Sunucuyu başlat de.");
  var a = s.bellek.acik_carsi, o = s.oyuncular, var_ = Object.keys(o).filter(function (x) { return o[x].deneyen !== undefined; });
  d.olsun(a !== "herkes", "acik_carsi = herkes: çarşı bir anda bütün sunucuya açıldı."); d.olsun(a === "deneme", "canli sunucuda acik_carsi " + (a === undefined ? "satırı yok" : "= " + a) + ", deneme olmalı.");
  d.olsun(var_.sort().join() === "Can,Ece,Naz", "deneyen satırı olanlar: " + (var_.join(", ") || "kimse") + ". Ece, Can ve Naz olmalı.");
});
```

```baska
yap("sunucu:canli:konsol:mp pack export onceki");
yap("sunucu:deneme:konsol:mp pack export carsi scripts");
yap("sunucu:deneme:kopyala:world/mappet-packs/carsi.zip>canli!world/mappet-packs/carsi.zip");
yap("sunucu:canli:konsol:mp pack import carsi");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi deneme");
yap("sunucu:canli:konsol:mp security approve carsi");
yap("sunucu:canli:konsol:mp state set Ece deneyen 1");
yap("sunucu:canli:konsol:mp state set Can deneyen 1");
yap("sunucu:canli:konsol:mp state set Naz deneyen 1");
```

```yanlis
yap("sunucu:deneme:kopyala:world/mappet/scripts/carsi.js>canli!world/mappet/scripts/carsi.js");
yap("sunucu:canli:konsol:mp security approve carsi");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi herkes");
```

```yanlis
yap("sunucu:deneme:kopyala:world/mappet/scripts/carsi.js>canli!world/mappet/scripts/carsi.js");
yap("sunucu:canli:konsol:mp pack export onceki");
yap("sunucu:canli:konsol:mp security approve carsi");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi deneme");
yap("sunucu:canli:konsol:mp state set Ece deneyen 1");
yap("sunucu:canli:konsol:mp state set Can deneyen 1");
yap("sunucu:canli:konsol:mp state set Naz deneyen 1");
```

```yanlis
yap("sunucu:canli:konsol:mp pack export onceki");
yap("sunucu:deneme:kopyala:world/mappet/scripts/carsi.js>canli!world/mappet/scripts/carsi.js");
yap("sunucu:canli:konsol:mp security approve carsi");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi deneme");
```

```yanlis
yap("sunucu:canli:konsol:mp pack export onceki");
yap("sunucu:deneme:kopyala:world/mappet/scripts/carsi.js>canli!world/mappet/scripts/carsi.js");
yap("sunucu:canli:konsol:mp state set ~ acik_carsi deneme");
yap("sunucu:canli:konsol:mp state set Ece deneyen 1");
yap("sunucu:canli:konsol:mp state set Can deneyen 1");
yap("sunucu:canli:konsol:mp state set Naz deneyen 1");
```

## Tekrar eden hata
bravo: Çarşı kapandı, ev ve arena çalışıyor, kimse sunucudan düşmedi. Şimdi hatayı sakin sakin arayabilirsin.
bolumler: logs, scripts
ac: logs
ortam: {"kontrol": ["sunucu"]}

Üç kişi iki gün denedi, sorun çıkmadı. 20:30'da herkese açtın. **Yayın, açmakla bitmez**: ilk yarım saat iki yere bakarsın.

- **Loglar** bölümü: yeni ya da **tekrar eden** ERROR satırı var mı?
- `/mp profile 30`: listenin üstüne yeni bir satır çıktı mı?

Bir kez görünen eski hata ile, yayından sonra başlayıp dakikada birkaç kez tekrarlayan hata aynı şey değildir. İkincisi senin yayınındır.

Karar basit: tekrar ediyorsa **önce kapat, sonra düşün**.

Tuzak: canlı sunucuda, oyuncular içerideyken scripti düzeltmeye çalışmak. İkinci hatayı aceleyle eklersin.

```kurulum
{"log": [{"saat": "2026_12_22 19:02:11", "duzey": "ERROR", "yazi": "[Mappet Script] 'arena' failed in main() at line 7: TypeError: null has no such function \"getStates\""}, {"saat": "2026_12_22 19:40:00", "duzey": "INFO", "yazi": "ev: Ece evini kaydetti"}, {"saat": "2026_12_22 19:55:31", "duzey": "INFO", "yazi": "ev: Can evini kaydetti"}, {"saat": "2026_12_22 20:41:06", "duzey": "ERROR", "yazi": "[Mappet Script] 'carsi' failed in main() at line 16: SyntaxError: Invalid JSON: <json>:1:0 Expected json literal but found e"}, {"saat": "2026_12_22 20:41:52", "duzey": "INFO", "yazi": "ev: Naz evini kaydetti"}, {"saat": "2026_12_22 20:42:19", "duzey": "ERROR", "yazi": "[Mappet Script] 'carsi' failed in main() at line 16: SyntaxError: Invalid JSON: <json>:1:0 Expected json literal but found e"}, {"saat": "2026_12_22 20:44:03", "duzey": "INFO", "yazi": "ev: Can evini kaydetti"}, {"saat": "2026_12_22 20:52:19", "duzey": "ERROR", "yazi": "[Mappet Script] 'carsi' failed 37 more times since the last line; latest in main() at line 16: SyntaxError: Invalid JSON: <json>:1:0 Expected json literal but found e"}, {"saat": "2026_12_22 20:53:40", "duzey": "INFO", "yazi": "ev: Kaan evini kaydetti"}], "scripts": {"carsi": "function acikMi(c, ozellik, p)\n{\n    var d = c.getServer().getStates().getString(\"acik_\" + ozellik);\n\n    if (d === \"herkes\") return true;\n\n    return d === \"deneme\" && p.getStates().has(\"deneyen\");\n}\n\nfunction sepetOku(p)\n{\n    var yazi = p.getStates().getString(\"sepet\");\n\n    if (!yazi) return {};\n\n    return JSON.parse(yazi);\n}\n\nfunction main(c)\n{\n    var p = c.getSubject();\n\n    if (!acikMi(c, \"carsi\", p))\n    {\n        p.send(\"§7Çarşı henüz kapalı.\");\n        return;\n    }\n\n    var sepet = sepetOku(p);\n\n    sepet.ekmek = (sepet.ekmek || 0) + 1;\n    p.getStates().setString(\"sepet\", JSON.stringify(sepet));\n    p.send(\"§aSepetinde \" + sepet.ekmek + \" ekmek var.\");\n}\n", "ev": "function main(c)\n{\n    var p = c.getSubject(),\n        yer = p.getPosition();\n\n    p.getStates().setNumber(\"ev_x\", yer.x);\n    p.getStates().setNumber(\"ev_z\", yer.z);\n    p.send(\"§aEvin kaydedildi.\");\n    mappet.getLogger().info(\"ev: \" + p.getName() + \" evini kaydetti\");\n}\n", "arena": "function main(c)\n{\n    var son = c.getServer().getStates().getString(\"arena_son\"),\n        p = c.getServer().getPlayer(son);\n\n    // son kazananın puanı\n    var puan = p.getStates().getNumber(\"arena_puan\");\n\n    c.getSubject().send(\"§eRekor \" + puan + \", sahibi \" + son + \".\");\n}\n"}, "guvenlik": {"ben": "Kaptan", "opler": ["Kaptan"], "acik": false}, "sunucu": {"canli": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/mappet/states.json": {"ic": {"acik_carsi": "herkes", "acik_ev": "herkes", "acik_arena": "herkes"}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true, "oyuncular": {"Ece": {}, "Can": {}, "Naz": {}, "Kaan": {}}}}}
```

```gorev
Loglar bölümünde yayından sonra tekrar eden hatayı bul. O özelliğin anahtarını `kapali` yap. Sunucu açık, öteki özellikler çalışır kalsın. Anahtarlar `acik_ev`, `acik_arena` ve `acik_carsi`; konsola `mp state set ~ <anahtar> kapali` yazılır.
```

```adimlar
1. **Loglar** bölümünde yalnız **ERROR** kalsın. Saatlere bak: hangisi 20:30'dan sonra başladı ve tekrar ediyor?
2. Paneli kapat, **Sunucu bilgisayarı**.
3. Konsola `mp state set ~ acik_carsi kapali` yaz.
4. `mp state print ~` ile öteki iki anahtara bak.
```

```cozum
yap("sunucu:canli:konsol:mp state set ~ acik_carsi kapali");
```

```ipucu
Aynı satır tekrarlayınca Mappet hepsini tek tek yazmaz, `failed 37 more times` diye özetler. Büyük sayı, çok oyuncunun aynı duvara çarptığını söyler.
```

```denetim
function s(d) { return d.k.sunucu.canli; }
dene("Bozuk özellik kapandı", function (d) { var b = s(d).bellek || {}; d.olsun(["herkes", "deneme"].indexOf(b.acik_carsi) < 0, "acik_carsi hâlâ " + b.acik_carsi + ". Günlükte 20:41'den beri tekrar eden hata 'carsi' scriptinin."); });
dene("Ötekiler çalışıyor", function (d) { var b = s(d).bellek || {}, k = ["acik_ev", "acik_arena"].filter(function (a) { return b[a] !== "herkes"; }); d.olsun(s(d).acik, "Sunucu kapalı: içerideki herkes düştü."); d.olsun(!k.length, k.join(" ve ") + " de kapanmış. Onların günlükte tekrar eden hatası yok."); });
dene("Kimse düşmedi, dosyalar yerinde", function (d) { d.olsun(!d.konsolda("canli", /Stopping server/), "Sunucuyu durdurdun: bir özellik için herkes oyundan düştü. Anahtar tam bunun için var."); d.olsun(d.dosya("canli", "world/mappet/scripts/carsi.js"), "carsi.js silinmiş. Onu çağıran her yer artık hiçbir şey yapmaz, düzeltmek için de dosya lazım."); });
```

```baska
yap("sunucu:canli:konsol:mp state clear ~ acik_carsi");
```

```yanlis
yap("sunucu:canli:konsol:mp state set ~ acik_arena kapali");
```

```yanlis
yap("sunucu:canli:konsol:stop");
```

```yanlis
yap("sunucu:canli:sil:world/mappet/scripts/carsi.js");
```

```yanlis
yap("sunucu:canli:konsol:mp state clear ~");
```

## Eski oyuncuyla dene
bravo: Kaan sepetini kaybetmedi ve bir daha hata almayacak: kaydı ilk alışverişte yeni biçime geçti.
ortam: {"taze": "kod", "defter": {"sepet": "ekmek:3,elma:2"}, "defterGoster": true}

Neden üç kişi hatayı görmedi? Üçü de yeni oyuncuydu. Kaan geçen yıldan beri burada; onun defterinde sepet **eski biçimde** duruyor:

```text
eski kayıt:   ekmek:3,elma:2
yeni kayıt:   {"ekmek":3,"elma":2}
```

Yeni script yazıyı `JSON.parse` ile okuyor. Eski yazı JSON değil, script orada duruyor.

Bu yüzden deneme sunucusuna boş bir dünya değil, **canlının yedeği** konur. Yayından önce şu üç oyuncuyla denersin: hiç kaydı olmayan, yeni kaydı olan, **eski kaydı olan**.

Tuzak: hatayı `try` ve `catch` ile yutup boş sepet vermek. Kırmızı satır kaybolur, Kaan'ın eşyaları da.

```gorev
`sepetOku` eski biçimi de okusun: `ekmek:3,elma:2` yazısından `{ ekmek: 3, elma: 2 }` nesnesini kur. Yeni kayıt ve boş kayıt eskisi gibi çalışsın. Yeni biçim `{` ile başlar: `yazi.charAt(0)` ile ayırt et. Eskisini `split(",")` ve `split(":")` böler.
```

```baslangic
function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet");

    if (!yazi) return {};

    return JSON.parse(yazi);
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

```cozum
function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet"),
        sepet = {};

    if (!yazi) return sepet;
    if (yazi.charAt(0) === "{") return JSON.parse(yazi);

    var parca = yazi.split(",");

    for (var i = 0; i < parca.length; i++)
    {
        var ikili = parca[i].split(":");
        sepet[ikili[0]] = Number(ikili[1]);
    }

    return sepet;
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

```ipucu
Yeni kayıt her zaman `{` ile başlar. Önce ona bak: `if (yazi.charAt(0) === "{") return JSON.parse(yazi);`
```

```ipucu
`"ekmek:3,elma:2".split(",")` sana `["ekmek:3", "elma:2"]` verir. Her parçayı bir de `split(":")` ile ikiye böl.
```

```ipucu
Yazıdan gelen sayı hâlâ yazıdır: `Number(ikili[1])` yazmazsan `"3" + 1` sonucu `31` olur.
```

```denetim
function sepet(d) { var y = d.oyuncu.getStates().getString("sepet"); try { return JSON.parse(y); } catch (e) { d.olsun(false, "Defterdeki sepet yeni biçimde değil: " + y); } }
dene("Eski oyuncu eşyalarını koruyor", function (d) { d.calistir(); var s = sepet(d); d.olsun(s.ekmek === 4, "Kaan'ın 3 ekmeği vardı, bir tane aldı; sepetinde " + JSON.stringify(s.ekmek) + " yazıyor, 4 olmalı."); d.olsun(s.elma === 2, "Kaan'ın 2 elması vardı, " + (s.elma === undefined ? "sepette artık elma yok." : "şimdi " + JSON.stringify(s.elma) + " yazıyor.")); }, { defter: { sepet: "ekmek:3,elma:2" } });
dene("Eski oyuncu ikinci kez alıyor", function (d) { d.calistir(); d.calistir(); var s = sepet(d); d.olsun(s.ekmek === 3, "Kaydı ekmek:1 olan oyuncu iki kez aldı, sepetinde " + JSON.stringify(s.ekmek) + " var, 3 olmalı."); }, { defter: { sepet: "ekmek:1" } });
dene("Yeni kayıt çalışıyor", function (d) { d.calistir(); var s = sepet(d); d.olsun(s.ekmek === 6 && s.odun === 1, "Kaydı {\"ekmek\":5,\"odun\":1} olan oyuncunun sepeti " + JSON.stringify(s) + " oldu."); }, { defter: { sepet: '{"ekmek":5,"odun":1}' } });
dene("Kaydı olmayan oyuncu", function (d) { d.calistir(); d.olsun(sepet(d).ekmek === 1, "Hiç kaydı olmayan oyuncunun sepetinde 1 ekmek olmalı, " + JSON.stringify(sepet(d).ekmek) + " var."); }, { defter: {} });
```

```baska
function eskidenCevir(yazi)
{
    var sepet = {};

    yazi.split(",").forEach(function (parca)
    {
        var yer = parca.indexOf(":");
        sepet[parca.substring(0, yer)] = parseInt(parca.substring(yer + 1), 10);
    });

    return sepet;
}

function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet");

    if (!yazi) return {};

    try
    {
        return JSON.parse(yazi);
    }
    catch (e)
    {
        return eskidenCevir(yazi);
    }
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

```yanlis
function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet");

    if (!yazi) return {};

    try
    {
        return JSON.parse(yazi);
    }
    catch (e)
    {
        return {};
    }
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

```yanlis
function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet"),
        sepet = {};

    if (!yazi) return sepet;
    if (yazi.charAt(0) === "{") return JSON.parse(yazi);

    var parca = yazi.split(",");

    for (var i = 0; i < parca.length; i++)
    {
        var ikili = parca[i].split(":");
        sepet[ikili[0]] = ikili[1];
    }

    return sepet;
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

```yanlis
function sepetOku(p)
{
    var yazi = p.getStates().getString("sepet"),
        sepet = {};

    if (!yazi) return sepet;
    if (yazi.charAt(0) === "{") return JSON.parse(yazi);

    var ikili = yazi.split(":");
    sepet[ikili[0]] = Number(ikili[1].charAt(0));

    return sepet;
}

function main(c)
{
    var p = c.getSubject(),
        sepet = sepetOku(p);

    sepet.ekmek = (sepet.ekmek || 0) + 1;
    p.getStates().setString("sepet", JSON.stringify(sepet));
    p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");
}
```

## Duyuru mu, betik günlüğü mü?
bravo: Biri oyuncuyu rahatlatır, öteki seni.

Düzeltme hazır, anahtar yeniden `herkes` oldu. Şimdi iki kısa yazı yazılır ve ikisinin okuru başkadır:

- **Duyuru** oyuncuya yazılır. Ne değişti, ben ne yapacağım? İki üç cümle.
- **Betik günlüğü** sana ve sonraki yardımcına yazılır. Tarih, hangi script, neden, nasıl geri dönülür? Düz bir metin dosyası yeter.

Tuzak: oyuncuya "JSON hatası düzeltildi" demek. O cümle ona hiçbir şey söylemez, yalnız endişelendirir.

```gorev
Her cümleyi doğru yere koy.
```

```tasi
- Meydanda çarşı açıldı, ilk ekmek bizden. => Duyuru :: Ne var, nerede: oyuncunun istediği bu.
- Geri dönüş: acik_carsi kapali, paket onceki.zip => Betik günlüğü :: Gece uykudan kalkıp bakacağın satır.
- Eski sepetin duruyor, bir şey yapman gerekmiyor. => Duyuru :: Oyuncunun aklındaki ilk soruya cevap.
- /mp profile 30: carsi 1,8 ms, yayından önce yoktu. => Betik günlüğü :: Sayıyı yazmazsan bir ay sonra yavaşlamanın nereden geldiğini bilemezsin.
- Akşam 20.00'de sunucu beş dakika kapanacak. => Duyuru :: Kapanmadan önce söylenir, sonra değil.
- 22.12: carsi.js, sepet artık JSON; eski yazı okununca çevriliyor. => Betik günlüğü :: Tarih, dosya, neden. Altı ay sonra bu satırı arayacaksın.
```

## Zor hali: on maddelik yayın listesi
bravo: On maddelik listen hazır. Bir kâğıda yaz, her yayında üstünden geç.

Uzun liste okunmaz, kısa liste eksik kalır. Aşağıda on dört madde var. Yayından önce ve sonra gerçekten bakacağın **on** tanesi kalsın.

Kendine şunu sor: bu maddeyi atlarsam oyuncu zarar görür mü, ya da geri dönemez miyim? İkisi de hayırsa madde çıkar. Sana zarar veren maddeler de çıkar.

```gorev
On maddeyi listede bırak, dördünü çıkar.
```

```tasi
- Bu yayında tek değişiklik var => Listede kalsın :: Küçük adım. Bozulursa neyin bozduğu bellidir.
- Yayından sonra Loglar bölümüne bakıldı => Listede kalsın :: İlk yarım saat ve ertesi gün.
- Fırsat bu fırsat, iki özellik daha ekle => Listeden çıksın :: Tek değişiklik kuralını bozar.
- Canlının paketi alındı, içine bakıldı => Listede kalsın :: Yeni dosya konmadan önce.
- Geri dönüş komutu yazılı => Listede kalsın :: Hangi anahtar, hangi paket.
- mp security approve all yaz, kesin olsun => Listeden çıksın :: Neyi onayladığını bilmeden her şeyi onaylarsın. Yalnız değişen scripti onayla.
- /mp profile yayından önceki sayıyla karşılaştırıldı => Listede kalsın :: Yavaşlık hata yazmaz, yalnız burada görünür.
- Deneme sunucusunda yetkisiz hesapla denendi => Listede kalsın :: Op hesabın engelleri gizler.
- Özellik kapalı doğuyor => Listede kalsın :: Satır yoksa kapalı.
- Denemecilere geçici op ver => Listeden çıksın :: Yetkili denemeci, oyuncunun gördüğünü göremez. Op geri alınması da unutulur.
- Önce üç denemeciye açıldı => Listede kalsın :: Sonra herkese.
- Duyuru ve betik günlüğü yazıldı => Listede kalsın :: Son madde. Yazmadan yayın bitmiş sayılmaz.
- Cuma akşamı, en kalabalık saatte yayınla => Listeden çıksın :: Bozulunca bakacak kimse yok, etkilenen oyuncu en çok. Sakin bir gün ve başında duracağın bir saat seç.
- Eski kaydı olan oyuncuyla denendi => Listede kalsın :: Kaan'ın sepeti.
```

## Kendi oyununda yap

Kendi yazdığın bir özelliği seç: market, ev, ödül, ne olursa. Onu bu dersteki yoldan bir kez geçir.

```liste
- `acikMi` fonksiyonunu scriptine ekle, ilk satırda sor :: Özelliğin adı kısa ve ASCII olsun: carsi, ev, arena.
- Hiçbir satır yazmadan dene: özellik kapalı mı? :: Kapalı değilse koşulu ters kurmuşsundur.
- `/mp state set ~ acik_carsi deneme` yaz, kendine `deneyen` satırı ver, sonra sil :: İki durumda da mesajı oku.
- Canlının mappet klasörünü deneme dünyana kopyala, eski bir kayıtla dene :: Eski kaydı elle de yazabilirsin: /mp state set, eski biçimdeki yazıyla.
- Herkese aç, on dakika sonra **Loglar** bölümüne ve `/mp profile 30` çıktısına bak :: Sayıyı bir yere yaz.
- Bir kez bilerek kapat: `/mp state set ~ acik_carsi kapali` :: Geri dönüşü sakinken denemiş olursun.
- Betik günlüğüne ilk satırını yaz :: Tarih, dosya, neden, geri dönüş.
```

## Son
Bu bölümle birlikte sunucuya çıkış bitti. Yedek aldın, paket yaptın, sunucu kurdun, yayınladın. Aklında kalsın:

- Kodu koymak ile özelliği açmak ayrı işlerdir. Satır yoksa özellik kapalıdır.
- Yayın sırası: geri dönüş paketi, dosya, onay, üç kişi, herkes.
- Tekrar eden hatada önce kapat, sonra düşün.
- Eski kaydı olan bir oyuncuyla denemeden herkese açma.

Artık parçaların hepsi elinde. Sıradaki ders **Tasarla ve böl**: bitirme projesi başlıyor. Bir boss arenasını kâğıt üstünde tasarlayıp parçalara böleceksin.
