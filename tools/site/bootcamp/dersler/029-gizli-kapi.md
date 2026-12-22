# Gizli kapı: değiştir ve geri koy
slug: gizli-kapi
seviye: orta
bolum: Dünya ve bloklar
sure: 5
simge: stonebrick
ozet: Duvarı üç saniyeliğine aç, sonra ne vardıysa aynısını geri koy.
hedef: Dünyada yaptığın bir değişikliği iz bırakmadan geri alacaksın.

Duvardaki iki taş kaybolsun, oyuncu geçsin, üç saniye sonra duvar kapansın. Kolay görünür: iki blok sil, sonra iki taş koy.

Peki duvar taş değil de kitaplık olsaydı? Ya da biri dün o duvarı boyadıysa? "Taş koy" diyen script duvarı **bozar**. Kural şu: değiştirmeden önce **eskisini sakla**, geri koyarken saklananı kullan.

## Eskisini sakla
ortam: {"bloklar": [["stonebrick",-2,64,-2],["stonebrick",-1,64,-2],["bookshelf",0,64,-2],["stonebrick",1,64,-2],["stonebrick",2,64,-2],["stonebrick",-2,65,-2],["stonebrick",-1,65,-2],["planks",0,65,-2],["stonebrick",1,65,-2],["stonebrick",2,65,-2],["stonebrick",-2,66,-2],["stonebrick",-1,66,-2],["stonebrick",0,66,-2],["stonebrick",1,66,-2],["stonebrick",2,66,-2]], "tetik": "sagtik", "elde": "lever"}
bravo: Elinde duvarın fotoğrafı var. Artık ne olduysa geri dönebilirsin.

Kapının yeri tabloda: iki blok, biri ayak biri baş hizasında. Her biri için **iki bilgi** saklanır: neresi ve orada ne vardı.

```javascript
eski.push({ x: k[0], y: k[1], z: k[2], blok: w.getBlock(k[0], k[1], k[2]) });
```

Sıra önemli: önce oku, sonra sil. Ters yaparsan sakladığın şey hava olur.

```gorev
`kapiyiAc(w)` iki bloğu silsin ve eskilerini **dizi olarak versin**.
```

```baslangic
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i];

        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    for (var i = 0; i < eski.length; i++)
    {
        c.getSubject().send("Saklandı: " + eski[i].blok.getBlockId());
    }
}
```

```cozum
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i];

        eski.push({ x: k[0], y: k[1], z: k[2], blok: w.getBlock(k[0], k[1], k[2]) });
        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    for (var i = 0; i < eski.length; i++)
    {
        c.getSubject().send("Saklandı: " + eski[i].blok.getBlockId());
    }
}
```

```ipucu
`eski.push({ ... })` satırı `removeBlock` satırının **üstüne** gelir.
```

```denetim
dene("Kapı açılıyor", function (d) { d.calistir(); d.olsun(d.blok(0, 64, -2) === "air" && d.blok(0, 65, -2) === "air", "Kapının iki bloğu da boşalmalıydı."); },
  { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
dene("Eski bloklar saklanıyor", function (d) {
  var l = d.fonk("kapiyiAc", d.ortam.dunya);
  d.olsun(l && l.length === 2, "Dönen dizide " + (l ? l.length : 0) + " kayıt var, 2 olmalı.");
  d.olsun(!l[0].blok || l[0].blok.getBlockId, "Kayda bloğun adı yazılmış. Addan blok geri konmaz; w.getBlock(...) ne verdiyse onu sakla.");
  d.olsun(l[0].blok && l[0].blok.getBlockId() === "minecraft:bookshelf", "İlk kayıttaki blok " + (l[0].blok ? l[0].blok.getBlockId() : "yok") + ". Silmeden önce oku.");
  d.olsun(l[1].y === 65 && l[1].blok.getBlockId() === "minecraft:planks", "İkinci kayıt yanlış: y 65'teki tahtayı göstermeli.");
}, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
dene("Kayıtta blokların yeri doğru", function (d) {
  var l = d.fonk("kapiyiAc", d.ortam.dunya) || [];
  l.forEach(function (k, i) { d.olsun(k.x === 0 && k.y === 64 + i && k.z === -2, (i + 1) + ". kayıttaki yer (" + [k.x, k.y, k.z].join(", ") + "), (0, " + (64 + i) + ", -2) olmalı. x: k[0], y: k[1], z: k[2]"); });
}, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
```

## Üç saniye sonra kapat
ortam: {"bloklar": [["stonebrick",-2,64,-2],["stonebrick",-1,64,-2],["bookshelf",0,64,-2],["stonebrick",1,64,-2],["stonebrick",2,64,-2],["stonebrick",-2,65,-2],["stonebrick",-1,65,-2],["planks",0,65,-2],["stonebrick",1,65,-2],["stonebrick",2,65,-2],["stonebrick",-2,66,-2],["stonebrick",-1,66,-2],["stonebrick",0,66,-2],["stonebrick",1,66,-2],["stonebrick",2,66,-2]], "tetik": "sagtik", "elde": "lever"}
bravo: Kitaplık kitaplık, tahta tahta olarak geri geldi.

Dışarıdaki kutular zamanlanmış fonksiyonun içinden de görünür. `eski` dizisi üç saniye boyunca bekler.

```gorev
60 tick sonra `eski` dizisindeki her bloğu **kendi yerine** geri koy.
```

