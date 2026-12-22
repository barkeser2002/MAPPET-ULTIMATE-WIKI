# Tekrar: for döngüsü ve diziler
slug: tekrar-ve-diziler
seviye: kolay
bolum: Kodun dili
sure: 4
simge: hopper
ozet: Bir satırı yüz kez yazmadan yüz kez çalıştır. Listelerden sırayla ve rastgele seç.
hedef: Bir işi istediğin sayıda tekrarlatacak, bir listeyi baştan sona gezecek ve listeden rastgele ödül vereceksin.

Bilgisayarın en iyi yaptığı şey, sıkılmadan tekrarlamaktır. Bu derste iki araç öğreneceksin: işi tekrarlayan **döngü** ve çok sayıda şeyi tek kutuda tutan **dizi**.

## Birden beşe kadar say
bravo: Tek satır yazdın, beş mesaj gitti.

```javascript
for (var i = 1; i <= 3; i++)
{
    p.send("Tur " + i);
}
```

Parantezin içinde noktalı virgülle ayrılmış üç bölüm var:

| Bölüm | Anlamı |
| --- | --- |
| `var i = 1` | Nereden başla. |
| `i <= 3` | Bu doğru oldukça devam et. |
| `i++` | Her turdan sonra `i`'yi bir artır. |

```gorev
Sohbete 1'den 5'e kadar sayıları, her birini ayrı mesaj olarak yaz. Tek bir `p.send` satırı yeter.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    for (var i = 1; i <= 2; i++)
    {
        p.send("" + i);
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    for (var i = 1; i <= 5; i++)
    {
        p.send("" + i);
    }
}
```

```ipucu
Döngü şu anda 2'de duruyor. "Bu doğru oldukça devam et" bölümünü değiştir.
```

```denetim
dene("Sohbette 1, 2, 3, 4, 5 var", function (d) {
  d.calistir();
  var l = d.sohbet().map(function (m) { return (duz(m).match(/\d+/) || [""])[0]; }).join(", ");
  d.olsun(l === "1, 2, 3, 4, 5", "Sohbete gelen sayılar: " + (l || "hiçbiri") + ".");
});
dene("Döngü kullanılıyor", function (d, kod) { d.olsun(kod.dongu() > 0, "Mesajları tek tek yazmak yerine for döngüsü kullan."); });
```

## Geri sayım
bravo: i-- her turda bir azaltır.

Döngü geriye de gidebilir: yüksekten başlat, `i--` ile azalt.

**Dikkat:** Koşul hiç yanlış olmazsa döngü sonsuza kadar döner. Oyunda bu, **sunucunun donması** demektir. Bu sayfada seni durduran bir koruma var, oyunda yok.

```gorev
10'dan 1'e kadar geri say. Döngü bitince, bir kez, `Başla!` yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    for (var i = 10; i <= 10; i++)
    {
        p.send("" + i);
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    for (var i = 10; i >= 1; i--)
    {
        p.send("" + i);
    }

    p.send("Başla!");
}
```

```ipucu
Üç bölüm: 10'dan başla; i, 1'den büyük ya da eşit oldukça; i'yi bir azalt.
```

```ipucu
`Başla!` satırı döngünün **dışında**, kapanan `}` işaretinden sonra olmalı. İçeride olursa on kez yazar.
```

```denetim
dene("10'dan 1'e sırayla sayıyor", function (d) {
  d.calistir();
  var l = d.sohbet().map(function (m) { return (duz(m).match(/\d+/) || [""])[0]; }).filter(Boolean).join(" ");
  d.olsun(l === "10 9 8 7 6 5 4 3 2 1", "Sohbete gelen sayılar: " + (l || "hiçbiri") + ".");
});
dene("Sonda bir kez \"Başla!\" yazıyor", function (d) {
  d.calistir();
  var n = d.sohbet().filter(function (m) { return sade(m).indexOf("basla") >= 0; }).length;
  d.olsun(n > 0, "\"Başla!\" yazmadı.");
  d.olsun(n === 1, "\"Başla!\" " + n + " kez yazdı. Satırı döngünün dışına al.");
  d.olsun(sade(d.sonMesaj()).indexOf("basla") >= 0, "\"Başla!\" en sonda olmalı.");
});
```

## Dizi: numaralı raflar
bravo: Listeye beşinci ödülü eklesen de döngüye dokunman gerekmez.

