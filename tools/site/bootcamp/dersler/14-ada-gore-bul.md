# Ada göre bul
slug: ada-gore-bul
seviye: orta
bolum: Veriyi düzenle
sure: 5
simge: enchanted_book
ozet: Nesneyi sözlük gibi kullan: adını ver, kaydını al. Olmayan adı yakala.
hedef: On tane if yazmadan, verilen ada göre doğru kaydı bulacaksın.

Bir market düşün: elma 2 seviye, ekmek 3, elmas 20. Kolay seviyenin bilgisiyle şöyle yazardın:

```javascript
if (ad === "elma") fiyat = 2;
if (ad === "ekmek") fiyat = 3;
if (ad === "elmas") fiyat = 20;
```

Kırk eşya, kırk satır. Oysa bu zaten bir tablodur. Eksik olan tek şey tabloya **elindeki adla** sormak:

```javascript
var FIYAT = { elma: 2, ekmek: 3, elmas: 20 };

var ad = "ekmek";
var fiyat = FIYAT[ad];      // 3
```

Nokta ile köşeli parantezin farkı tek cümledir: adı **kod yazarken** biliyorsan nokta (`FIYAT.elma`), ad **bir kutudaysa** köşeli parantez (`FIYAT[ad]`).

## Fiyatı tablodan bul
bravo: Yeni eşya eklemek artık tek satır; koda dokunmuyorsun.

`fiyatiBul` şu an üç `if` ile çalışıyor ve altın unutulmuş.

```gorev
`fiyatiBul` fonksiyonunu tek satıra indir: cevabı `FIYAT` tablosundan köşeli parantezle al. Tabloya `altin: 8` ekle.
```

```baslangic
var FIYAT = {
    elma: 2,
    ekmek: 3,
    elmas: 20
};

function fiyatiBul(ad)
{
    if (ad === "elma") return 2;
    if (ad === "ekmek") return 3;
    if (ad === "elmas") return 20;
}

function main(c)
{
    var p = c.getSubject();

    p.send("Elma: " + fiyatiBul("elma"));
    p.send("Altın: " + fiyatiBul("altin"));
}
```

```cozum
var FIYAT = {
    elma: 2,
    ekmek: 3,
    elmas: 20,
    altin: 8
};

function fiyatiBul(ad)
{
    return FIYAT[ad];
}

function main(c)
{
    var p = c.getSubject();

    p.send("Elma: " + fiyatiBul("elma"));
    p.send("Altın: " + fiyatiBul("altin"));
}
```

```ipucu
Fonksiyonun içinde tek satır kalacak: `return FIYAT[ad];`
```

```ipucu
`FIYAT.ad` yazarsan tabloda harfi harfine "ad" adlı satırı arar ve bulamaz.
```

```yanlis
var FIYAT = {
    elma: 2,
    ekmek: 3,
    elmas: 20,
    altin: 8
};

function fiyatiBul(ad)
{
    return FIYAT.ad;
}

function main(c)
{
    c.getSubject().send("Elma: " + fiyatiBul("elma"));
}
```

```denetim
dene("Dört fiyat da doğru", function (d) {
  var l = { elma: 2, ekmek: 3, elmas: 20, altin: 8 };
  for (var a in l) { var f = d.fonk("fiyatiBul", a); d.olsun(f === l[a], "fiyatiBul(\"" + a + "\") cevabı " + f + " oldu, " + l[a] + " olmalıydı."); }
});
dene("Cevap tablodan geliyor", function (d, kod) {
  d.olsun(/FIYAT\s*\[\s*ad\s*\]/.test(kod.temiz), "FIYAT[ad] kullanılmamış. Köşeli parantezin içine tırnaksız ad yaz.");
  d.olsun(kod.say("IfStatement") === 0, "Hâlâ if var. Tablo varken gerek yok.");
});
```

## Tabloda olmayan ad
bravo: Olmayan kaydı en başta yakaladın. Sonraki satırlar artık rahat.

Tabloda olmayan bir ad sorarsan hata çıkmaz, cevap **undefined** olur: "burada hiçbir şey yok". Tehlike bir sonraki satırdadır:

```javascript
var urun = MARKET["uzay gemisi"];   // undefined
p.send(urun.ad);                    // Cannot read property "ad" from undefined
```

Bu yüzden aramadan sonra tek satırlık bekçi gelir: `if (!urun) { ... return; }`

Tablonun değeri de tablo olabilir. Aşağıda her ürünün üç bilgisi var: görünen adı, eşya kimliği, fiyatı.

```gorev
`urunAl(p, ad)` olmayan bir üründe hata veriyor. Ürün yoksa `Böyle bir ürün yok: ...` yazıp bitirsin (üç noktanın yerine sorulan ad gelsin).
```

