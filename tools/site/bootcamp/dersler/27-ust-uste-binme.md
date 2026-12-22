# Üst üste binmeyi önle
slug: ust-uste-binme
seviye: orta
bolum: Tekrarlayan işler
sure: 5
simge: kilit
ozet: Art arda basılınca beş döngü birden çalışmasın. Takılı kalmayan bir kilit kur.
hedef: "Zaten çalışıyor" diyen bir kilit yazacak ve kilidin takılı kalma tuzağından kurtulacaksın.

Geçen dersin sonundaki soru: oyuncu eşyaya beş kez basarsa ne olur? Beş ayrı döngü başlar ve saniyede 5 can gelir. Sunucularda "sonsuz can" açıklarının çoğu budur.

Gereken şey tuvalet kapısındaki gibi bir **dolu** yazısı: girerken çevir, çıkarken geri çevir, doluysa bekle. Yazılımda buna **kilit** denir. Yazıyı script bitince de duracağı yere, **state defterine** koyarız.

## Dolu yazısı
ortam: {"tetik": "sagtik", "elde": "clock", "defterGoster": true}
bravo: Beş kez basıldı, bir kez çalıştı.

```gorev
Sayım sürerken yeniden basılırsa `Zaten sayıyor.` yazsın ve ikinci sayım **başlamasın**. Defterde `ders_sayim` sayfasını kullan. Sayım bitince sayfayı `reset` ile sil.
```

```baslangic
function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.send("§aBitti!");
        return;
    }

    p.send("§e" + kalan);

    c.scheduleScript(20, function (c2)
    {
        say(c2, kalan - 1);
    });
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    say(c, 3);
}
```

```cozum
function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.getStates().reset("ders_sayim");
        p.send("§aBitti!");
        return;
    }

    p.send("§e" + kalan);

    c.scheduleScript(20, function (c2)
    {
        say(c2, kalan - 1);
    });
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    if (defter.has("ders_sayim"))
    {
        p.send("§cZaten sayıyor.");
        return;
    }

    defter.setNumber("ders_sayim", 1);
    say(c, 3);
}
```

```ipucu
`main` içinde sıra: sor (`has`), doluysa bitir, değilse çevir (`setNumber`), sonra başlat.
```

```ipucu
Kilidi açmak sayımın **bittiği** yerde olur: `kalan === 0` bloğunun içinde `p.getStates().reset("ders_sayim");`
```

```denetim
dene("İkinci basış başlatmıyor", function (d) {
  d.calistir(); d.bekle(5); d.calistir(); d.bekle(90);
  d.olsun(d.gordu("zaten sayiyor"), "İkinci basışta uyarı gelmedi."); var n = d.sohbet().filter(function (s) { return sade(s) === "bitti!"; }).length;
  d.olsun(n === 1, "Bitti yazısı " + n + " kez geldi, 1 kez gelmeliydi.");
});
dene("Bitince yeniden başlatılabiliyor", function (d) {
  d.calistir(); d.bekle(90); d.temizle(); d.calistir();
  d.olsun(d.gordu(/^3$/), "Sayım bittikten sonra yeniden basınca \"" + d.sonMesaj() + "\" yazdı. Kilit açılmamış: reset gerekiyor.");
});
```

## Takılı kalan kilit
Oyuncu sayım sürerken sunucudan çıktı. Ya da sunucu yeniden başladı ve bekleyen işler silindi. `kalan === 0` satırına hiç gelinmedi.

Oyuncu ertesi gün giriyor. Eşyaya basınca ne olur?

```secenek
- [ ] Sayım baştan başlar, çünkü script yeniden yüklendi. :: Script yeniden yüklenir ama defter yüklenmez, kaldığı gibi durur. State kapanışta silinmez.
- [x] Sonsuza kadar "Zaten sayıyor." yazar. :: Doğru. Defterdeki 1 rakamı duruyor ve onu silecek kimse kalmadı. Kilit takıldı.
- [ ] Hata verir. :: Keşke verse. Sessizce çalışmaz ve oyuncu "eşyam bozuldu" der.
```

