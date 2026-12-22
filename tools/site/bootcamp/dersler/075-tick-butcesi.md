# Tick bütçesi
slug: tick-butcesi
seviye: zor
bolum: Performans
sure: 5
simge: clock
ozet: Sunucunun bir tick için 50 milisaniyesi var. Scriptin ondan ne kadar harcadığını say.
hedef: Bir scriptin saniyede kaç pahalı çağrı yaptığını hesaplayacak ve onu yirmide birine indireceksin.

Sunucu saniyede 20 tick atar. Yani her tick için **50 milisaniyesi** vardır ve bu süreye her şey sığmalıdır: canavarlar, su, kızıltaş, bütün oyuncular, bütün scriptler. Sığmazsa tick uzar ve herkes takılır.

Senin scriptin tek başına hızlı olabilir. Ama hesap şöyledir:

> bir çalışmanın maliyeti × saniyede kaç kez × kaç oyuncu

Her tick çalışan bir döngü, 40 oyuncuda saniyede **800** kez çalışır.

## Hangisi pahalı?
Aşağıdakilerden hangisi tek seferde sunucuya en çok iş çıkarır?

```secenek
- [ ] `s.getNumber("mana")` :: Bir sözlükten tek değer okur. Neredeyse bedava.
- [ ] `p.getMainItem()` :: Eldeki eşyayı verir, aramaz. Çok ucuz.
- [x] `w.getEntities(x, y, z, 40)` :: Doğru. Yarıçaptaki her varlığın uzaklığına bakar. 40 blokta yüzlerce hayvan, düşmüş eşya ve canavar olabilir. Yarıçap büyüdükçe iş hızla artar.
```

## Seyrek çalış
ortam: {"varliklar": [["zombie", 3, 3], ["zombie", -2, 4], ["cow", 4, -2]]}
bravo: Saniyede 20 aramadan 2'ye indi. Oyuncu farkı göremez, sunucu görür.

Bu radar her tick arama yapıp aksiyon çubuğuna zombi sayısını yazıyor. İnsan gözü bu yazının saniyede 20 kez değiştiğini fark etmez; saniyede iki kez yeter.

Hatırla: çalışan bir işin içinden kurulan süre bir tick geç sayılır. 10 tickte bir için **9** yazılır.

```gorev
Radarı saniyede 2 kez (10 tickte bir) çalışacak hale getir.
```

```baslangic
function radar(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        l = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10),
        n = 0;

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].getEntityId() === "minecraft:zombie") n++;
    }

    p.sendActionBar("§cZombi: §f" + n);
    c.scheduleScript(0, radar);
}

function main(c)
{
    radar(c);
}
```

```cozum
function radar(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        l = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10),
        n = 0;

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].getEntityId() === "minecraft:zombie") n++;
    }

    p.sendActionBar("§cZombi: §f" + n);
    c.scheduleScript(9, radar);
}

function main(c)
{
    radar(c);
}
```

```ipucu
Değişecek tek yer `scheduleScript` satırındaki sayı.
```

```denetim
dene("Saniyede en çok 2 arama", function (d) { d.calistir(); d.bekle(20); d.cagriSifirla(); d.bekle(100); var n = d.cagri("getEntities"); d.olsun(n <= 10, "5 saniyede " + n + " arama yapıldı, en çok 10 olmalı."); d.olsun(n >= 9, "5 saniyede yalnız " + n + " arama yapıldı. 10 tickte bir çalışsın: döngünün içinde 9 yaz."); });
dene("Radar hâlâ doğru", function (d) { d.calistir(); d.bekle(30); d.olsun(d.aksiyon().length && /2$/.test(duz(d.aksiyon().pop())), "Çevrede 2 zombi var, çubukta \"" + duz(d.aksiyon().pop() || "") + "\" yazıyor."); }, { varliklar: [["zombie", 3, 3], ["zombie", -2, 4], ["cow", 4, -2]] });
```

