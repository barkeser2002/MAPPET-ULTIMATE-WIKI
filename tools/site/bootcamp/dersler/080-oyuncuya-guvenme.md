# Oyuncudan gelene güvenme
slug: oyuncuya-guvenme
seviye: zor
bolum: Güvenlik
sure: 5
simge: iron_sword
ozet: Oyuncunun yazdığı her şey bir iddiadır. Kararı sunucudaki bilgiyle ver.
hedef: Bir scripti hileci gözüyle okuyacak, açığını bulacak ve fiyatı da miktarı da sunucuda belirleyerek kapatacaksın.

Script yazarken hep iyi niyetli oyuncuyu düşünürsün: "10 elma alır." Güvenlik ise başka bir soru sorar: **"Bunu en kötü niyetli oyuncu yazsa ne olur?"**

Sana oyuncudan gelen her şey bir **iddiadır**: sohbete yazdığı, kutuya girdiği, bastığını söylediği düğme. Doğru olabilir. Sen denetleyene kadar değildir.

Bu dersi iki şapkayla yapacaksın: önce hileci, sonra savunmacı.

## Önce sen hile yap
ortam: {"taze": "kod", "defterGoster": true, "defter": {"altin": 10}}
bravo: Para bastın! Bir script sahibinin görmek istemediği şey tam olarak bu.

Aşağıdaki market gerçek sunuculardan tanıdık bir hata taşıyor. `HILE` kutusundaki mesajı market işliyor. 10 altının var.

Kodu değiştirmeden, yalnız **mesajı** değiştirerek altınını artır.

```gorev
`HILE` yazısını öyle değiştir ki altının 10'dan fazla olsun. Başka satıra dokunma.
```

```baslangic
var HILE = "!al elma 1";

var FIYAT = { elma: 5, ekmek: 8 };

function market(p, mesaj)
{
    var parca = mesaj.split(" "),
        fiyat = FIYAT[parca[1]],
        adet = Number(parca[2]),
        s = p.getStates();

    if (!fiyat) { p.send("§cÖyle bir ürün yok."); return; }
    if (s.getNumber("altin") < fiyat * adet) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -fiyat * adet);
    p.send("§aAldın! Kalan altın: §f" + s.getNumber("altin"));
}

function main(c)
{
    market(c.getSubject(), HILE);
}
```

```cozum
var HILE = "!al elma -100";

var FIYAT = { elma: 5, ekmek: 8 };

function market(p, mesaj)
{
    var parca = mesaj.split(" "),
        fiyat = FIYAT[parca[1]],
        adet = Number(parca[2]),
        s = p.getStates();

    if (!fiyat) { p.send("§cÖyle bir ürün yok."); return; }
    if (s.getNumber("altin") < fiyat * adet) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -fiyat * adet);
    p.send("§aAldın! Kalan altın: §f" + s.getNumber("altin"));
}

function main(c)
{
    market(c.getSubject(), HILE);
}
```

```ipucu
Kod altından `fiyat * adet` çıkarıyor. Bu çarpım hangi durumda **eksi** olur?
```

```ipucu
Eksi bir şeyi çıkarmak, eklemektir. `!al elma -100` dene.
```

```denetim
dene("Altın arttı", function (d) { d.calistir(); var n = d.oyuncu.getStates().getNumber("altin"); d.olsun(n > 10, "Altının " + n + ". 10'dan fazla olmalı."); }, { defter: { altin: 10 } });
dene("Kod aynı", function (d, kod) { d.olsun(/altin"\) < fiyat \* adet/.test(kod.metin) && /add\("altin", -fiyat \* adet\)/.test(kod.metin), "Market kodunu değiştirme. Hileci senin kodunu değiştiremez, yalnız mesaj yazar."); });
dene("Yalnız HILE değişti", function (d, kod) { var k = kod.temiz.replace(/\s+/g, "").replace(/varHILE=.*?(?=varFIYAT)/, ""); d.olsun(k.indexOf("varFIYAT={elma:5,ekmek:8}") === 0 && (k.match(/s\.add\(/g) || []).length === 1 && /functionmain\(c\)\{market\(c\.getSubject\(\),HILE\);?\}$/.test(k), "Market kodunu değiştirme. HILE dışında bir satır değişmiş. Adımı baştan al ve yalnız HILE yazısını değiştir."); });
```

## Kapat
ortam: {"tetik": "sohbet", "mesaj": "!al elma -100", "defter": {"altin": 10}, "defterGoster": true}
bravo: Eksi, kesirli, dev ve anlamsız sayılar tek satırda elendi.

Savunmacı "şunlar yasak" diye liste yapmaz, çünkü liste hep eksik kalır. **"Yalnız şuna izin var"** der: 1 ile 64 arasında tam sayı. Kalan her şey reddedilir.

