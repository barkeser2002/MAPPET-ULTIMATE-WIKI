# Kendini kuran döngü
slug: kendini-kuran-dongu
seviye: orta
bolum: Tekrarlayan işler
sure: 5
simge: redstone
ozet: Saniyede bir çalışan ve işi bitince duran bir döngü. Geri sayım, süre, zamanla iyileşme.
hedef: Zamana yayılan bir tekrarı kurmayı ve en önemlisi durdurmayı öğreneceksin.

`for` döngüsü bir anda biter: 10 kez dönse de hepsi aynı tick içindedir. Ekranda "5, 4, 3, 2, 1" görmek istiyorsan her adımın arasında bir saniye olmalı.

Fikir şu: fonksiyon işini yapar, sonra **kendini ileri bir zamana kurar**. Çalar saatin sabah çalınca yarını kurması gibi.

```javascript
function adim(c)
{
    // işini yap
    c.scheduleScript(20, adim);     // sonra kendini kur
}
```

`adim` yazdık, `adim()` değil: fonksiyonu şimdi çağırmıyoruz, zamanlayıcıya **veriyoruz**.

## Geri sayım
bravo: Beş saniye, beş çalışma, tek fonksiyon.

Her adım bir sonrakine "kaç kaldı" bilgisini vermeli. Bunun için kurulan iş, `kalan - 1` ile çağıran küçük bir fonksiyon olur:

```javascript
c.scheduleScript(20, function (c2) { say(c2, kalan - 1); });
```

Döngünün **bitiş şartı** en üstte durur: kalan 0 ise yaz ve kendini **kurmadan** bitir.

```gorev
Ekranda sırayla 3, 2, 1 ve `Başla!` çıksın. Şu an yalnızca 3 çıkıyor.
```

```baslangic
function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.sendTitle("§aBaşla!");
        return;
    }

    p.sendTitle("§e" + kalan);
}

function main(c)
{
    say(c, 3);
}
```

```cozum
function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.sendTitle("§aBaşla!");
        return;
    }

    p.sendTitle("§e" + kalan);

    c.scheduleScript(20, function (c2)
    {
        say(c2, kalan - 1);
    });
}

function main(c)
{
    say(c, 3);
}
```

```ipucu
Başlığı gösterdikten sonra, fonksiyonun en altında `c.scheduleScript(...)` ile kendini bir eksiğiyle yeniden kur.
```

```yanlis
function say(c, kalan)
{
    c.getSubject().sendTitle("" + kalan);
    c.scheduleScript(20, function (c2) { say(c2, kalan - 1); });
}

function main(c) { say(c, 3); }
```

```denetim
dene("3, 2, 1, Başla sırası", function (d) {
  d.calistir(); d.bekle(90); var l = d.baslik().map(duz).map(sade);
  d.olsun(l.join(" ").indexOf("3 2 1 basla") === 0, "Çıkan başlıklar: " + (l.join(", ") || "hiçbiri"));
});
dene("Aralar bir saniye", function (d) {
  d.calistir(); d.bekle(10); d.olsun(d.baslik().length === 1, "Yarım saniyede " + d.baslik().length + " başlık çıktı, 1 olmalıydı."); d.bekle(15); d.olsun(d.baslik().length === 2, "25 tick sonra " + d.baslik().length + " başlık çıkmıştı, 2 olmalıydı.");
});
dene("Sayım bitince duruyor", function (d) { d.calistir(); d.bekle(200); d.olsun(d.baslik().length === 4, "10 saniyede " + d.baslik().length + " başlık çıktı. Başla dedikten sonra durmalı, toplam 4 olmalı."); });
```

## 19 kuralı
bravo: Bir saniye artık gerçekten bir saniye.

Mappet'in az bilinen bir huyu: zamanlanmış bir işin **içinden** kurduğun iş bir tick **geç** çalışır. Yani döngünün içinde 20 yazarsan 21 tick beklersin.

Üç saniyelik sayımda fark edilmez. 60 saniyelik bir dayanma süresinde ise 3 saniye kayar. Tam bir saniye için:

- `main` içinden ilk kuruş: **20**
- Döngünün içinden her kuruş: **19**

Her tick çalışması gereken bir döngüde bu yüzden `1` değil **`0`** yazılır.

```gorev
Bu sayaç 100 saniyede 5 saniye geri kalıyor. Döngünün içindeki süreyi düzelt.
```

```baslangic
function say(c, saniye)
{
    c.getSubject().sendActionBar("§e" + saniye + " saniye");

    if (saniye === 100) return;

    c.scheduleScript(20, function (c2)
    {
        say(c2, saniye + 1);
    });
}

function main(c)
{
    c.scheduleScript(20, function (c2)
    {
        say(c2, 1);
    });
}
```