## Bir kez sor, çok kez kullan
ortam: {"varliklar": [["zombie", 3, 3], ["zombie", -2, 4], ["cow", 4, -2], ["cow", 2, 5]], "oyuncular": ["Ece", "Can"]}
bravo: Onlarca aramadan bire. Sonuç aynı, sunucunun işi çok daha az.

Bir döngünün içindeki pahalı çağrı, döngü kaç dönerse o kadar yapılır. Aşağıdaki kod her tür için aynı aramayı baştan yapıyor.

Çözüm: aramayı döngünün **dışına** çıkar, sonucu kutuda tut, sayarken kutuya bak.

```gorev
Üç tür için de sayımı yap ama `getEntities` toplam **bir** kez çağrılsın.
```

```baslangic
var TURLER = ["minecraft:zombie", "minecraft:cow", "minecraft:pig"];

function say(c, tur)
{
    var pos = c.getSubject().getPosition(),
        n = 0;

    for (var i = 0; i < c.getWorld().getEntities(pos.x, pos.y, pos.z, 10).length; i++)
    {
        if (c.getWorld().getEntities(pos.x, pos.y, pos.z, 10)[i].getEntityId() === tur) n++;
    }

    return n;
}

function main(c)
{
    var p = c.getSubject();

    for (var i = 0; i < TURLER.length; i++)
    {
        p.send(TURLER[i] + ": " + say(c, TURLER[i]));
    }
}
```

```cozum
var TURLER = ["minecraft:zombie", "minecraft:cow", "minecraft:pig"];

function say(liste, tur)
{
    var n = 0;

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].getEntityId() === tur) n++;
    }

    return n;
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10);

    for (var i = 0; i < TURLER.length; i++)
    {
        p.send(TURLER[i] + ": " + say(yakin, TURLER[i]));
    }
}
```

```ipucu
`main` içinde bir kez ara: `var yakin = c.getWorld().getEntities(...)`. Sonra `say(yakin, TURLER[i])` diye ver.
```

```ipucu
`say` artık `c` değil `liste` alıyor. Döngüde `liste.length` ve `liste[i]` kullan.
```

```denetim
dene("Sayılar doğru", function (d) { d.calistir(); d.olsun(d.gordu("zombie: 2") && d.gordu("cow: 2") && d.gordu("pig: 0"), "Sohbette şunlar yazdı: " + d.sohbet().join(" | ")); }, { varliklar: [["zombie", 3, 3], ["zombie", -2, 4], ["cow", 4, -2], ["cow", 2, 5]] });
dene("Tek arama", function (d) { d.calistir(); d.olsun(d.cagri("getEntities") === 1, "getEntities " + d.cagri("getEntities") + " kez çağrıldı."); }, { varliklar: [["zombie", 3, 3], ["zombie", -2, 4], ["cow", 4, -2], ["cow", 2, 5]] });
dene("Listenin başı da sayılıyor", function (d, kod) { d.ortam.yukle(kod.metin.replace("minecraft:pig", "")); d.calistir(); d.olsun(/^: 1$/.test(d.sonMesaj()), "Listenin ilk elemanı atlandı. Orada bir zombi de olabilir: sayaç 0'dan başlasın, var i = 0"); }, { varliklar: [["zombie", 3, 3]], oyuncular: [] });
```

## Son

- Bir tick 50 ms. Herkes aynı 50 ms içinden yer.
- Maliyet = bir çalışma × saniyedeki sayı × oyuncu sayısı.
- Önce seyrelt, sonra döngüdeki pahalı çağrıyı dışarı al.

Ölçmeden hızlandırma. Günlüğe `Date.now()` farkını yaz: `var t = Date.now(); is(c); mappet.getLogger().info("is: " + (Date.now() - t) + " ms");` 1 ms altındaysa oraya dokunma, asıl yavaş yeri ara.