**Dizi**, içinde sıralı birçok değer olan bir kutudur. Köşeli parantezle yazılır:

```javascript
var MEYVELER = ["elma", "armut", "kiraz"];

MEYVELER[0]        // "elma": sayma SIFIRDAN başlar
MEYVELER[2]        // "kiraz"
MEYVELER.length    // 3: kaç tane var
```

Üç eleman varsa sıralar 0, 1, 2'dir. Bu yüzden döngü `i = 0`'dan başlar ve `i < MEYVELER.length` oldukça sürer.

```gorev
`ODULLER` listesini numaralı yaz: `1. elma`, `2. ekmek` ... Listeye sonradan yeni bir şey eklenirse o da yazılsın.
```

```baslangic
var ODULLER = ["elma", "ekmek", "kurabiye", "elmas"];

function main(c)
{
    var p = c.getSubject();

    p.send("1. " + ODULLER[0]);
}
```

```cozum
var ODULLER = ["elma", "ekmek", "kurabiye", "elmas"];

function main(c)
{
    var p = c.getSubject();

    for (var i = 0; i < ODULLER.length; i++)
    {
        p.send((i + 1) + ". " + ODULLER[i]);
    }
}
```

```ipucu
Döngünün başı: `for (var i = 0; i < ODULLER.length; i++)`
```

```ipucu
`ODULLER[i]` sıradaki ödül. Oyuncuya göstereceğin numara ise `i` değil `(i + 1)`.
```

```denetim
dene("Dört ödül numarasıyla yazıyor", function (d) {
  d.calistir();
  var l = d.sohbet().map(sade);
  d.olsun(l.length === 4, "Sohbete " + l.length + " mesaj geldi, 4 olmalıydı.");
  ["elma", "ekmek", "kurabiye", "elmas"].forEach(function (ad, i) {
    d.olsun(l[i].indexOf(ad) >= 0, (i + 1) + ". mesaj \"" + l[i] + "\", içinde \"" + ad + "\" olmalıydı.");
    d.olsun(l[i].indexOf(String(i + 1)) === 0, (i + 1) + ". mesaj \"" + l[i] + "\". Numara 1'den başlasın: (i + 1)");
  });
});
dene("Döngü listenin uzunluğuna bakıyor", function (d, kod) {
  d.olsun(kod.dongu() > 0, "for döngüsü kullan.");
  d.olsun(/ODULLER\s*\.\s*(length|forEach)/.test(kod.temiz), "4 yazmak yerine ODULLER.length kullan; liste büyüyünce kendiliğinden uyar.");
});
```

```yanlis
var ODULLER = ["elma", "ekmek", "kurabiye", "elmas"];

function main(c)
{
    var p = c.getSubject();

    for (var i = 0; i <= ODULLER.length; i++)
    {
        p.send((i + 1) + ". " + ODULLER[i]);
    }
}
```

## Rastgele ödül
bravo: Her çalıştırmada başka bir eşya. Şans kutusunun kalbi bu satır.

`Math.random()` her seferinde 0 ile 1 arasında bir sayı verir: 0.27, 0.91... Dizinin uzunluğuyla çarpıp aşağı yuvarlarsan geçerli bir sıra elde edersin:

```javascript
var sira = Math.floor(Math.random() * LISTE.length);
```

Eşya vermek için önce eşyayı yaratırız: `mappet.createItem("kimlik", adet)`. Sonra `p.giveItem(...)` ile veririz.

```gorev
Oyuncuya listeden **rastgele bir** ödül ver. Birkaç kez çalıştır, envanter çubuğunun nasıl dolduğuna bak.
```

```baslangic
var ODULLER = ["minecraft:apple", "minecraft:bread", "minecraft:cookie", "minecraft:diamond"];

function main(c)
{
    var p = c.getSubject();
    var sira = 0;

    p.giveItem(mappet.createItem(ODULLER[sira], 1));
}
```

```cozum
var ODULLER = ["minecraft:apple", "minecraft:bread", "minecraft:cookie", "minecraft:diamond"];

function main(c)
{
    var p = c.getSubject();
    var sira = Math.floor(Math.random() * ODULLER.length);

    p.giveItem(mappet.createItem(ODULLER[sira], 1));
}
```

