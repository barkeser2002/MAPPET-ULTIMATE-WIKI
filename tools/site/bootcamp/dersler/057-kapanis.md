# Kapanış: hatırlayan fonksiyon
slug: kapanis
seviye: zor
bolum: Temiz kod
sure: 5
simge: ender_eye
ozet: Fonksiyon doğduğu yerin kutularını hatırlar. Hem büyük kolaylık hem ünlü bir tuzak.
hedef: Kendi sayacını taşıyan fonksiyonlar yazacak ve döngüdeki var tuzağını tanıyacaksın.

Şunu fark etmeden kullanıyordun:

```javascript
function main(c)
{
    var ad = c.getSubject().getName();

    c.scheduleScript(60, function (c2) { c2.send(ad); });
}
```

Üç saniye sonra `main` çoktan bitti. Ama içerideki fonksiyon `ad` kutusunu hâlâ görüyor. Fonksiyon, **doğduğu yerdeki kutuları yanında taşır**. Buna **kapanış** (closure) denir.

## Kendi sayacı olan fonksiyon
bravo: İki sayaç, iki ayrı kutu. Dışarıdan kimse sayıyı bozamaz.

Fonksiyon döndüren fonksiyon yazabilirsin. Her çağrıda **yeni** bir kutu doğar ve dönen fonksiyon yalnız kendi kutusunu görür.

```gorev
`sayacYap()` her çağrılışında bir artan sayıyı veren bir **fonksiyon** döndürsün: ilk çağrıda 1, sonra 2, 3...
```

```baslangic
function sayacYap()
{
    var n = 0;

    return n;
}

function main(c)
{
    var p = c.getSubject(),
        vurus = sayacYap(),
        olum = sayacYap();

    vurus();
    vurus();
    p.send("Vuruş: " + vurus());
    p.send("Ölüm: " + olum());
}
```

```cozum
function sayacYap()
{
    var n = 0;

    return function ()
    {
        n++;

        return n;
    };
}

function main(c)
{
    var p = c.getSubject(),
        vurus = sayacYap(),
        olum = sayacYap();

    vurus();
    vurus();
    p.send("Vuruş: " + vurus());
    p.send("Ölüm: " + olum());
}
```

```yanlis
var n = 0;

function sayacYap()
{
    return function () { n++; return n; };
}

function main(c)
{
    var p = c.getSubject(), vurus = sayacYap(), olum = sayacYap();
    vurus(); vurus();
    p.send("Vuruş: " + vurus());
    p.send("Ölüm: " + olum());
}
```

```ipucu
`return n;` yerine bir fonksiyon döndür: `return function () { ... };` Artırma ve cevap onun içinde.
```

```denetim
dene("Sayaç artıyor", function (d) { var s = d.fonk("sayacYap"); d.olsun(typeof s === "function", "sayacYap() bir fonksiyon değil, " + s + " döndürdü."); d.olsun(s() === 1 && s() === 2 && s() === 3, "Art arda çağrılınca 1, 2, 3 vermeli."); });
dene("İki sayaç birbirine karışmıyor", function (d) { d.calistir(); d.olsun(d.gordu("vurus: 3") && d.gordu("olum: 1"), "Gelen: " + d.sohbet().map(duz).join(", ") + ". Vuruş 3, ölüm 1 olmalı. n kutusu sayacYap'ın içinde olmalı."); });
```

## Döngüdeki tuzak
bravo: Araya giren fonksiyon her turda yeni bir kutu doğurdu.

Şu kod "3, 2, 1" yazsın istiyoruz. Çalıştır ve gör: üç kez aynı şey çıkıyor.

`var i` döngü için **tek bir kutudur**. Üç fonksiyon da o kutuya bakar. Onlar çalıştığında döngü çoktan bitmiş, kutuda son değer kalmıştır.

Çözüm: her turda yeni bir kutu doğsun. Bunu bir fonksiyona vererek yaparsın; bilgi kutusu her çağrıda yenidir.

```gorev
Zamanlamayı `sonraYaz(c, tick, yazi)` adında bir fonksiyona taşı. Ekranda sırayla 3, 2, 1 çıksın.
```

```baslangic
function main(c)
{
    for (var i = 0; i < 3; i++)
    {
        c.scheduleScript(1 + i * 20, function (c2)
        {
            c2.getSubject().sendTitle("§e" + (3 - i));
        });
    }
}
```

