# Yakındakileri bul
slug: yakindakileri-bul
seviye: orta
bolum: Yön ve varlıklar
sure: 5
simge: ender_pearl
ozet: Çevredeki varlıkları al, kendini ayıkla, istediklerini seç, en yakını bul.
hedef: "Beş blok içindeki herkes" ve "en yakın zombi" cümlelerini koda çevireceksin.

Alan hasarı, grup şifası, hedefe kilitlenme: hepsi aynı soruyla başlar. **Çevremde kim var?**

```javascript
var liste = Java.from(w.getEntities(pos.x, pos.y, pos.z, 5));
```

Dört bilgi: merkez (x, y, z) ve yarıçap. Cevap bir listedir ve içinde **her şey** vardır: yaratıklar, oyuncular, yerdeki eşyalar, oklar ve **sen**. Yarıçap 50'yi geçerse liste boş gelir.

## Kendini ayıkla
ortam: {"varliklar": [["zombie", 3, 1.5], ["cow", -2, 2], ["zombie", 1.5, -2.5]]}
bravo: Kendini saymayan ilk filtren. Alan hasarı yazarken bu satırı unutan kendini öldürür.

"Bu varlık ben miyim?" sorusunun emri `v.isSame(p)`. `===` güvenilir değildir: Mappet aynı varlık için her seferinde yeni bir kutu verir, kutular eşit çıkmaz.

`!` işareti "değil" demektir: `!v.isSame(p)` "ben değilsem".

```gorev
`cevre(w, p, r)` oyuncunun kendisini listeden çıkarsın.
```

```baslangic
function cevre(w, p, r)
{
    var pos = p.getPosition();

    return Java.from(w.getEntities(pos.x, pos.y, pos.z, r));
}

function main(c)
{
    var p = c.getSubject(),
        liste = cevre(c.getWorld(), p, 5);

    p.send("§eÇevrende " + liste.length + " varlık var.");

    for (var i = 0; i < liste.length; i++) p.send("- " + liste[i].getName());
}
```

```cozum
function cevre(w, p, r)
{
    var pos = p.getPosition();

    return Java.from(w.getEntities(pos.x, pos.y, pos.z, r)).filter(function (v)
    {
        return !v.isSame(p);
    });
}

function main(c)
{
    var p = c.getSubject(),
        liste = cevre(c.getWorld(), p, 5);

    p.send("§eÇevrende " + liste.length + " varlık var.");

    for (var i = 0; i < liste.length; i++) p.send("- " + liste[i].getName());
}
```

```ipucu
Süz ve sırala dersindeki `filter`: "ben değilsem kalsın" sorusunu sor.
```

```denetim
dene("Kendisi listede yok", function (d) {
  var l = d.fonk("cevre", d.ortam.dunya, d.oyuncu, 5);
  d.olsun(!l.some(function (v) { return v.isPlayer(); }), "Listede oyuncunun kendisi de var.");
  d.olsun(l.length === 2, "Yakında 2 yaratık var, listede " + l.length + " varlık çıktı.");
}, { varliklar: [["zombie", 2, 1], ["cow", -2, 2], ["cow", 20, 20]] });
dene("Başka oyuncu listede kalıyor", function (d) {
  var ece = d.baskasi("Ece", 2, 64, 2), l = d.fonk("cevre", d.ortam.dunya, d.oyuncu, 5);
  d.olsun(l.some(function (v) { return v.isSame(ece); }), "Yandaki oyuncu da listeden çıkmış. isPlayer ile değil isSame ile süz.");
});
```

## Grup şifası
ortam: {"can": 9, "oyuncular": [{"ad": "Ece", "can": 5}, {"ad": "Kaan", "can": 12}], "varliklar": [["zombie", 3, 3]], "tetik": "sagtik", "elde": "golden_apple", "kontrol": ["can"]}
bravo: Oyuncular iyileşti, zombi avucunu yaladı.

