# Ad ve tek iş
slug: ad-ve-tek-is
seviye: zor
bolum: Temiz kod
sure: 5
simge: paper
ozet: Kimsenin okuyamadığı uzun main'i, adı ne yaptığını söyleyen parçalara böl.
hedef: Çalışan ama okunmayan bir kodu, davranışını bozmadan okunur hale getireceksin.

Zor seviyeye hoş geldin. Buraya kadar kodun **çalışması** yetiyordu. Bundan sonra soru değişiyor: üç ay sonra bu kodu açınca ne yaptığını on saniyede anlayacak mısın?

Kod bir kez yazılır, yüz kez okunur. Okunur kodun iki kuralı vardır:

1. **Ad ne yaptığını söyler.** `x`, `kontrol`, `islem2` söylemez; `alabilirMi`, `bakiyeOku` söyler.
2. **Bir fonksiyon tek iş yapar.** Ne yaptığını anlatırken "ve" diyorsan iki iştir.

Bu dersteki script çalışıyor. Çalışmasını bozmadan düzelteceğiz. Buna **yeniden düzenleme** denir.

## Soruya ad ver
ortam: {"taze": "kod", "seviye": 7, "defter": {"altin": 80}, "defterGoster": true, "kontrol": ["seviye"]}
bravo: main artık bir cümle gibi okunuyor: alabilirse ver.

Şu satırı oku: `if (s.getNumber("altin") >= 50 && p.getXpLevel() >= 5 && !s.has("vip"))`. Ne sorduğunu anlamak için üç parçayı da çözmen gerekiyor. Oysa bu tek bir sorudur: **bu oyuncu VIP alabilir mi?**

Evet ya da hayır cevabı veren fonksiyonun adı soru gibi olur.

```gorev
Şartı `alabilirMi(p)` adında bir fonksiyona taşı. Şart sağlanıyorsa `true`, değilse `false` versin; `main` onu sorsun.
```

```baslangic
var FIYAT = 50,
    EN_AZ_SEVIYE = 5;

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.getNumber("altin") >= FIYAT && p.getXpLevel() >= EN_AZ_SEVIYE && !s.has("vip"))
    {
        s.add("altin", -FIYAT);
        s.setNumber("vip", 1);
        p.send("§6Artık VIP oyuncusun!");
    }
    else
    {
        p.send("§cVIP alamazsın.");
    }
}
```

```cozum
var FIYAT = 50,
    EN_AZ_SEVIYE = 5;

function alabilirMi(p)
{
    var s = p.getStates();

    return s.getNumber("altin") >= FIYAT && p.getXpLevel() >= EN_AZ_SEVIYE && !s.has("vip");
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (alabilirMi(p))
    {
        s.add("altin", -FIYAT);
        s.setNumber("vip", 1);
        p.send("§6Artık VIP oyuncusun!");
    }
    else
    {
        p.send("§cVIP alamazsın.");
    }
}
```

```ipucu
Karşılaştırmanın kendisi zaten true ya da false'tur, `if` gerekmez: `return s.getNumber("altin") >= FIYAT && ... ;`
```

```denetim
dene("alabilirMi doğru cevap veriyor", function (d) {
  d.olsun(d.fonk("alabilirMi", d.oyuncu) === true, "80 altını olan 7. seviye oyuncuya alabilirMi true vermeli.");
  d.oyuncu.getStates().setNumber("altin", 10); d.olsun(d.fonk("alabilirMi", d.oyuncu) === false, "10 altını olan oyuncuya alabilirMi false vermeli.");
}, { seviye: 7, defter: { altin: 80 } });
dene("main ona soruyor", function (d, kod) { d.olsun(kod.cagri("alabilirMi") >= 1, "main içinde alabilirMi(p) çağrılmıyor."); var n = (kod.temiz.match(/getXpLevel/g) || []).length; d.olsun(n, "Seviye şartı kodda kalmamış. p.getXpLevel() >= EN_AZ_SEVIYE satırı alabilirMi içinde dursun."); d.olsun(n === 1, "Seviye denetimi iki yerde duruyor; yalnız alabilirMi içinde kalmalı."); });
dene("Davranış aynı kaldı", function (d) { d.calistir(); d.olsun(d.gordu("artik vip") && d.oyuncu.getStates().getNumber("altin") === 30, "80 altınla satın alınca 30 altın kalmalı ve VIP mesajı gelmeli."); d.calistir(); d.olsun(d.gordu("alamazsin"), "İkinci kez alınabildi."); }, { seviye: 7, defter: { altin: 80 } });
dene("Sınırdaki oyuncu ve VIP", function (d) {
  d.olsun(d.fonk("alabilirMi", d.oyuncu) === true, "Tam 50 altını olan tam 5. seviye oyuncu alabilmeli. Şart: >= FIYAT ve >= EN_AZ_SEVIYE");
  d.oyuncu.getStates().setNumber("altin", 80); d.oyuncu.getStates().setNumber("vip", 1); d.olsun(d.fonk("alabilirMi", d.oyuncu) === false, "Zaten VIP olan oyuncuya alabilirMi false vermeli.");
}, { seviye: 5, defter: { altin: 50 } });
```