## Süresi dolan kilit
ortam: {"tetik": "sagtik", "elde": "clock", "defterGoster": true, "kontrol": ["ilerlet"]}
bravo: Silinmese de kendiliğinden açılan kilit. Artık sunucu çökse de kimse takılı kalmaz.

Çözüm zarif: deftere "dolu" değil, **"şu saate kadar dolu"** yaz. Saat geçince kilit kendiliğinden geçersiz olur; silen olmasa da.

Şans kutusunda bekleme süresini böyle yapmıştın: `Date.now()` şu anı milisaniye olarak verir, 1 saniye 1000'dir.

```gorev
`main` kilidi zamana çevirsin: `ders_bitis` sayfasına `Date.now() + SURE` yaz. Şu an o saatten **küçükse** `Zaten sayıyor.` de.
```

```baslangic
var SURE = 5000;     // milisaniye: sayımdan biraz uzun

function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.getStates().reset("ders_bitis");
        p.send("§aBitti!");
        return;
    }

    p.send("§e" + kalan);

    c.scheduleScript(20, function (c2)
    {
        say(c2, kalan - 1);
    });
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    if (defter.has("ders_bitis"))
    {
        p.send("§cZaten sayıyor.");
        return;
    }

    defter.setNumber("ders_bitis", 1);
    say(c, 3);
}
```

```cozum
var SURE = 5000;     // milisaniye: sayımdan biraz uzun

function say(c, kalan)
{
    var p = c.getSubject();

    if (kalan === 0)
    {
        p.getStates().reset("ders_bitis");
        p.send("§aBitti!");
        return;
    }

    p.send("§e" + kalan);

    c.scheduleScript(20, function (c2)
    {
        say(c2, kalan - 1);
    });
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    if (Date.now() < defter.getNumber("ders_bitis"))
    {
        p.send("§cZaten sayıyor.");
        return;
    }

    defter.setNumber("ders_bitis", Date.now() + SURE);
    say(c, 3);
}
```

```ipucu
`has` yerine karşılaştır: `if (Date.now() < defter.getNumber("ders_bitis"))`. Sayfa yoksa `getNumber` 0 verir, şart tutmaz.
```

```ipucu
Yazılan değer 1 değil, bitiş saati: `Date.now() + SURE`
```

```denetim
dene("Sayım sürerken kilitli", function (d) { d.calistir(); d.bekle(20); d.temizle(); d.calistir(); d.olsun(d.gordu("zaten sayiyor"), "1 saniye sonra basınca \"" + d.sonMesaj() + "\" yazdı."); });
dene("Yarıda kalan kilit açılıyor", function (d) {
  d.calistir(); d.ortam.kuyruk.length = 0; d.bekle(120); d.temizle(); d.calistir();
  d.olsun(!d.gordu("zaten sayiyor"), "Sayım yarıda kesildi, 6 saniye geçti, kilit hâlâ kapalı. Deftere bitiş saatini yaz.");
});
dene("Defterde gelecek bir saat var", function (d) {
  d.calistir(); var v = d.oyuncu.getStates().getNumber("ders_bitis"), f = v - d.ortam.simdi();
  d.olsun(f > 3000 && f < 10000, "ders_bitis sayfasında " + v + " var; şu andan 5 saniye sonrası olmalı.");
});
```

## Son

- Kilit: sor, doluysa bitir, çevir, işin sonunda aç.
- "Dolu" değil, "şu saate kadar dolu" yaz.
- Kilit oyuncuya özelse `p.getStates()`, herkese birden ise `c.getServer().getStates()`.

Süreyi işin kendisinden biraz **uzun** seç. Kısa seçersen iş bitmeden kilit açılır ve ikinci döngü yine içeri girer.
