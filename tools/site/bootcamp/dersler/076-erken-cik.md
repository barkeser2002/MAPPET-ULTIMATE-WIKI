# Erken çık
slug: erken-cik
seviye: zor
bolum: Performans
sure: 5
simge: iron_boots
ozet: En hızlı iş, hiç yapılmayan iştir. Ucuz soruyu önce sor, cevabı bulunca dur.
hedef: Soruların sırasını değiştirerek bir scriptin işini yüzde doksandan fazla azaltacaksın.

Hasar tetikleyicisi her vuruşta çalışır: her oyuncuda, her zombide, her düşen tavukta. Senin büyülü baltan ise belki yüz vuruşta bir kullanılıyor. Kalan doksan dokuzunda script ne kadar **az** iş yaparsa o kadar iyi.

Kural: soruları **ucuzdan pahalıya** sırala. İlk "hayır"da çık.

## Sırayı düzelt
ortam: {"tetik": "sagtik", "elde": "stick", "varliklar": [["zombie", 3, 3], ["zombie", -2, 4]]}
bravo: Yanlış eşyayla tıklayan için tek ucuz soru soruldu.

Bu script her sağ tıkta önce çevreyi tarıyor, sonra oyuncunun elinde balta olmadığını fark ediyor. Oyuncu günde binlerce kez sağ tıklar.

```gorev
Sıralamayı düzelt: önce eldeki eşya, sonra mana, en son `getEntities`. Baltası ya da manası olmayan için hiç arama yapılmasın.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        pos = p.getPosition(),
        yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);

    if (s.getNumber("mana") < 20)
    {
        if (p.getMainItem().getItem().getId() === "minecraft:iron_axe") p.send("§9Manan yetmiyor.");
        return;
    }

    if (p.getMainItem().getItem().getId() !== "minecraft:iron_axe") return;

    s.add("mana", -20);

    for (var i = 0; i < yakin.length; i++)
    {
        if (!yakin[i].isPlayer()) yakin[i].damage(6);
    }

    p.send("§cYer sarsıldı!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (p.getMainItem().getItem().getId() !== "minecraft:iron_axe") return;

    if (s.getNumber("mana") < 20)
    {
        p.send("§9Manan yetmiyor.");
        return;
    }

    s.add("mana", -20);

    var pos = p.getPosition(),
        yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);

    for (var i = 0; i < yakin.length; i++)
    {
        if (!yakin[i].isPlayer()) yakin[i].damage(6);
    }

    p.send("§cYer sarsıldı!");
}
```

```ipucu
`pos` ve `yakin` satırlarını döngünün hemen üstüne taşı. Eşya sorusu en üste gelsin.
```

```ipucu
Eşya sorusu önce gelince mana bloğunun içindeki `if` gereksizleşir.
```

```denetim
dene("Sopayla tıklayana arama yok", function (d) { d.calistir(); d.olsun(d.cagri("getEntities") === 0, "Elinde sopa olan için de çevre tarandı."); d.olsun(d.cagri("getNumber") === 0, "Elinde sopa olanın manasına bakmaya gerek yok; önce eşyayı sor."); }, { elde: "stick", defter: { mana: 100 } });
dene("Manası yetmeyene arama yok", function (d) { d.calistir(); d.olsun(d.cagri("getEntities") === 0, "Manası olmayan için çevre tarandı."); d.olsun(d.gordu("manan yetmiyor"), "\"Manan yetmiyor.\" yazmalı."); }, { elde: "iron_axe", defter: { mana: 5 } });
dene("Balta çalışıyor", function (d) { d.calistir(); d.olsun(d.gordu("yer sarsildi") && d.oyuncu.getStates().getNumber("mana") === 80, "Balta ve 100 mana ile güç çalışmalı, mana 80 kalmalı."); d.olsun(d.ortam.varliklar[0].getHp() === 14, "Zombinin canı " + d.ortam.varliklar[0].getHp() + ", 14 olmalı."); }, { elde: "iron_axe", defter: { mana: 100 }, varliklar: [["zombie", 3, 3]] });
dene("Tam 20 mana yetiyor", function (d) { d.calistir(); d.olsun(d.gordu("yer sarsildi") && d.oyuncu.getStates().getNumber("mana") === 0, "20 manası olan oyuncuda güç çalışmadı. Bedel 20, 20 mana yeter: mana < 20 ise dur."); }, { elde: "iron_axe", defter: { mana: 20 } });
```