## Nedenini söyle
ortam: {"taze": "kod", "seviye": 2, "defter": {"altin": 80}, "defterGoster": true, "kontrol": ["seviye"]}
bravo: Oyuncu artık ne yapması gerektiğini biliyor. main ise hâlâ dört satır.

"VIP alamazsın" oyuncuya bir şey öğretmez. Üç ayrı neden var ve oyuncu hangisi olduğunu bilmeli. Bunu iç içe `if`lerle yazmak kodu merdivene çevirir.

Temiz yolu: sorunu **yazı olarak veren** bir fonksiyon. Sorun yoksa `null`.

```gorev
`engel(p)` sırayla baksın: `vip` varsa `Zaten VIP oyuncusun.`, seviye yetmiyorsa `5. seviye gerekiyor.`, altın yetmiyorsa `50 altın gerekiyor.` versin. Hiçbiri yoksa `null`.
```

```baslangic
var FIYAT = 50,
    EN_AZ_SEVIYE = 5;

function engel(p)
{
    var s = p.getStates();

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        sorun = engel(p);

    if (sorun)
    {
        p.send("§c" + sorun);
        return;
    }

    p.getStates().add("altin", -FIYAT);
    p.getStates().setNumber("vip", 1);
    p.send("§6Artık VIP oyuncusun!");
}
```

```cozum
var FIYAT = 50,
    EN_AZ_SEVIYE = 5;

function engel(p)
{
    var s = p.getStates();

    if (s.has("vip")) return "Zaten VIP oyuncusun.";
    if (p.getXpLevel() < EN_AZ_SEVIYE) return EN_AZ_SEVIYE + ". seviye gerekiyor.";
    if (s.getNumber("altin") < FIYAT) return FIYAT + " altın gerekiyor.";

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        sorun = engel(p);

    if (sorun)
    {
        p.send("§c" + sorun);
        return;
    }

    p.getStates().add("altin", -FIYAT);
    p.getStates().setNumber("vip", 1);
    p.send("§6Artık VIP oyuncusun!");
}
```

```ipucu
Her satır bir engel: `if (s.has("vip")) return "Zaten VIP oyuncusun.";`
```

```ipucu
Sayıları yazının içine gömme, tablodan al: `return FIYAT + " altın gerekiyor.";`
```

