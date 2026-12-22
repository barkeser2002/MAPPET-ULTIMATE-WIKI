# Hatırlama: state defteri
slug: hatirlama
seviye: kolay
bolum: Oyuna bağla
sure: 4
simge: writable_book
ozet: Script bitince kutular silinir. Puanı, görevi, alınan ödülü state defterine yaz.
hedef: Oyuncu çıkıp girse de unutulmayan puan tutacak ve bir kerelik ödül vereceksin.

`var` ile açtığın kutu, script bitince yok olur. Script her çalıştığında sıfırdan başlar. Oyuncunun puanını tutmak için bu yetmez.

Mappet'te her oyuncunun kalıcı bir **defteri** vardır: `p.getStates()`. Oraya yazılan şey oyuncu çıksa da, sunucu kapanıp açılsa da durur.

## Puanı deftere yaz
bravo: Üst üste çalıştırınca puan artıyor, çünkü artık defterden okunuyor.
ortam: {"defterGoster": true}

Önce çalıştır, sonra bir daha çalıştır. Puan hep 10: kutu her seferinde sıfırdan açılıyor.

Defterle konuşan iki emir:

```javascript
var defter = p.getStates();

defter.getNumber("para")         // oku: hiç yazılmadıysa 0
defter.setNumber("para", 50)     // yaz
```

Tırnağın içindeki, sayfanın adıdır. Okurken ve yazarken **aynı** adı kullan. Oyunun altında defterin içini göreceksin.

```gorev
Puan deftere `ders_puan` adıyla yazılsın. Script her çalıştığında 10 artsın: 10, 20, 30...
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var puan = 0;

    puan = puan + 10;

    p.send("§aPuanın: §f" + puan);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();
    var puan = defter.getNumber("ders_puan");

    puan = puan + 10;

    defter.setNumber("ders_puan", puan);
    p.send("§aPuanın: §f" + puan);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var puan = p.getStates().add("ders_puan", 10);

    p.send("§aPuanın: §f" + puan);
}
```

```ipucu
Üç adım: defterden oku, 10 ekle, deftere geri yaz. Üçüncüsü unutulursa hiçbir şey değişmez.
```

```ipucu
`var puan = 0;` yerine `var puan = p.getStates().getNumber("ders_puan");` yaz. Toplamadan sonra `p.getStates().setNumber("ders_puan", puan);` ekle.
```

```denetim
dene("Üç kez çalışınca 10, 20, 30 yazıyor", function (d) {
  d.calistir(); d.calistir(); d.calistir();
  var l = d.sohbet().map(function (m) { return (duz(m).match(/\d+/) || [""])[0]; }).join(", ");
  d.olsun(l === "10, 20, 30", "Üç çalıştırmada yazan puanlar: " + (l || "hiçbiri") + ".");
});
dene("Defterde ders_puan yazılı", function (d) {
  d.calistir();
  var s = d.ben.defter.getNumber("ders_puan");
  d.olsun(d.ben.defter.has("ders_puan"), "Defterde ders_puan adında bir sayfa yok. setNumber ile yaz, adını harfi harfine aynı tut.");
  d.olsun(s === 10, "Bir çalıştırmadan sonra defterde " + s + " yazıyor, 10 olmalıydı.");
});
dene("Eski puanın üstüne ekliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/50$/), "Defterinde 40 yazan oyuncu \"" + d.sonMesaj() + "\" gördü.");
}, { defter: { ders_puan: 40 } });
```

## Bir kerelik hediye
bravo: "Daha önce aldı mı" sorusu, sunucudaki hileyi önleyen en basit satırdır.
ortam: {"defterGoster": true}

`defter.has("sayfa")` "bu sayfa var mı" diye sorar. Bir kerelik ödül bununla yapılır:

1. Sayfa varsa: "Bunu daha önce aldın" de ve bitir.
2. Yoksa: sayfayı yaz, ödülü ver.

Yandaki script her çalıştığında pasta veriyor. Oyuncular bunu çok sever, sen sevmezsin.

```gorev
Pasta her oyuncuya **bir kez** verilsin. İkinci denemede pasta yerine `Bunu daha önce aldın.` yazsın. Sayfanın adı `pasta_aldi` olsun.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();

    p.giveItem(mappet.createItem("minecraft:cake", 1));
    p.send("§dAfiyet olsun!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();

    if (defter.has("pasta_aldi"))
    {
        p.send("§cBunu daha önce aldın.");
        return;
    }

    defter.setNumber("pasta_aldi", 1);

    p.giveItem(mappet.createItem("minecraft:cake", 1));
    p.send("§dAfiyet olsun!");
}
```