```ipucu
Yalnızca `var sira = 0;` satırı değişecek. Yukarıdaki kalıpta `LISTE` yerine kendi listenin adını yaz.
```

```denetim
dene("Tam bir eşya veriyor", function (d) {
  d.calistir();
  d.olsun(d.esya() === 1, "Oyuncuya " + d.esya() + " eşya verildi, 1 olmalıydı.");
});
dene("Listedeki dört ödül de çıkabiliyor", function (d) {
  [[0.01, "apple", "elma"], [0.3, "bread", "ekmek"], [0.6, "cookie", "kurabiye"], [0.99, "diamond", "elmas"]].forEach(function (s) {
    var once = d.esya(s[1]);
    d.sans(s[0]); d.calistir();
    d.olsun(d.esya(s[1]) === once + 1, "Şans sayısı " + s[0] + " gelince " + s[2] + " çıkmalıydı. Math.random() ile listenin uzunluğunu çarpıp Math.floor ile yuvarla.");
  });
});
```

```yanlis
var ODULLER = ["minecraft:apple", "minecraft:bread", "minecraft:cookie", "minecraft:diamond"];

function main(c)
{
    var p = c.getSubject();
    var sira = Math.round(Math.random() * ODULLER.length);

    p.giveItem(mappet.createItem(ODULLER[sira], 1));
}
```

## Sunucudaki herkes
bravo: Duyuru, toplu ödül, etkinlik: hepsi bu döngüyle yapılır.
ortam: {"oyuncular": ["Ece", "Kaan"]}

Bazı listeleri oyun verir. `c.getServer().getAllPlayers()` sunucudaki oyuncuların listesidir. Bu liste senin yazdığın dizilerden biraz farklıdır: uzunluğu `size()`, elemanı `get(i)` ile alınır.

```javascript
var hepsi = c.getServer().getAllPlayers();

hepsi.size()     // kaç kişi
hepsi.get(0)     // ilk oyuncu
```

Bu adımda sahnede iki oyuncu daha var: Ece ve Kaan.

```gorev
Sunucudaki **herkese** kendi adıyla selam gönder. Ece `Selam Ece`, Kaan `Selam Kaan` görmeli.
```

```baslangic
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    // hepsi listesini gez
}
```

```cozum
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var o = hepsi.get(i);

        o.send("Selam " + o.getName());
    }
}
```

```ipucu
Dizideki döngünün aynısı; `ODULLER.length` yerine `hepsi.size()`, `ODULLER[i]` yerine `hepsi.get(i)`.
```

```ipucu
Döngünün içinde önce oyuncuyu kutuya koy: `var o = hepsi.get(i);` Sonra `o.send(...)`.
```

```denetim
dene("Ece kendi adıyla selam alıyor", function (d) {
  d.calistir();
  var ece = d.ortam.oyuncular[1];
  d.olsun(d.sohbet(ece).length > 0, "Ece'ye hiç mesaj gitmedi.");
  d.olsun(d.gordu("ece", ece), "Ece'ye giden mesaj: \"" + d.sonMesaj(ece) + "\". Kendi adı geçmiyor.");
}, { oyuncular: ["Ece", "Kaan"] });
dene("Herkes yalnızca bir mesaj alıyor", function (d) {
  d.calistir();
  d.ortam.oyuncular.forEach(function (p) {
    d.olsun(d.sohbet(p).length === 1, p.getName() + " " + d.sohbet(p).length + " mesaj aldı, 1 olmalıydı.");
    d.olsun(d.gordu(p.getName(), p), p.getName() + " kendi adını görmedi: \"" + d.sonMesaj(p) + "\"");
  });
}, { oyuncular: ["Ece", "Kaan", "Deniz"] });
dene("Sunucuda tek kişi varken de çalışıyor", function (d) {
  d.calistir();
  d.olsun(d.sohbet().length === 1, "Tek oyuncu varken " + d.sohbet().length + " mesaj gitti.");
}, { oyuncular: [] });
```

## Son

- `for (başla; doğru oldukça; her turdan sonra)` işi tekrarlar.
- Dizi sıfırdan sayılır; son elemanın sırası `length - 1`'dir.
- `Math.floor(Math.random() * LISTE.length)` rastgele sıra verir.
- Oyunun verdiği listelerde `size()` ve `get(i)` kullanılır.

Kodun dilini bitirdin. Bundan sonrası oyuna bağlamak.