## Bulunca dur
ortam: {"bloklar": [["chest", 2, 64, -3]]}
bravo: Bulduğu an durdu. En kötü durumda aynı, çoğu durumda çok daha hızlı.

"Yakında sandık var mı?" sorusu bir **evet, hayır** sorusudur. İlk sandığı bulunca cevap bellidir, kalan bloklara bakmanın anlamı yok.

Bu fonksiyon 9 × 3 × 9 alanı, yani 243 bloğu her seferinde sonuna kadar geziyor.

```gorev
`sandikVar` ilk sandığı bulunca hemen `true` döndürsün. Hiç yoksa `false`.
```

```baslangic
function sandikVar(c, x, y, z)
{
    var w = c.getWorld(),
        bulundu = false;

    for (var dx = -4; dx <= 4; dx++)
    {
        for (var dy = -1; dy <= 1; dy++)
        {
            for (var dz = -4; dz <= 4; dz++)
            {
                if (w.getBlock(x + dx, y + dy, z + dz).getBlockId() === "minecraft:chest") bulundu = true;
            }
        }
    }

    return bulundu;
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    p.send(sandikVar(c, Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z)) ? "§aYakında sandık var." : "§7Sandık yok.");
}
```

```cozum
function sandikVar(c, x, y, z)
{
    var w = c.getWorld();

    for (var dx = -4; dx <= 4; dx++)
    {
        for (var dy = -1; dy <= 1; dy++)
        {
            for (var dz = -4; dz <= 4; dz++)
            {
                if (w.getBlock(x + dx, y + dy, z + dz).getBlockId() === "minecraft:chest") return true;
            }
        }
    }

    return false;
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    p.send(sandikVar(c, Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z)) ? "§aYakında sandık var." : "§7Sandık yok.");
}
```

```ipucu
`bulundu = true` yerine `return true;` yaz. `return` üç döngüden birden çıkar; `break` yalnız en içtekinden çıkar.
```

```denetim
dene("İlk bulunca duruyor", function (d) { d.calistir(); d.olsun(d.gordu("sandik var"), "Yanında sandık varken \"" + d.sonMesaj() + "\" yazdı."); var n = d.cagri("getBlock"); d.olsun(n < 60, "Sandık en baştaki köşedeyken " + n + " bloğa bakıldı."); }, { bloklar: [["chest", -4, 64, -4]] });
dene("Yoksa sonuna kadar bakıyor", function (d) { d.calistir(); d.olsun(d.gordu("sandik yok") && d.cagri("getBlock") === 243, "Sandık yokken 243 bloğun hepsine bakılmalı, " + d.cagri("getBlock") + " bloğa bakıldı."); }, { bloklar: [] });
dene("Son köşedeki de bulunuyor", function (d) { d.calistir(); d.olsun(d.gordu("sandik var"), "Son köşedeki sandık bulunamadı."); }, { bloklar: [["chest", 4, 65, 4]] });
dene("Başka bir yerde de çalışıyor", function (d) { d.isinla(20.5, -8.5); d.calistir(); d.olsun(d.gordu("sandik var"), "Oyuncu x: 20, z: -8 noktasında, sandık iki blok ötesinde ama bulunamadı. Bakılan yer oyuncunun yerine göre olmalı: x + dx, y + dy, z + dz"); }, { bloklar: [["chest", 22, 65, -6]] });
```

## Yarıçapı seç
Bir büyü en çok 6 bloktaki düşmanlara vuruyor. `getEntities` için hangi yarıçapı yazarsın?

```secenek
- [ ] 50, garanti olsun. :: 50 blokluk küre, 6 blokluk küreden yaklaşık 580 kat büyüktür. Gelen listeyi de yine senin elemen gerekir.
- [x] 6 ya da biraz fazlası. :: Doğru. Sorduğun soru kadar geniş ara. Yarıçap iki katına çıkınca alan sekiz katına çıkar.
- [ ] Fark etmez, sunucu hızlıdır. :: Tek seferde fark etmez. Saniyede yirmi kez, kırk oyuncuda çok fark eder.
```

## Son

- Ucuz sorular önce: eldeki eşya, state, uzaklık. Pahalı arama en sonda.
- Evet, hayır sorusunda cevabı bulunca `return`.
- İhtiyacın kadar geniş ara.

Bu düzen kodu da okunur yapar: engeller yukarıda sıralanır, asıl iş aşağıda girintisiz durur.