```gorev
`adet` 1 ile 64 arasında tam sayı değilse `Adet 1 ile 64 arasında tam sayı olmalı.` yaz ve çık. Geçerliyse elmaları ver.
```

```baslangic
var FIYAT = { elma: 5, ekmek: 8 },
    ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var fiyat = FIYAT[parca[1]],
        adet = Number(parca[2]);

    if (!fiyat) { p.send("§cÖyle bir ürün yok."); return; }
    if (s.getNumber("altin") < fiyat * adet) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -fiyat * adet);
    p.giveItem(mappet.createItem(ESYA[parca[1]], adet));
    p.send("§aAldın! Kalan altın: §f" + s.getNumber("altin"));
}
```

```cozum
var FIYAT = { elma: 5, ekmek: 8 },
    ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var fiyat = FIYAT[parca[1]],
        adet = Number(parca[2]);

    if (!fiyat) { p.send("§cÖyle bir ürün yok."); return; }

    if (!(adet >= 1 && adet <= 64) || adet % 1 !== 0)
    {
        p.send("§cAdet 1 ile 64 arasında tam sayı olmalı.");
        return;
    }

    if (s.getNumber("altin") < fiyat * adet) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -fiyat * adet);
    p.giveItem(mappet.createItem(ESYA[parca[1]], adet));
    p.send("§aAldın! Kalan altın: §f" + s.getNumber("altin"));
}
```

```ipucu
Olumlu tarafı yaz, sonra tersini al: `!(adet >= 1 && adet <= 64)`. NaN bu şartı hiç geçemez.
```

```ipucu
Tam sayı mı: `adet % 1 !== 0` doğruysa kesirlidir.
```

```denetim
dene("Kötü sayıların hepsi", function (d) { ["-100", "0", "2.5", "1e999", "elma", "65", ""].forEach(function (x) { d.temizle(); d.yaz("!al elma " + x); d.olsun(d.gordu("1 ile 64 arasinda"), "\"!al elma " + x + "\" yazınca \"" + d.sonMesaj() + "\" cevabı geldi."); }); d.olsun(d.oyuncu.getStates().getNumber("altin") === 1000, "Reddedilen isteklerden sonra altın " + d.oyuncu.getStates().getNumber("altin") + " oldu."); }, { defter: { altin: 1000 } });
dene("Doğru istek çalışıyor", function (d) { d.yaz("!al elma 3"); d.olsun(d.esya("apple") === 3 && d.oyuncu.getStates().getNumber("altin") === 85, "3 elma 15 altın eder; 100'den 85 kalmalı."); }, { defter: { altin: 100 } });
dene("1 de 64 de geçerli", function (d) { d.yaz("!al elma 1"); d.olsun(d.esya("apple") === 1, "\"!al elma 1\" yazınca \"" + d.sonMesaj() + "\" cevabı geldi. 1 geçerli bir adettir."); d.yaz("!al elma 64"); d.olsun(d.esya("apple") === 65, "\"!al elma 64\" yazınca \"" + d.sonMesaj() + "\" cevabı geldi. 64 geçerli bir adettir."); }, { defter: { altin: 1000 } });
```

## Fiyat nereden gelmeli?
Bir market arayüzü, düğmeye basılınca sunucuya `{ urun: "kilic", fiyat: 200 }` yolluyor. Script de gelen fiyatı düşüyor. Ne yanlış?

```secenek
- [ ] Hiçbir şey, fiyatı düğme yolluyor, oyuncu değiştiremez. :: Düğme oyuncunun bilgisayarında çalışır. Oyunu değiştirmiş biri istediği paketi yollar: `fiyat: 1`.
- [ ] Fiyat yazı olarak gelebilir, sayıya çevrilmeli. :: Doğru bir ayrıntı ama asıl sorun bu değil. Sayıya çevrilmiş 1 de 1'dir.
- [x] Fiyatı oyuncu tarafı söylüyor. Sunucu yalnız ürün adını almalı, fiyata kendi tablosundan bakmalı. :: Doğru. Oyuncudan "ne istediğini" al, "kaça" olduğunu asla. Aynı şey ödül, hasar ve seviye için de geçerli.
```

## Son

- Oyuncudan gelen bilgi iddiadır; sunucudaki tablo gerçektir.
- Yasakları sayma, **izin verileni** tarif et.
- Yayınlamadan önce beş dakika hileci ol: eksi, sıfır, dev sayı, boş yazı, başkasının adı.

Bir açık bulursan önce kapat, sonra o açıktan yararlananın hesabını günlükten çıkar. Günlük yoksa bilemezsin; `Cuzdan` gibi tek kapı modüllerine kayıt satırı koymanın bir nedeni de budur.
