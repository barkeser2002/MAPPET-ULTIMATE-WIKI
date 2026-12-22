# Sınır durumları
slug: sinir-durumlari
seviye: zor
bolum: Hata ayıklama yöntemi
sure: 5
simge: chainmail_helmet
ozet: Hatalar ortada değil kenarda yaşar: boş liste, sıfır, son eleman, giden oyuncu.
hedef: Kodunu yayınlamadan önce kendine soracağın beş soruyu öğrenecek ve üç klasik tuzağı kapatacaksın.

Kendi scriptini denerken hep **olağan** durumu denersin: elinde kılıç var, paran yetiyor, listede üç oyuncu var. Çalışır. Yayınlarsın. Bozulur.

Çünkü oyuncular kenarları bulur. Her fonksiyon için beş soru:

- **Hiç yoksa?** Boş liste, boş el, boş yazı.
- **Bir tane varsa?** İlk ve son aynı eleman.
- **Tam sınırdaysa?** 20 altın gerekiyor, 20 altını var.
- **Çok fazlaysa?** 9999, 200 oyuncu.
- **Ortadan kaybolduysa?** Oyuncu çıktı, zombi öldü.

## Hiç yoksa
bravo: Boş liste artık bir cevap alıyor.

Bu fonksiyon oyuncuların ortalama puanını buluyor. Kimse oynamadıysa `0 / 0` yapar. JavaScript'te bu hata vermez, `NaN` verir ve tabelada `NaN` yazar.

```gorev
Liste boşken `ortalama` 0 dönsün. Tek elemanda ve çok elemanda doğru çalışmaya devam etsin.
```

```baslangic
function ortalama(liste)
{
    var toplam = 0;

    for (var i = 0; i < liste.length; i++) toplam += liste[i];

    return toplam / liste.length;
}

function main(c)
{
    c.getSubject().send("Ortalama: " + ortalama([]));
}
```

```cozum
function ortalama(liste)
{
    if (liste.length === 0) return 0;

    var toplam = 0;

    for (var i = 0; i < liste.length; i++) toplam += liste[i];

    return toplam / liste.length;
}

function main(c)
{
    c.getSubject().send("Ortalama: " + ortalama([]));
}
```

```ipucu
En üste tek satır: `if (liste.length === 0) return 0;`
```

```denetim
dene("Boş, tek ve çok", function (d) { var f = d.ortam.script.degisken("ortalama"); d.olsun(f([]) === 0, "ortalama([]) " + f([]) + " döndürdü, 0 olmalı."); d.olsun(f([7]) === 7, "ortalama([7]) " + f([7]) + " döndürdü."); d.olsun(f([2, 4, 9]) === 5, "ortalama([2, 4, 9]) " + f([2, 4, 9]) + " döndürdü."); });
```

## Son eleman
bravo: Bir eksik, bir fazla. Yazılımın en eski hatası.

Üç elemanlı listenin sıra numaraları 0, 1, 2'dir. 3 numara **yoktur**. Bu kod rastgele ödül seçiyor ve dört seferde bir bozuluyor. "Bazen" bozulan kodların çoğu böyledir.

`Math.random()` 0 ile 1 arasında sayı verir, 1'in kendisi hiç gelmez. `Math.floor` aşağı yuvarlar. Öyleyse kaçla çarpmalı?

```gorev
`sec(liste)` her zaman listeden bir eleman döndürsün, her elemana sıra gelebilsin. Boş listede `null` dönsün.
```

```baslangic
var ODULLER = ["apple", "bread", "arrow"];

function sec(liste)
{
    return liste[Math.floor(Math.random() * (liste.length + 1))];
}

function main(c)
{
    c.getSubject().send("Ödül: " + sec(ODULLER));
}
```

```cozum
var ODULLER = ["apple", "bread", "arrow"];

function sec(liste)
{
    if (liste.length === 0) return null;

    return liste[Math.floor(Math.random() * liste.length)];
}

function main(c)
{
    c.getSubject().send("Ödül: " + sec(ODULLER));
}
```

```yanlis
var ODULLER = ["apple", "bread", "arrow"];

function sec(liste)
{
    if (liste.length === 0) return null;

    return liste[Math.floor(Math.random() * (liste.length - 1))];
}

function main(c)
{
    c.getSubject().send("Ödül: " + sec(ODULLER));
}
```

```ipucu
`+ 1` fazladır. Üç elemanda çarpım 0 ile 2,99 arasında kalmalı.
```

```denetim
dene("Hiç boş gelmiyor, hepsi çıkıyor", function (d) { var f = d.ortam.script.degisken("sec"), g = {}; for (var i = 0; i < 300; i++) g[f(["a", "b", "c"])] = 1; d.olsun(!g["undefined"], "300 seçimin bazısında undefined geldi: listenin dışına çıkıyorsun."); d.olsun(g.a && g.b && g.c, "300 seçimde hep şunlar çıktı: " + Object.keys(g).join(", ") + ". Son elemana hiç sıra gelmiyor."); });
dene("Boş listede null", function (d) { var f = d.ortam.script.degisken("sec"); d.olsun(f([]) === null, "sec([]) " + f([]) + " döndürdü, null olmalı."); });
dene("Listenin boyunu soruyor", function (d) { var f = d.ortam.script.degisken("sec"), g = {}; for (var i = 0; i < 600; i++) g[f(["a", "b", "c", "d", "e"])] = 1; d.olsun(!g["undefined"], "Beş elemanlı listede undefined geldi."); d.olsun(g.d && g.e, "Beş elemanlı listede hep şunlar çıktı: " + Object.keys(g).sort().join(", ") + ". 3 yerine liste.length yaz."); d.olsun(f(["tek"]) === "tek", "Tek elemanlı listede " + f(["tek"]) + " geldi. 3 yerine liste.length yaz."); });
```

