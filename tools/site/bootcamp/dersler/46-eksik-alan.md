# Eksik alan ve varsayılan
slug: eksik-alan
seviye: zor
bolum: Kalıcı veri
sure: 5
simge: map
ozet: Bugün eklediğin alan, geçen ay kaydolmuş oyuncunun defterinde yok.
hedef: Yeni alan eklediğinde eski oyuncuların scriptini bozmayan bir okuma fonksiyonu yazacaksın.

Sistemin çalışıyor, 200 oyuncu kayıtlı. Bugün profile `rozetler` listesi ekledin. Kendi hesabını sıfırlayıp denedin, harika. Yayınladın ve 200 kişi birden hata aldı.

Çünkü onların kaydında `rozetler` diye bir şey **yok**. `profil.rozetler.length` boşluğun uzunluğunu soruyor.

Kural: kayıttan okunan hiçbir nesne, bugünkü biçimde diye kabul edilmez.

## Eksikleri tamamla
ortam: {"defterGoster": true, "defter": {"profil": "{\"seviye\":7}"}}
bravo: Eski kayıt bozulmadı, yeni alanı da kazandı.

Çözüm bir varsayılan nesne ve bir döngü: varsayılandaki her alan için "kayıtta var mı?" diye sor, yoksa koy. Oyuncunun kendi değerlerine dokunma.

Bir alanın hiç olmadığını `=== undefined` ile sorarsın.

```gorev
`tamamla(kayit)` fonksiyonu `VARSAYILAN` içindeki alanlardan kayıtta olmayanları eklesin ve kaydı döndürsün.
```

```baslangic
var VARSAYILAN = { seviye: 1, bildirim: true, rozetSayisi: 0 };

function tamamla(kayit)
{
    return kayit;
}

function profilOku(p)
{
    var yazi = p.getStates().getString("profil");

    return tamamla(yazi ? JSON.parse(yazi) : {});
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    p.send("Seviye " + profil.seviye + ", rozet " + profil.rozetSayisi);
}
```

```cozum
var VARSAYILAN = { seviye: 1, bildirim: true, rozetSayisi: 0 };

function tamamla(kayit)
{
    for (var ad in VARSAYILAN)
    {
        if (kayit[ad] === undefined) kayit[ad] = VARSAYILAN[ad];
    }

    return kayit;
}

function profilOku(p)
{
    var yazi = p.getStates().getString("profil");

    return tamamla(yazi ? JSON.parse(yazi) : {});
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    p.send("Seviye " + profil.seviye + ", rozet " + profil.rozetSayisi);
}
```

```yanlis
var VARSAYILAN = { seviye: 1, bildirim: true, rozetSayisi: 0 };

function tamamla(kayit)
{
    for (var ad in VARSAYILAN) kayit[ad] = kayit[ad] || VARSAYILAN[ad];

    return kayit;
}

function profilOku(p)
{
    var yazi = p.getStates().getString("profil");

    return tamamla(yazi ? JSON.parse(yazi) : {});
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    p.send("Seviye " + profil.seviye + ", rozet " + profil.rozetSayisi);
}
```

```ipucu
`for (var ad in VARSAYILAN)` nesnenin alan adlarını tek tek verir. `kayit[ad]` o alanın değeridir.
```

```ipucu
`if (kayit[ad] === undefined) kayit[ad] = VARSAYILAN[ad];`
```

```denetim
dene("Eski oyuncu", function (d) { d.calistir(); d.olsun(d.gordu("seviye 7, rozet 0"), "Kaydında yalnız seviye 7 olan oyuncuya \"" + d.sonMesaj() + "\" yazdı."); }, { defter: { profil: "{\"seviye\":7}" } });
dene("Yeni oyuncu", function (d) { d.calistir(); d.olsun(d.gordu("seviye 1, rozet 0"), "Hiç kaydı olmayan oyuncuya \"" + d.sonMesaj() + "\" yazdı."); }, { defter: {} });
dene("Bildirimi kapatanın tercihi duruyor", function (d) { var k = d.fonk("tamamla", { bildirim: false }); d.olsun(k.bildirim === false, "Oyuncu bildirimi false yapmıştı, tamamla onu " + k.bildirim + " yaptı. false ile \"yok\" aynı şey değildir."); });
```