```cozum
function say(c, saniye)
{
    c.getSubject().sendActionBar("§e" + saniye + " saniye");

    if (saniye === 100) return;

    c.scheduleScript(19, function (c2)
    {
        say(c2, saniye + 1);
    });
}

function main(c)
{
    c.scheduleScript(20, function (c2)
    {
        say(c2, 1);
    });
}
```

```ipucu
`main` içindeki 20 doğru, ona dokunma. `say` zamanlanmış bir işin içinden çalışıyor.
```

```denetim
dene("2000 tick tam 100 saniye", function (d) { d.calistir(); d.bekle(2001); d.olsun(d.aksiyon().length === 100, "2000 tick (100 saniye) sonunda sayaç " + d.aksiyon().length + " gösteriyordu."); });
dene("İlk saniye 20. tickte", function (d) { d.calistir(); d.bekle(18); d.olsun(!d.aksiyon().length, "İlk saniye erken geldi; main içindeki 20 değişmemeli."); d.bekle(4); d.olsun(d.aksiyon().length === 1, "22 tick geçti, ilk saniye yazmadı."); });
dene("Yolun ortasında da tam saat gibi", function (d) {
  d.calistir(); d.bekle(1001); var n = d.aksiyon().length;
  d.olsun(n === 50, "1000 tick (50 saniye) sonunda sayaç " + n + " gösteriyordu, 50 olmalıydı. " + (n > 50 ? "Süre fazla kısalmış." : "Süre hâlâ uzun.") + " İçerideki sayı 19 olmalı.");
});
```

## Zamanla iyileşme
ortam: {"can": 6, "tetik": "sagtik", "elde": "golden_apple", "kontrol": ["can"]}
bravo: Üç çıkış kapısı: süre bitti, can doldu, oyuncu gitti. Sağlam bir döngü böyle durur.

Döngüyü başlatmak kolay, **durdurmak** ustalık ister. Duramayan döngü sunucuda sonsuza kadar yaşar. Her döngü için üç soru sor:

1. İş ne zaman **bitmiş** olur? (süre doldu)
2. Ne zaman **gereksiz** olur? (can zaten dolu)
3. Ne zaman **imkânsız** olur? (oyuncu çıktı)

```gorev
Oyuncu 10 saniye boyunca saniyede 1 can alsın. Can dolarsa ya da oyuncu sunucuda yoksa döngü hemen bitsin.
```

```baslangic
function iyilestir(c, ad, kalan)
{
    if (kalan <= 0) return;

    var p = c.getServer().getPlayer(ad);

    // oyuncu yoksa bitir
    // canı doluysa bitir

    p.setHp(p.getHp() + 1);

    c.scheduleScript(19, function (c2)
    {
        iyilestir(c2, ad, kalan - 1);
    });
}

function main(c)
{
    var ad = String(c.getSubject().getName());

    c.scheduleScript(20, function (c2)
    {
        iyilestir(c2, ad, 10);
    });
}
```

```cozum
function iyilestir(c, ad, kalan)
{
    if (kalan <= 0) return;

    var p = c.getServer().getPlayer(ad);

    if (!p) return;
    if (p.getHp() >= p.getMaxHp()) return;

    p.setHp(p.getHp() + 1);

    c.scheduleScript(19, function (c2)
    {
        iyilestir(c2, ad, kalan - 1);
    });
}

function main(c)
{
    var ad = String(c.getSubject().getName());

    c.scheduleScript(20, function (c2)
    {
        iyilestir(c2, ad, 10);
    });
}
```

```ipucu
`getPlayer` bulamazsa `null` verir: `if (!p) return;`
```

```ipucu
Dolu can `p.getMaxHp()` kadardır. Eşit ya da büyükse bitir.
```

```denetim
dene("On saniyede 10 can", function (d) { d.calistir(); d.bekle(260); d.olsun(d.ben.can === 16, "Can 6 iken 13 saniye sonra " + d.ben.can + " oldu, 16 olmalıydı."); }, { can: 6 });
dene("Oyuncu çıkınca hata yok", function (d) { d.calistir(); d.bekle(50); d.cik(); d.bekle(100); d.olsun(!d.ortam.kuyruk.length, "Oyuncu çıktığı halde döngü sürüyor."); }, { can: 6 });
dene("Can dolunca duruyor", function (d) { d.calistir(); d.bekle(90); d.olsun(d.ben.can === 20, "Can " + d.ben.can + " oldu."); d.olsun(!d.ortam.kuyruk.length, "Can 20 olduğu halde döngü kendini kurmaya devam ediyor."); }, { can: 18 });
```

## Son

- Döngü: işini yap, kendini kur. Bitiş şartı en üstte.
- İçeriden 1 saniye **19**, her tick **0**.
- Her döngünün en az bir çıkış kapısı ve bir "oyuncu var mı" denetimi olur.

Sıradaki tehlike: oyuncu altın elmaya art arda beş kez basarsa beş döngü birden çalışır. Kural tablosu: [zamanlama kopya kâğıdı](kopya-kagidi/zamanlama.md).