## Ortadan kaybolduysa
ortam: {"varliklar": [["zombie", 2.5, 2.5]]}
bravo: Beklerken dünya değişti ve kodun bunu biliyor.

`scheduleScript` ile beklerken dünya durmaz. Üç saniye sonra zombi ölmüş, oyuncu çıkmış olabilir. Elindeki `z` kutusu hâlâ durur ama artık **ölü** bir varlığı gösterir.

Bekleyip dönen her iş önce şunu sormalı: "Hâlâ orada mı?" Mappet'te bunun hazır bir `isDead()` emri yok; sunucuya sorarsın:

```javascript
c.getServer().entityExists(z.getUniqueId())   // dünyada hâlâ böyle bir varlık var mı?
```

Bir de ölmekte olan varlık vardır: canı 0'dır ama bir saniye kadar yerde durur. İkisini birlikte sor.

```gorev
Zamanlanan fonksiyonun başında zombi dünyada yoksa ya da canı 0 ise oyuncuya `Hedef gitti.` yaz ve çık. Yaşıyorsa canı 20 olsun ve `Zombi iyileşti.` yazsın.
```

```baslangic
function enYakin(c, p)
{
    var pos = p.getPosition(),
        l = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10);

    for (var i = 0; i < l.length; i++) if (l[i].getEntityId() === "minecraft:zombie") return l[i];

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        z = enYakin(c, p);

    if (!z) { p.send("§7Yakında zombi yok."); return; }

    z.setHp(5);
    p.send("§eİki saniye sonra iyileşecek...");

    c.scheduleScript(40, function (c2)
    {
        z.setHp(20);
        c2.getSubject().send("§aZombi iyileşti.");
    });
}
```

```cozum
function enYakin(c, p)
{
    var pos = p.getPosition(),
        l = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10);

    for (var i = 0; i < l.length; i++) if (l[i].getEntityId() === "minecraft:zombie") return l[i];

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        z = enYakin(c, p);

    if (!z) { p.send("§7Yakında zombi yok."); return; }

    z.setHp(5);
    p.send("§eİki saniye sonra iyileşecek...");

    c.scheduleScript(40, function (c2)
    {
        if (z.getHp() <= 0 || !c2.getServer().entityExists(z.getUniqueId()))
        {
            c2.getSubject().send("§cHedef gitti.");
            return;
        }

        z.setHp(20);
        c2.getSubject().send("§aZombi iyileşti.");
    });
}
```

```ipucu
Şart: `z.getHp() <= 0 || !c2.getServer().entityExists(z.getUniqueId())`. Doğruysa mesajı yaz ve `return;`
```

```denetim
dene("Yaşıyorsa iyileşiyor", function (d) { d.calistir(); d.bekle(45); var z = d.ortam.varliklar[0]; d.olsun(z && z.getHp() === 20 && d.gordu("zombi iyilesti"), "Zombi yaşıyordu ama iyileşmedi."); }, { varliklar: [["zombie", 2.5, 2.5]] });
dene("Silindiyse fark ediyor", function (d) { d.calistir(); d.ortam.varliklar[0].remove(); d.bekle(45); d.olsun(d.gordu("hedef gitti"), "Zombi beklerken dünyadan silindi, \"" + d.sonMesaj() + "\" yazdı. Canına bakmak yetmez, dünyada olup olmadığını da sor."); }, { varliklar: [["zombie", 2.5, 2.5]] });
dene("Öldüyse fark ediyor", function (d) { d.calistir(); d.ortam.varliklar[0].kill(); d.bekle(45); d.olsun(d.gordu("hedef gitti"), "Zombi beklerken öldü, \"" + d.sonMesaj() + "\" yazdı."); d.olsun(!d.gordu("zombi iyilesti"), "Ölü zombi iyileşti."); }, { varliklar: [["zombie", 2.5, 2.5]] });
dene("Yeni ölen de ölü", function (d) { d.calistir(); d.bekle(38); d.ortam.varliklar[0]._.can = 0; d.bekle(7); d.olsun(d.gordu("hedef gitti"), "Zombi tam o sırada öldü. Gövdesi bir saniye daha dünyada durur, entityExists hâlâ true der. Canını da sor: z.getHp() <= 0"); }, { varliklar: [["zombie", 2.5, 2.5]] });
```

## Son

- Beş soru: hiç yoksa, bir tane varsa, tam sınırdaysa, çok fazlaysa, kaybolduysa.
- Son sıra numarası her zaman uzunluğun **bir eksiğidir**.
- Bekleyip dönen iş, dünyanın aynı kaldığını varsaymaz.

Script yayınlamadan önce bu beş soruyu bir kâğıda yaz ve her birini oyunda bir kez dene. On dakika sürer.