```baslangic
var MARKET = {
    elma: { ad: "Elma", id: "minecraft:apple", fiyat: 2 },
    ekmek: { ad: "Ekmek", id: "minecraft:bread", fiyat: 3 },
    elmas: { ad: "Elmas", id: "minecraft:diamond", fiyat: 20 }
};

function urunAl(p, ad)
{
    var urun = MARKET[ad];

    p.giveItem(mappet.createItem(urun.id, 1));
    p.send("§a" + urun.ad + " aldın, fiyatı " + urun.fiyat + ".");
}

function main(c)
{
    var p = c.getSubject();

    urunAl(p, "elma");
    urunAl(p, "uzay gemisi");
}
```

```cozum
var MARKET = {
    elma: { ad: "Elma", id: "minecraft:apple", fiyat: 2 },
    ekmek: { ad: "Ekmek", id: "minecraft:bread", fiyat: 3 },
    elmas: { ad: "Elmas", id: "minecraft:diamond", fiyat: 20 }
};

function urunAl(p, ad)
{
    var urun = MARKET[ad];

    if (!urun)
    {
        p.send("§cBöyle bir ürün yok: " + ad);
        return;
    }

    p.giveItem(mappet.createItem(urun.id, 1));
    p.send("§a" + urun.ad + " aldın, fiyatı " + urun.fiyat + ".");
}

function main(c)
{
    var p = c.getSubject();

    urunAl(p, "elma");
    urunAl(p, "uzay gemisi");
}
```

```ipucu
Bekçi, `urun` kutusu dolduktan hemen sonra ve ilk kullanıldığı yerden önce durur.
```

```denetim
dene("Var olan ürün veriliyor", function (d) {
  d.fonk("urunAl", d.oyuncu, "ekmek");
  d.olsun(d.esya("bread") === 1, "urunAl(p, \"ekmek\") ekmek vermedi.");
});
dene("Olmayan ürün hata vermiyor", function (d) {
  d.fonk("urunAl", d.oyuncu, "kilic");
  d.olsun(d.esya() === 0, "Olmayan ürün için eşya verildi.");
  d.olsun(d.gordu(/yok.*kilic/), "Mesajda hem \"yok\" hem sorulan ad geçmeli. Gelen: \"" + d.sonMesaj() + "\"");
});
```

## Bütün ürünleri listele
bravo: for in her tabloda çalışır. Menü, yardım listesi, fiyat tablosu hep böyle basılır.

Dizide `i` ile geziyordun. Nesnede sıra numarası yok, **adlar** var. Onları `for in` gezer:

```javascript
for (var ad in MARKET)
{
    var urun = MARKET[ad];      // ad: "elma", sonra "ekmek", sonra "elmas"
}
```

`for in` her turda **adı** verir, kaydın kendisini değil. Kaydı köşeli parantezle sen alırsın.

```gorev
Her ürün için bir satır yaz: `Elma: 2 seviye` biçiminde, görünen adı ve fiyatıyla.
```

```baslangic
var MARKET = {
    elma: { ad: "Elma", fiyat: 2 },
    ekmek: { ad: "Ekmek", fiyat: 3 },
    elmas: { ad: "Elmas", fiyat: 20 }
};

function main(c)
{
    var p = c.getSubject();

    p.send("§6Market");

    for (var ad in MARKET)
    {
        p.send(ad);
    }
}
```

```cozum
var MARKET = {
    elma: { ad: "Elma", fiyat: 2 },
    ekmek: { ad: "Ekmek", fiyat: 3 },
    elmas: { ad: "Elmas", fiyat: 20 }
};

function main(c)
{
    var p = c.getSubject();

    p.send("§6Market");

    for (var ad in MARKET)
    {
        var urun = MARKET[ad];

        p.send("§e" + urun.ad + ": §f" + urun.fiyat + " seviye");
    }
}
```

```ipucu
Döngünün içinde önce kaydı al: `var urun = MARKET[ad];`
```

```ipucu
Sonra parçaları birleştir: `urun.ad + ": " + urun.fiyat + " seviye"`
```

```denetim
dene("Üç ürün de yazıyor", function (d) {
  d.calistir();
  ["Elma: 2 seviye", "Ekmek: 3 seviye", "Elmas: 20 seviye"].forEach(function (s) { d.olsun(d.gordu(s), "\"" + s + "\" satırı yok. Son satır: \"" + d.sonMesaj() + "\""); });
});
dene("Tabloyu for in geziyor", function (d, kod) { d.olsun(kod.say("ForInStatement") > 0, "for (var ad in MARKET) döngüsü yok."); });
```

## Son

- Ad kutudaysa `TABLO[ad]`, adı sen yazıyorsan `TABLO.ad`.
- Olmayan ad `undefined` verir; hemen ardından `if (!kayit) return;`
- `for (var ad in TABLO)` adları gezer, kaydı `TABLO[ad]` ile alırsın.

Uzun bir `if` zinciri gördüğünde kendine sor: "bu aslında bir tablo mu?" Çoğu zaman öyledir.