İyileştirirken kendini **de** istersin ama zombiyi istemezsin. Şart işe göre değişir; kalıp hep aynıdır: al, süz, her birine yap.

Şu emirler süzmeye yarar: `v.isPlayer()`, `v.isLivingBase()` (canı olan varlık), `v.getEntityId()` (`"minecraft:zombie"`; oyuncuda boş).

```gorev
5 blok içindeki **bütün oyunculara** (kendin dahil) 6 can ver ve `İyileştin!` yaz. Yaratıklara dokunma.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 5));

    for (var i = 0; i < liste.length; i++)
    {
        var v = liste[i];

        v.setHp(v.getHp() + 6);
        v.send("§aİyileştin!");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 5));

    for (var i = 0; i < liste.length; i++)
    {
        var v = liste[i];

        if (!v.isPlayer()) continue;

        v.setHp(v.getHp() + 6);
        v.send("§aİyileştin!");
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 5))
        .filter(function (v) { return v.isPlayer(); })
        .forEach(function (v)
        {
            v.setHp(Math.min(v.getMaxHp(), v.getHp() + 6));
            v.send("§aİyileştin!");
        });
}
```

```ipucu
Çalıştırınca çıkan hatayı oku: `send` emri zombide yok. Zombiyi döngüde atla: `if (!v.isPlayer()) continue;`
```

```denetim
dene("Yakındaki oyuncular iyileşiyor", function (d) {
  var ece = d.baskasi("Ece", 2, 64, 2); ece._.can = 5; d.calistir();
  d.olsun(ece._.can === 11, "Canı 5 olan Ece " + ece._.can + " oldu, 11 olmalıydı."); d.olsun(d.ben.can === 15, "Canı 9 olan sen " + d.ben.can + " oldun, 15 olmalıydın.");
}, { can: 9 });
dene("Zombi iyileşmiyor", function (d) { var z = d.varlik("zombie", 2, 1); z._.can = 5; d.calistir(); d.olsun(z._.can === 5, "Zombinin canı 5'ten " + z._.can + " oldu."); });
dene("Uzaktaki oyuncu etkilenmiyor", function (d) { var u = d.baskasi("Uzak", 30, 64, 2); u._.can = 5; d.calistir(); d.olsun(u._.can === 5, "30 blok uzaktaki oyuncu da iyileşti."); });
dene("Yaratık listede önce gelse de oyuncular iyileşiyor", function (d) {
  d.karistir(); d.varlik("zombie", 1, 1); var ece = d.baskasi("Ece", 2, 64, 2); ece._.can = 5; d.calistir();
  d.olsun(ece._.can === 11, "Listenin başında zombi varken Ece iyileşmedi. return bütün döngüyü bitirir; yalnız o varlığı atlamak için continue yaz.");
}, { can: 9 });
```

## En yakın zombi
ortam: {"varliklar": [["zombie", 4, 3], ["cow", 1.5, 1.5], ["zombie", -2, 1.5], ["zombie", 5, -3]], "tetik": "sagtik", "elde": "blaze_rod"}
bravo: En yakını bulan bu döngü, hedefe kilitlenen her yeteneğin kalbi.

Bir listede **en küçüğü** bulmanın yolu: elinde "şimdiye kadarki en iyi" dursun, her elemanı onunla karşılaştır, daha iyisini bulunca değiştir.

İki nokta arasındaki uzaklık, farkların karelerinin toplamıdır. Karekökünü almasan da sıralama değişmez, hangisi küçükse o yakındır:

```javascript
var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
var u = dx * dx + dy * dy + dz * dz;
```

```gorev
`enYakin(liste, pos)` listedeki en yakın varlığı versin; liste boşsa `null` versin.
```