```baslangic
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i];

        eski.push({ x: k[0], y: k[1], z: k[2], blok: w.getBlock(k[0], k[1], k[2]) });
        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    c.scheduleScript(60, function (c2)
    {
        var w = c2.getWorld();

    });
}
```

```cozum
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i];

        eski.push({ x: k[0], y: k[1], z: k[2], blok: w.getBlock(k[0], k[1], k[2]) });
        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    c.scheduleScript(60, function (c2)
    {
        var w = c2.getWorld();

        for (var i = 0; i < eski.length; i++)
        {
            var e = eski[i];

            w.setBlock(e.blok, e.x, e.y, e.z);
        }
    });
}
```

```ipucu
İçeriye bir döngü yaz: `for (var i = 0; i < eski.length; i++)`
```

```ipucu
Kaydın dört bilgisi de hazır: `w.setBlock(e.blok, e.x, e.y, e.z);`
```

```denetim
dene("Üç saniye açık kalıyor", function (d) { d.calistir(); d.bekle(50); d.olsun(d.blok(0, 64, -2) === "air", "Kapı 50 tick dolmadan kapandı."); }, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
dene("Aynı bloklar geri geliyor", function (d) {
  d.calistir(); d.bekle(65);
  d.olsun(d.blok(0, 64, -2) === "bookshelf" && d.blok(0, 65, -2) === "planks", "65 tick sonra altta " + d.blok(0, 64, -2) + ", üstte " + d.blok(0, 65, -2) + " var. Kitaplık ve tahta olmalıydı.");
}, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
```

## İki kez basılırsa
ortam: {"bloklar": [["stonebrick",-2,64,-2],["stonebrick",-1,64,-2],["bookshelf",0,64,-2],["stonebrick",1,64,-2],["stonebrick",2,64,-2],["stonebrick",-2,65,-2],["stonebrick",-1,65,-2],["planks",0,65,-2],["stonebrick",1,65,-2],["stonebrick",2,65,-2],["stonebrick",-2,66,-2],["stonebrick",-1,66,-2],["stonebrick",0,66,-2],["stonebrick",1,66,-2],["stonebrick",2,66,-2]], "tetik": "sagtik", "elde": "lever"}
bravo: Boş gözü saklamayan script, duvarı kaybetmez.

Kapı açıkken bir daha bas. İkinci çalıştırma "eski blok" diye **havayı** saklar ve en son o geri koyar: kapı bir daha hiç kapanmaz. Dene, gerçekten oluyor: şaltere hızlıca iki kez tıkla ve bekle.

En kolay koruma: zaten boş olan yeri saklama.

```gorev
`kapiyiAc` hava olan yeri atlasın. `blok.isAir()` "burası boş mu" sorusudur.
```

```baslangic
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i],
            blok = w.getBlock(k[0], k[1], k[2]);

        eski.push({ x: k[0], y: k[1], z: k[2], blok: blok });
        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    c.scheduleScript(60, function (c2)
    {
        for (var i = 0; i < eski.length; i++)
        {
            c2.getWorld().setBlock(eski[i].blok, eski[i].x, eski[i].y, eski[i].z);
        }
    });
}
```

```cozum
var KAPI = [[0, 64, -2], [0, 65, -2]];

function kapiyiAc(w)
{
    var eski = [];

    for (var i = 0; i < KAPI.length; i++)
    {
        var k = KAPI[i],
            blok = w.getBlock(k[0], k[1], k[2]);

        if (blok.isAir()) continue;

        eski.push({ x: k[0], y: k[1], z: k[2], blok: blok });
        w.removeBlock(k[0], k[1], k[2]);
    }

    return eski;
}

function main(c)
{
    var eski = kapiyiAc(c.getWorld());

    c.scheduleScript(60, function (c2)
    {
        for (var i = 0; i < eski.length; i++)
        {
            c2.getWorld().setBlock(eski[i].blok, eski[i].x, eski[i].y, eski[i].z);
        }
    });
}
```

```ipucu
Döngüde "bunu geç" demek `continue`: `if (blok.isAir()) continue;`
```

```denetim
dene("İki kez basınca da kapanıyor", function (d) {
  d.calistir(); d.bekle(20); d.calistir(); d.bekle(90);
  d.olsun(d.blok(0, 64, -2) === "bookshelf" && d.blok(0, 65, -2) === "planks", "20 tick arayla iki kez basıldı, sonunda altta " + d.blok(0, 64, -2) + ", üstte " + d.blok(0, 65, -2) + " kaldı.");
}, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
dene("Tek basışta da çalışıyor", function (d) {
  d.calistir(); d.olsun(d.blok(0, 64, -2) === "air", "Kapı açılmadı."); d.bekle(65); d.olsun(d.blok(0, 64, -2) === "bookshelf", "Kapı kapanmadı.");
}, { bloklar: [["bookshelf",0,64,-2],["planks",0,65,-2]] });
```

## Son

- Değiştirmeden önce oku ve sakla.
- Geri koyarken "taş" değil, sakladığın blok.
- Her zamanlanmış işte sor: bu arada bir daha basılırsa ne olur?

Bilmen gereken bir sınır: kapı açıkken **sunucu kapanırsa** bekleyen iş kaybolur ve duvar açık kalır. Önemli yerlerde sunucu açılınca duvarı yeniden kuran bir script daha yazılır. Sandık gibi içi dolu blokları da böyle silme; `getBlock` içindekileri saklamaz.