```ipucu
Pastayı veren satırın **üstüne** bir `if (defter.has("pasta_aldi"))` bloğu koy; içinde mesaj ve `return` olsun.
```

```ipucu
`if` bloğundan sonra `defter.setNumber("pasta_aldi", 1);` yazmayı unutma. Yoksa sayfa hiç oluşmaz.
```

```denetim
dene("İlk seferde pasta veriyor", function (d) {
  d.calistir();
  d.olsun(d.esya("cake") === 1, "İlk çalıştırmada " + d.esya("cake") + " pasta verildi.");
});
dene("İkinci seferde pasta vermiyor", function (d) {
  d.calistir(); d.temizle(); d.calistir();
  d.olsun(d.esya("cake") === 1, "İki çalıştırmadan sonra oyuncuda " + d.esya("cake") + " pasta var.");
  d.olsun(d.gordu("daha once ald"), "İkinci seferde \"Bunu daha önce aldın.\" yazmalı. Yazan: \"" + d.sonMesaj() + "\"");
});
dene("Başka bir oyuncu kendi pastasını alabiliyor", function (d) {
  d.calistir();
  var ece = d.baskasi("Ece");
  d.ortam.tetikle("main", ece);
  d.olsun(d.gordu("afiyet", ece), "Ece ilk kez istedi ama pasta alamadı. Defter p.getStates() olmalı, sunucununki değil.");
});
```

## Ortak defter
bravo: Oyuncunun defteri kişisel, sunucununki ortaktır.
ortam: {"defterGoster": true, "oyuncular": ["Ece"]}

Sunucunun da bir defteri vardır, herkes için ortaktır: `c.getServer().getStates()`. Toplam bağış, açılan kapı, etkinlik durumu oraya yazılır.

Sayıya ekleme yapmak o kadar sık gerekir ki tek satırlık bir yolu vardır:

```javascript
var yeni = defter.add("sayfa", 1);   // 1 ekler, yeni değeri cevap verir
```

```gorev
Sunucunun defterinde `ders_toplam` sayfasını her çalıştırmada 1 artır ve `Bu buton toplam 3 kez kullanıldı` biçiminde yaz. Kim çalıştırırsa çalıştırsın sayı ortak artsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();
    var toplam = 0;

    p.send("§7Bu buton toplam §f" + toplam + " §7kez kullanıldı");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var defter = c.getServer().getStates();
    var toplam = defter.add("ders_toplam", 1);

    p.send("§7Bu buton toplam §f" + toplam + " §7kez kullanıldı");
}
```

```ipucu
İki satır değişecek: `defter` kutusuna sunucunun defterini koy, `toplam` kutusuna `add` cevabını koy.
```

```denetim
dene("İki kez çalışınca 1, sonra 2 yazıyor", function (d) {
  d.calistir(); d.olsun(d.gordu(/toplam 1 kez/), "İlk çalıştırmada \"" + d.sonMesaj() + "\" yazdı.");
  d.calistir(); d.olsun(d.gordu(/toplam 2 kez/), "İkinci çalıştırmada \"" + d.sonMesaj() + "\" yazdı.");
});
dene("Sayı oyuncular arasında ortak", function (d) {
  var ece = d.baskasi("Ece");
  d.calistir(); d.ortam.tetikle("main", ece);
  d.olsun(d.gordu(/toplam 2 kez/, ece), "Sen bir kez, Ece bir kez kullandı; Ece \"" + d.sonMesaj(ece) + "\" gördü. Defteri c.getServer().getStates() ile al.");
});
dene("Sayfanın adı ders_toplam", function (d) {
  d.calistir();
  d.olsun(d.ortam.defter.has("ders_toplam"), "Sunucunun defterinde ders_toplam sayfası yok.");
});
```

## Kendini sına
Aşağıdakilerden hangisi için **state** gerekir?

```secenek
- [ ] Oyuncunun adını bir kez mesajın içinde kullanmak :: Bunun için var yeter; script bitince unutulması sorun değil.
- [x] Oyuncunun kaç zombi öldürdüğünü saymak :: Doğru. Her zombide script yeniden çalışır; sayı iki çalışma arasında bir yerde durmalı.
- [ ] 2 ile 3'ü toplamak :: Hesap script içinde başlar ve biter, saklamaya gerek yok.
```

## Son

- `var` script bitince unutur, state unutmaz.
- Oku, değiştir, **geri yaz**.
- `has` bir kerelik ödülün anahtarıdır.
- Kişisel defter `p.getStates()`, ortak defter `c.getServer().getStates()`.

Sayfa adlarına kendi önekini koy: `ders_puan` gibi. Başka bir script `puan` adını kullanıyorsa karışmaz. Hepsi: [state kopya kâğıdı](kopya-kagidi/state.md).