```baslangic
function uzaklik(a, b)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;

    return dx * dx + dy * dy + dz * dz;
}

function enYakin(liste, pos)
{
    var secilen = null,
        enAz = 0;

    for (var i = 0; i < liste.length; i++)
    {
        var u = uzaklik(pos, liste[i].getPosition());

        secilen = liste[i];
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var zombiler = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 10)).filter(function (v)
    {
        return v.getEntityId() === "minecraft:zombie";
    });

    var hedef = enYakin(zombiler, pos);

    if (!hedef)
    {
        p.send("§7Yakında zombi yok.");
        return;
    }

    hedef.setBurning(5);
}
```

```cozum
function uzaklik(a, b)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;

    return dx * dx + dy * dy + dz * dz;
}

function enYakin(liste, pos)
{
    var secilen = null,
        enAz = 0;

    for (var i = 0; i < liste.length; i++)
    {
        var u = uzaklik(pos, liste[i].getPosition());

        if (secilen === null || u < enAz)
        {
            secilen = liste[i];
            enAz = u;
        }
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var zombiler = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 10)).filter(function (v)
    {
        return v.getEntityId() === "minecraft:zombie";
    });

    var hedef = enYakin(zombiler, pos);

    if (!hedef)
    {
        p.send("§7Yakında zombi yok.");
        return;
    }

    hedef.setBurning(5);
}
```

```baska
function enYakin(liste, pos)
{
    if (!liste.length) return null;

    return liste.slice().sort(function (a, b)
    {
        var p = a.getPosition(), q = b.getPosition();

        return Math.hypot2(p, pos) - Math.hypot2(q, pos);
    })[0];
}

Math.hypot2 = function (a, b) { return (a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z); };

function main(c) { }
```

```ipucu
Ne zaman değiştirmeli? Henüz kimse seçilmediyse **ya da** bu daha yakınsa: `if (secilen === null || u < enAz)`
```

```ipucu
Yeni birini seçince **iki** kutu da değişir: `secilen = liste[i];` ve `enAz = u;`
```

```denetim
dene("En yakın seçiliyor", function (d) {
  var l = [d.varlik("zombie", 6, 1), d.varlik("zombie", 2, 1), d.varlik("zombie", 4, 1)], s = d.fonk("enYakin", l, d.oyuncu.getPosition());
  d.olsun(s && s.isSame(l[1]), "x 6, 2 ve 4'te üç zombi var; seçilen x " + (s ? s.getPosition().x : "hiçbiri") + " oldu. En yakını x 2'deki.");
});
dene("İlk sıradaki en yakınsa o kalıyor", function (d) {
  var l = [d.varlik("zombie", 1, 1), d.varlik("zombie", 5, 1)], s = d.fonk("enYakin", l, d.oyuncu.getPosition());
  d.olsun(s && s.isSame(l[0]), "En yakın ilk sıradaydı ama sonraki seçildi. enAz kutusunu da güncelle.");
});
dene("Boş listede null", function (d) { var s = d.fonk("enYakin", [], d.oyuncu.getPosition()); d.olsun(s === null, "Boş listede cevap " + s + " oldu."); });
dene("Araya uzak bir zombi girince de doğru", function (d) {
  var l = [d.varlik("zombie", 6.5, 0.5), d.varlik("zombie", 2.5, 0.5), d.varlik("zombie", 4.5, 0.5), d.varlik("zombie", 3.5, 0.5)], s = d.fonk("enYakin", l, d.oyuncu.getPosition());
  d.olsun(s && s.isSame && s.isSame(l[1]), "Zombiler 6, 2, 4 ve 3 blok uzakta; 2 bloktaki seçilmeliydi. enAz ve secilen yalnız daha yakını bulununca değişmeli: ikisi de if'in süslü parantezi içinde olsun.");
});
```

## Son

- Kalıp: al, süz, her birine yap.
- `v.isSame(p)` ile kendini ayıkla.
- En iyisini bulmak: elinde en iyiyi tut, daha iyisini görünce değiştir.

`getEntities` ucuz bir emir değildir. Oyuncu tıklayınca bir kez çağırmak sorun olmaz; her tick, her oyuncu için çağırmak sunucuyu yorar. Yarıçapı küçük tut.
