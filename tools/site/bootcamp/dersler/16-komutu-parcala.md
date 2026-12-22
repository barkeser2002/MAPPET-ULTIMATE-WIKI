# Komutu parçala
slug: komutu-parcala
seviye: orta
bolum: Sohbet komutları
sure: 5
simge: feather
ozet: Sohbete yazılan "!ver elma 3" cümlesini kelimelerine ayır ve doğru işe yönlendir.
hedef: Kendi sohbet komutunu yazacaksın: komutun adı, yanındaki bilgiler, yanlış yazımlar.

Kolay seviyede `!can` komutunu yazdın: mesaj ya **tam olarak** `!can` idi ya değildi. Gerçek komutların yanında bilgi olur: `!ver elma 3`. Bunu `===` ile yakalayamazsın.

Çözüm cümleyi **boşluklarından kesmek**:

```javascript
var parca = "!ver elma 3".split(" ");
// parca[0] = "!ver", parca[1] = "elma", parca[2] = "3"
```

`split` verdiğin işaretin geçtiği yerlerden keser ve parçaları **dizi** olarak verir. Hepsi yazıdır: buradaki "3" henüz sayı değil.

## Kelimelere ayır
ortam: {"tetik": "sohbet", "mesaj": "!selam Ece", "oyuncular": ["Ece"]}
bravo: Komutun adı parca[0], bilgisi parca[1]. Bütün komut sistemleri bununla başlar.

`!selam Ece` yazılınca herkese `Oyuncu, Ece adlı oyuncuya selam verdi.` yazsın istiyoruz.

```gorev
Mesajı boşluklarından ayır. İlk kelime `!selam` değilse bitir. Selam verilen adı ikinci kelimeden al.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message") || "");

    var parca = [mesaj];

    if (parca[0] !== "!selam") return;

    c.cancel();
    c.send("§e" + p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message") || "");

    var parca = mesaj.split(" ");

    if (parca[0] !== "!selam") return;

    c.cancel();
    c.send("§e" + p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");
}
```

```ipucu
`[mesaj]` tek elemanlı bir dizi. Yerine mesajı kesen emri yaz: `mesaj.split(" ")`
```

```denetim
dene("İkinci kelime ad oluyor", function (d) {
  var s = d.yaz("!selam Kaan");
  d.olsun(d.gordu(/kaan adli oyuncuya selam/), "!selam Kaan yazınca \"" + d.sonMesaj() + "\" yazdı.");
  d.olsun(s.iptal, "Komutun kendisi sohbette görünüyor; c.cancel() çalışmamış.");
});
dene("Başka mesajlara dokunulmuyor", function (d) {
  var s = d.yaz("selam millet");
  d.olsun(!s.iptal && !d.sohbet().length, "\"selam millet\" sıradan bir mesaj, script ona karışmamalı.");
});
```

## Dağınık yazanlar
ortam: {"tetik": "sohbet", "mesaj": "  !SELAM   Ece", "oyuncular": ["Ece"]}
bravo: trim, toLowerCase ve boşluk kuralı. Oyuncular bir daha "çalışmıyor" demeyecek.

Oyuncular `!Selam Ece` yazar ve "komut bozuk" der. Fazla boşlukları sohbette Minecraft kendisi temizler, ama aynı kodu yarın bir panele yazılan metinde kullanırsan temizleyen olmaz. Üç küçük emir ikisini de bitirir:

- `mesaj.trim()` baştaki ve sondaki boşluğu atar.
- `yazi.toLowerCase()` harfleri küçültür.
- `split(/\s+/)` tek boşluktan değil, **bir ya da daha çok** boşluktan keser. `/\s+/` bir desendir: `\s` boşluk, `+` "bir ya da daha çok" demek.

Dikkat: bütün mesajı küçültürsen oyuncu adı da küçülür. Yalnızca **komutun adını** küçült.

```gorev
`  !SELAM   Ece` da çalışsın ve mesajda ad `Ece` olarak kalsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message") || "");

    var parca = mesaj.split(" "),
        komut = parca[0];

    if (komut !== "!selam") return;

    c.cancel();
    c.send("§e" + p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message") || "");

    var parca = mesaj.trim().split(/\s+/),
        komut = parca[0].toLowerCase();

    if (komut !== "!selam") return;

    c.cancel();
    c.send("§e" + p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");
}
```

```ipucu
Emirler zincir gibi dizilir: `mesaj.trim().split(/\s+/)`. Önce temizle, sonra kes.
```