```cozum
function sonraYaz(c, tick, yazi)
{
    c.scheduleScript(tick, function (c2)
    {
        c2.getSubject().sendTitle(yazi);
    });
}

function main(c)
{
    for (var i = 0; i < 3; i++)
    {
        sonraYaz(c, 1 + i * 20, "§e" + (3 - i));
    }
}
```

```baska
function main(c)
{
    for (var i = 0; i < 3; i++)
    {
        (function (n)
        {
            c.scheduleScript(1 + n * 20, function (c2)
            {
                c2.getSubject().sendTitle("§e" + (3 - n));
            });
        })(i);
    }
}
```

```ipucu
Yeni fonksiyonun içinde `i` geçmez. Yazı hazır gelir: `sonraYaz(c, 1 + i * 20, "§e" + (3 - i));`
```

```denetim
dene("3, 2, 1 sırası", function (d) { d.calistir(); d.bekle(70); var l = d.baslik().map(duz); d.olsun(l.join() === "3,2,1", "Çıkan başlıklar: " + l.join(", ")); });
dene("Birer saniye arayla", function (d) { d.calistir(); d.bekle(70); var t = d.olay("baslik").map(function (e) { return e.tick; }); d.olsun(t.length === 3 && t[1] - t[0] === 20 && t[2] - t[1] === 20, "Başlıkların tickleri: " + t.join(", ")); });
```

## Seyrelt
ortam: {"tetik": "sagtik", "elde": "blaze_rod", "kontrol": ["ilerlet"]}
bravo: Hangi iş olursa olsun, önüne bekleme süresi koyan bir sarmalayıcı yazdın.

Kapanışın en güçlü kullanımı: bir fonksiyonu alıp **davranışı değişmiş halini** vermek. `seyrelt(ms, is)`, işi en fazla `ms` milisaniyede bir çalıştıran yeni bir fonksiyon versin. Son çalışma zamanını kapanıştaki `son` kutusunda tutar.

```gorev
Dönen fonksiyon: son çalışmadan beri `ms` geçmediyse hiçbir şey yapmasın; geçtiyse zamanı yazsın ve `is(p)` çalıştırsın. Oyunda **eşyaya sağ tıklayarak** dene: Çalıştır düğmesi kodu baştan yükler, `son` da sıfırlanır.
```

```baslangic
function seyrelt(ms, is)
{
    var son = 0;

    return function (p)
    {
        is(p);
    };
}

var patlat = seyrelt(3000, function (p)
{
    p.send("§cGüm!");
});

function main(c)
{
    patlat(c.getSubject());
}
```

```cozum
function seyrelt(ms, is)
{
    var son = 0;

    return function (p)
    {
        if (Date.now() - son < ms) return;

        son = Date.now();
        is(p);
    };
}

var patlat = seyrelt(3000, function (p)
{
    p.send("§cGüm!");
});

function main(c)
{
    patlat(c.getSubject());
}
```

```ipucu
Geçen süre: `Date.now() - son`. `ms`den küçükse `return;`
```

```denetim
dene("Art arda basınca bir kez", function (d) { d.calistir(); d.calistir(); d.calistir(); d.olsun(d.sohbet().length === 1, "Üç kez basınca " + d.sohbet().length + " kez patladı."); });
dene("3 saniye sonra yeniden", function (d) { d.calistir(); d.bekle(70); d.calistir(); d.olsun(d.sohbet().length === 2, "3.5 saniye sonra basınca çalışmadı."); });
dene("Süre bilgiden geliyor", function (d) { var n = 0, f = d.fonk("seyrelt", 500, function () { n++; }); f(d.oyuncu); d.bekle(11); f(d.oyuncu); d.olsun(n === 2, "500 ms'lik işte 550 ms sonra ikinci çağrı da çalışmalıydı."); });
```

## Son

- Fonksiyon, doğduğu yerin kutularını taşır.
- Döngüde `var` tek kutudur; her tur için ayrı kutu istiyorsan fonksiyona ver.
- Kapanışla sarmalayıcı yazılır: `seyrelt`, `birKez`, `guvenli`.

Dikkat: kapanıştaki `son` **bütün oyuncular için ortaktır** ve script yeniden yüklenince sıfırlanır. Oyuncuya özel ve kalıcı bekleme için yine state defteri gerekir.
