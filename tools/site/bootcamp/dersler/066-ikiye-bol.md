# İkiye böl
slug: ikiye-bol
seviye: zor
bolum: Hata ayıklama yöntemi
sure: 5
simge: shears
ozet: Bozuk satır yüz satırın içinde mi? Yarısını kapat, bak, tekrar yarısını kapat.
hedef: Büyük bir listede ya da uzun bir scriptte suçluyu birkaç denemede bulacaksın.

16 satırlık listede bir satır bozuk. Tek tek bakarsan en kötü ihtimalle 16 deneme yaparsın. Ama ilk 8'ini çalıştırıp bakarsan suçlunun hangi yarıda olduğunu **tek denemede** öğrenirsin. Sonra 4, sonra 2, sonra 1.

16 satır, 4 deneme. 1000 satırda? Yalnızca 10. Bu yöntemin adı **ikiye bölme**dir ve listelerde, uzun fonksiyonlarda, hatta "hangi script bozuyor" sorusunda işe yarar.

## Kaç deneme?
64 script yüklü ve biri sohbeti bozuyor. Scriptlerin yarısını kapatıp denersen en çok kaç denemede bulursun?

```secenek
- [ ] 32 :: Her denemede tek script elesen o kadar sürerdi. Sen her seferinde yarısını eliyorsun.
- [x] 6 :: Doğru. 64, 32, 16, 8, 4, 2, 1: altı bölme. Yani altı kere kapatıp açmak, 64 kere değil.
- [ ] 8 :: 256 script olsaydı 8 olurdu. 64 için 2'yi kaç kez katlaman gerektiğini say.
```

## Elle bölme
bravo: Dört denemede suçlu bulundu. Listeyi okumadın, ölçtün.

Bu listedeki eşyalardan **birinin** adı yanlış. `parca(bas, son)` listenin o aralığını dener ve kaç tane boş çıktığını söyler. `Çalıştır` düğmesiyle aralığı daraltarak suçluyu bul.

Bak ama okuma: gerçek hayatta liste 400 satır olacak.

```gorev
`main` içindeki aralığı değiştirerek bozuk satırın sıra numarasını bul ve listenin altındaki `BOZUK` kutusuna yaz.
```

```baslangic
var LISTE = [
    "iron_sword", "iron_axe", "bow", "arrow",
    "bread", "apple", "cooked_beef", "golden_apple",
    "leather_boots", "iron_helmet", "iron_chestplate", "iron_legings",
    "torch", "ladder", "compass", "clock"
];

var BOZUK = -1;                 // bulduğun sıra numarası (ilk eleman 0)

function parca(p, bas, son)
{
    var bozuk = 0;

    for (var i = bas; i < son; i++)
    {
        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) bozuk++;
    }

    p.send("§7" + bas + " ile " + (son - 1) + " arası: §f" + bozuk + " bozuk");
}

function main(c)
{
    parca(c.getSubject(), 0, 8);
}
```

```cozum
var LISTE = [
    "iron_sword", "iron_axe", "bow", "arrow",
    "bread", "apple", "cooked_beef", "golden_apple",
    "leather_boots", "iron_helmet", "iron_chestplate", "iron_legings",
    "torch", "ladder", "compass", "clock"
];

var BOZUK = 11;                 // bulduğun sıra numarası (ilk eleman 0)

function parca(p, bas, son)
{
    var bozuk = 0;

    for (var i = bas; i < son; i++)
    {
        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) bozuk++;
    }

    p.send("§7" + bas + " ile " + (son - 1) + " arası: §f" + bozuk + " bozuk");
}

function main(c)
{
    parca(c.getSubject(), 11, 12);
}
```

```ipucu
0 ile 7 arası temizse suçlu 8 ile 15 arasında. Şimdi `8, 12` dene.
```

```ipucu
8 ile 11 arasında bozuk var. `8, 10` temizse geriye 10 ve 11 kalır.
```

```denetim
dene("Suçlu bulundu", function (d) { var b = d.ortam.script.degisken("BOZUK"); d.olsun(b !== -1, "BOZUK hâlâ -1. Aralığı daraltarak sıra numarasını bul."); d.olsun(b === 11, "BOZUK = " + b + " yazmışsın ama o sıradaki eşya sağlam. main içinde parca(c.getSubject(), " + b + ", " + (b + 1) + ") çalıştırıp bak."); });
```