```denetim
dene("Seviye engeli", function (d) { d.calistir(); d.olsun(d.gordu("5. seviye gerekiyor"), "2. seviye oyuncuya \"" + d.sonMesaj() + "\" yazdı."); }, { seviye: 2, defter: { altin: 80 } });
dene("Altın engeli", function (d) { d.calistir(); d.olsun(d.gordu("50 altin gerekiyor"), "10 altınlı oyuncuya \"" + d.sonMesaj() + "\" yazdı."); }, { seviye: 9, defter: { altin: 10 } });
dene("Zaten VIP", function (d) { d.calistir(); d.olsun(d.gordu("zaten vip"), "VIP oyuncuya \"" + d.sonMesaj() + "\" yazdı."); }, { seviye: 1, defter: { altin: 0, vip: 1 } });
dene("Engel yoksa alıyor", function (d) { d.calistir(); d.olsun(d.gordu("artik vip"), "Engeli olmayan oyuncu VIP olamadı: \"" + d.sonMesaj() + "\""); }, { seviye: 9, defter: { altin: 80 } });
dene("Tam sınırdaki oyuncu alabiliyor", function (d) { d.calistir(); d.olsun(d.gordu("artik vip"), "Tam 50 altını olan tam 5. seviye oyuncuya \"" + d.sonMesaj() + "\" yazdı. Yetmiyorsa demek < demektir, <= değil."); }, { seviye: 5, defter: { altin: 50 } });
dene("Engeli olan VIP olmuyor", function (d) { d.calistir(); d.olsun(d.durum("vip", false) === null && d.puan("altin") === 80, "Sebebi yazdı ama oyuncu yine VIP oldu. engel(p) yazıyı göndermesin, return ile geri versin; gönderen main."); }, { seviye: 2, defter: { altin: 80 } });
```

## Aynı şeyi üç kez yazma
bravo: Bir kural, bir yer. Yarın sesi değiştirmek istersen tek satır değişecek.

Kopyala yapıştır en pahalı alışkanlıktır: yarın sesi değiştirmek istersen üç yeri de bulman gerekir ve birini unutursun.

Tekrar eden parçada **değişen** ne, **aynı kalan** ne? Değişen bilgi olur, aynı kalan fonksiyonun içi.

```gorev
Üç kez yazılan mesaj ve ses ikilisini `bildir(p, yazi, perde)` fonksiyonuna taşı. `main` onu üç kez çağırsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§8[§6Sunucu§8] §f" + "Hoş geldin!");
    p.playStaticSound("minecraft:block.note.pling", 1, 1);

    p.send("§8[§6Sunucu§8] §f" + "Bugün çift deneyim var.");
    p.playStaticSound("minecraft:block.note.pling", 1, 1.2);

    p.send("§8[§6Sunucu§8] §f" + "Etkinlik saat 20'de.");
    p.playStaticSound("minecraft:block.note.pling", 1, 1.4);
}
```

```cozum
function bildir(p, yazi, perde)
{
    p.send("§8[§6Sunucu§8] §f" + yazi);
    p.playStaticSound("minecraft:block.note.pling", 1, perde);
}

function main(c)
{
    var p = c.getSubject();

    bildir(p, "Hoş geldin!", 1);
    bildir(p, "Bugün çift deneyim var.", 1.2);
    bildir(p, "Etkinlik saat 20'de.", 1.4);
}
```

```ipucu
Değişen iki şey var: yazı ve perde. Fonksiyonun içinde `send` ve `playStaticSound` birer kez geçer.
```

```denetim
dene("Davranış aynı", function (d) {
  d.calistir(); d.olsun(d.sohbet().length === 3 && d.gordu("[sunucu] hos geldin!") && d.gordu("[sunucu] etkinlik saat 20'de."), "Üç mesaj da aynı başlıkla gelmeli. Gelen: " + d.sohbet().map(duz).join(" | "));
  d.olsun(d.olay("ses").map(function (e) { return e.perde; }).join() === "1,1.2,1.4", "Seslerin perdesi 1, 1.2, 1.4 olmalı.");
});
dene("Tekrar bitti", function (d, kod) { d.olsun(kod.cagri("bildir") === 3, "bildir " + kod.cagri("bildir") + " kez çağrılıyor, 3 olmalı."); d.olsun(kod.cagri("send") === 1 && kod.cagri("playStaticSound") === 1, "send ve playStaticSound kodda yalnız birer kez geçmeli."); });
```

## Son

- Evet hayır fonksiyonu soru gibi adlandırılır: `alabilirMi`.
- Sorunu yazı olarak veren fonksiyon, iç içe `if` merdivenini düzleştirir.
- Üçüncü kez kopyaladığın an fonksiyon zamanı gelmiştir.

Yeniden düzenlerken tek kural: küçük bir adım at, dene, sonra bir adım daha. Düzenlerken yeni özellik ekleme; bozulursa hangisinin bozduğunu bilemezsin.