## || tuzağı
`kayit.can = kayit.can || 20;` satırı "can yoksa 20 olsun" demek için yazılmış. Hangi oyuncuda yanlış çalışır?

```secenek
- [ ] Kaydında `can` alanı hiç olmayan oyuncuda. :: O oyuncuda doğru çalışır: undefined yerine 20 gelir.
- [x] Canı 0 olarak kaydedilmiş oyuncuda. :: Doğru. `||` soldaki değer "boş gibi" ise sağa geçer ve 0, `""`, `false` de boş gibi sayılır. 0 geçerli bir değerse `=== undefined` ile sor.
- [ ] Canı 20'den fazla olan oyuncuda. :: 35 dolu bir değerdir, olduğu gibi kalır.
```

## Ortak kutu
ortam: {"defterGoster": true, "oyuncular": ["Ece"]}
bravo: Herkesin kendi listesi var. Bu hatayı bulmak normalde günler sürer.

Varsayılana bir **liste** ekleyince sinsi bir hata doğar. Diziler ve nesneler kopyalanmaz; kutu yalnız onun **yerini** gösterir. `kayit.rozetler = VARSAYILAN.rozetler` dersen herkes aynı listeye yazar.

Çalıştır ve gör: rozeti sen alıyorsun, Ece'nin de rozeti oluyor.

Çözüm: varsayılanı bir nesne olarak değil, her çağrıda **yenisini yapan bir fonksiyon** olarak yaz.

```gorev
`VARSAYILAN` nesnesini `yeniProfil()` fonksiyonuna çevir; `tamamla` her seferinde onu çağırsın. Rozet yalnız sana gelsin.
```

```baslangic
var VARSAYILAN = { seviye: 1, rozetler: [] };

function tamamla(kayit)
{
    for (var ad in VARSAYILAN)
    {
        if (kayit[ad] === undefined) kayit[ad] = VARSAYILAN[ad];
    }

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        benim = tamamla({}),
        ecenin = tamamla({});

    benim.rozetler.push("kasif");

    p.send("Benim: " + benim.rozetler.length + ", Ece: " + ecenin.rozetler.length);
}
```

```cozum
function yeniProfil()
{
    return { seviye: 1, rozetler: [] };
}

function tamamla(kayit)
{
    var bos = yeniProfil();

    for (var ad in bos)
    {
        if (kayit[ad] === undefined) kayit[ad] = bos[ad];
    }

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        benim = tamamla({}),
        ecenin = tamamla({});

    benim.rozetler.push("kasif");

    p.send("Benim: " + benim.rozetler.length + ", Ece: " + ecenin.rozetler.length);
}
```

```ipucu
`function yeniProfil() { return { seviye: 1, rozetler: [] }; }`
```

```ipucu
`tamamla` içinde önce bir kez al: `var bos = yeniProfil();` sonra döngüyü `bos` üzerinde kur.
```

```denetim
dene("Rozet yalnız bende", function (d) { d.calistir(); d.olsun(d.gordu("benim: 1, ece: 0"), "\"" + d.sonMesaj() + "\" yazdı. Benim 1, Ece'nin 0 olmalı."); });
dene("Yüz kez çağrılsa da temiz", function (d) { for (var i = 0; i < 5; i++) d.fonk("tamamla", {}).rozetler.push("x"); d.olsun(d.fonk("tamamla", {}).rozetler.length === 0, "Yeni oyuncu " + d.fonk("tamamla", {}).rozetler.length + " rozetle başlıyor."); });
dene("Var olan rozetler duruyor", function (d) { var k = d.fonk("tamamla", { rozetler: ["a", "b"] }); d.olsun(k.rozetler.length === 2 && k.seviye === 1, "Rozeti olan oyuncunun listesi değişti."); });
```

## Son

- Kayıt her zaman eksik gelebilir: okur okumaz tamamla.
- "Yok" sorusu `=== undefined` ile sorulur. `||` sıfırı ve false değerini ezer.
- Varsayılan liste ve nesneler her seferinde yeni yapılır: fonksiyondan döndür.

Bir alanı kaldırmak da aynı derecede dikkat ister: önce scriptlerden onu okuyan satırları sil, kayıttaki eski alan orada dursun. Kimseye zararı yoktur.