```ipucu
`komut` satırının sonuna `.toLowerCase()` ekle; `parca[1]` olduğu gibi kalsın.
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message") || "");

    var parca = mesaj.trim().toLowerCase().split(/\s+/);

    if (parca[0] !== "!selam") return;

    c.cancel();
    c.send(p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");
}
```

```denetim
dene("Büyük harf ve fazla boşluk sorun değil", function (d) {
  ["!SELAM Kaan", "  !selam Kaan", "!selam    Kaan", "!Selam Kaan  "].forEach(function (m) {
    d.temizle(); d.yaz(m);
    d.olsun(d.sohbet().some(function (s) { return duz(s).indexOf("Kaan adlı") >= 0; }), "\"" + m + "\" yazınca \"" + d.sonMesaj() + "\" yazdı. Ad Kaan olarak görünmeli.");
  });
});
dene("Başka mesajlara dokunulmuyor", function (d) {
  var s = d.yaz("bir selam verin");
  d.olsun(!s.iptal && !d.sohbet().length, "Komut olmayan mesaja karışıldı.");
});
```

## Birden çok komut
ortam: {"tetik": "sohbet", "mesaj": "!zipla", "can": 9, "kontrol": ["can"]}
bravo: Yeni komut eklemek yeni fonksiyon yazmak demek. main bir daha büyümeyecek.

Her komut için `if` yazarsan main uzar gider. Geçen dersin sözlüğü burada da işe yarar: tablonun değeri **fonksiyon** olabilir.

```javascript
var KOMUT = {
    can: function (c, p, parca) { p.send("Canın: " + p.getHp()); }
};

KOMUT["can"](c, p, parca);
```

`parca[0].slice(1)` ilk harfi (`!`) atar: `!can` yazısından `can` kalır.

```gorev
Tabloya `zipla` komutunu ekle: oyuncuyu `p.setMotion(0, 1, 0)` ile havaya fırlatsın. Tabloda olmayan komuta `Bilinmeyen komut` yazsın.
```

```baslangic
var KOMUT = {
    can: function (c, p, parca)
    {
        p.send("§cCanın: §f" + Math.floor(p.getHp()));
    }
};

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message") || "").trim().split(/\s+/);

    if (parca[0].charAt(0) !== "!") return;

    c.cancel();

    var is = KOMUT[parca[0].slice(1).toLowerCase()];

    is(c, p, parca);
}
```

```cozum
var KOMUT = {
    can: function (c, p, parca)
    {
        p.send("§cCanın: §f" + Math.floor(p.getHp()));
    },

    zipla: function (c, p, parca)
    {
        p.setMotion(0, 1, 0);
    }
};

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message") || "").trim().split(/\s+/);

    if (parca[0].charAt(0) !== "!") return;

    c.cancel();

    var is = KOMUT[parca[0].slice(1).toLowerCase()];

    if (!is)
    {
        p.send("§cBilinmeyen komut: " + parca[0]);
        return;
    }

    is(c, p, parca);
}
```

```ipucu
Tablo satırları virgülle ayrılır. `can` fonksiyonunu kapatan `}` işaretinden sonra virgül koy, sonra `zipla: function (c, p, parca) { ... }` yaz.
```

```ipucu
Olmayan komutta `is` kutusu `undefined` olur. Çağırmadan önce `if (!is)` ile yakala.
```

```denetim
dene("!can hâlâ çalışıyor", function (d) { d.yaz("!can"); d.olsun(d.gordu(/canin: 9/), "!can yazınca \"" + d.sonMesaj() + "\" yazdı."); }, { can: 9 });
dene("!zipla havaya fırlatıyor", function (d) {
  d.yaz("!zipla"); d.olsun(d.ben.vy > 0.5, "!zipla yazınca oyuncu yukarı gitmedi. p.setMotion(0, 1, 0) çalışmalı.");
});
dene("Olmayan komut söyleniyor", function (d) {
  d.yaz("!uc"); d.olsun(d.gordu("bilinmeyen komut"), "!uc yazınca \"" + d.sonMesaj() + "\" yazdı.");
});
```

## Son

- `trim`, `split(/\s+/)`, `toLowerCase`: her komutun ilk üç adımı.
- `parca[0]` komutun adı, kalanı bilgileri.
- Komutları tabloda tut, değerleri fonksiyon olsun.

Oyunda bu script `player_chat` tetikleyicisine bağlanır. Sıradaki sorun: oyuncu sayı yerine "çok" yazarsa ne olur?