## Bölmeyi koda yaptır
bravo: 16 satır için 5 ölçüm. 400 satırda 10 olurdu.

Artık elle yaptığını kod da yapabilir. Kural basit: aralığın **sol yarısında** bozuk varsa oraya geç, yoksa sağ yarıya geç. Aralık tek elemana inince suçlu odur.

```gorev
`bul()` fonksiyonunu tamamla: `bozukVarMi(bas, orta)` doğruysa `son = orta`, değilse `bas = orta` olsun. Döngü bitince `bas` dönsün.
```

```baslangic
var LISTE = [
    "iron_sword", "iron_axe", "bow", "arrow",
    "bread", "apple", "cooked_beef", "golden_apple",
    "leather_boots", "iron_helmet", "iron_chestplate", "iron_legings",
    "torch", "ladder", "compass", "clock"
];

var olcum = 0;

function bozukVarMi(bas, son)
{
    olcum++;

    for (var i = bas; i < son; i++)
    {
        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) return true;
    }

    return false;
}

function bul()
{
    var bas = 0,
        son = LISTE.length;

    if (!bozukVarMi(bas, son)) return -1;

    while (son - bas > 1)
    {
        var orta = Math.floor((bas + son) / 2);

        // sol yarı bozuksa son'u, değilse bas'ı değiştir
        break;
    }

    return bas;
}

function main(c)
{
    var i = bul();

    c.getSubject().send(i < 0 ? "§aListe temiz." : "§cBozuk: " + LISTE[i] + " §7(" + olcum + " ölçüm)");
}
```

```cozum
var LISTE = [
    "iron_sword", "iron_axe", "bow", "arrow",
    "bread", "apple", "cooked_beef", "golden_apple",
    "leather_boots", "iron_helmet", "iron_chestplate", "iron_legings",
    "torch", "ladder", "compass", "clock"
];

var olcum = 0;

function bozukVarMi(bas, son)
{
    olcum++;

    for (var i = bas; i < son; i++)
    {
        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) return true;
    }

    return false;
}

function bul()
{
    var bas = 0,
        son = LISTE.length;

    if (!bozukVarMi(bas, son)) return -1;

    while (son - bas > 1)
    {
        var orta = Math.floor((bas + son) / 2);

        if (bozukVarMi(bas, orta)) son = orta;
        else bas = orta;
    }

    return bas;
}

function main(c)
{
    var i = bul();

    c.getSubject().send(i < 0 ? "§aListe temiz." : "§cBozuk: " + LISTE[i] + " §7(" + olcum + " ölçüm)");
}
```

```ipucu
`break;` satırını sil, yerine iki satır: `if (bozukVarMi(bas, orta)) son = orta;` ve `else bas = orta;`
```

```denetim
dene("Bozuk eşya bulundu", function (d) { d.calistir(); d.olsun(d.gordu("bozuk: iron_legings"), "\"" + d.sonMesaj() + "\" yazdı."); });
dene("Suçlu nerede olursa olsun", function (d) { var f = d.ortam.script.degisken("bul"), l = d.ortam.script.degisken("LISTE"); l[11] = "stone"; [0, 7, 8, 15].forEach(function (k) { var eski = l[k]; l[k] = "yok_boyle"; var s = f(); l[k] = eski; d.olsun(s === k, "Bozuk satır " + k + " iken " + s + " bulundu."); }); d.olsun(f() === -1, "Temiz listede -1 dönmeli."); });
dene("Az ölçümle", function (d) { d.calistir(); var n = d.ortam.script.degisken("olcum"); d.olsun(n <= 6, n + " ölçüm yapıldı; ikiye bölünce en çok 5 yeter."); });
```

## Son

- Yarısını dene, suçlunun olduğu yarıyı seç, tekrarla.
- 16 satır 4 deneme, 1000 satır 10 deneme.
- Uzun fonksiyonda da olur: ortaya `return;` koy. Hata duruyorsa üst yarıda, gittiyse alt yarıda.

Bir şart var: **tek** suçlu varken en iyi çalışır. İki bozuk satır varsa birini bul, düzelt, baştan başla.
