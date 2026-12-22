# Modül kalıbı
slug: modul-kalibi
seviye: zor
bolum: Temiz kod
sure: 5
simge: ender_chest
ozet: Birbirine ait fonksiyonları tek nesnede topla, iç işleri dışarıya kapat.
hedef: Başka scriptlerin güvenle kullanacağı bir cüzdan modülü yazacaksın.

Sunucunda on script `altin` sayfasını okuyup yazıyor. Bir gün sayfanın adını değiştirmek istiyorsun. On dosyayı da bulmak zorundasın. Üstelik biri eksi bakiye yazmış, hangisi belli değil.

Çözüm bir **kapıcı**: deftere yalnız o dokunur, herkes ondan ister. Buna **modül** denir.

```javascript
var Cuzdan = (function ()
{
    var SAYFA = "altin";              // dışarıdan görünmez

    return { oku: ..., ekle: ... };   // yalnız bunlar görünür
})();
```

Fonksiyon yazılır yazılmaz çalıştırılıyor (sondaki `()`), geriye yalnız açtığın kapılar kalıyor. İçerideki kutular kapanışta gizli.

## İlk modülün
ortam: {"defter": {"altin": 40}, "defterGoster": true}
bravo: Defter sayfasının adı artık tek yerde yazıyor.

```gorev
Modülün verdiği nesneye iki emir ekle: `oku(p)` bakiyeyi versin, `ekle(p, n)` bakiyeyi `n` artırsın.
```

```baslangic
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    return {
    };
})();

function main(c)
{
    var p = c.getSubject();

    Cuzdan.ekle(p, 25);
    p.send("§6Bakiye: §f" + Cuzdan.oku(p));
}
```

```cozum
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    return {
        oku: function (p)
        {
            return p.getStates().getNumber(SAYFA);
        },

        ekle: function (p, n)
        {
            p.getStates().add(SAYFA, n);
        }
    };
})();

function main(c)
{
    var p = c.getSubject();

    Cuzdan.ekle(p, 25);
    p.send("§6Bakiye: §f" + Cuzdan.oku(p));
}
```

```ipucu
Nesnenin içinde emir şöyle yazılır: `oku: function (p) { return ...; },` Aralarına virgül konur, sonuncudan sonra konmaz.
```

```denetim
dene("Bakiye 65", function (d) { d.calistir(); d.olsun(d.gordu("bakiye: 65"), "40 altına 25 eklenince \"" + d.sonMesaj() + "\" yazdı."); }, { defter: { altin: 40 } });
dene("Sayfa adı tek yerde", function (d, kod) { d.olsun((kod.metin.match(/"altin"/g) || []).length === 1, "\"altin\" yazısı kodda bir kez geçmeli; modülün içinde SAYFA kutusunu kullan."); });
```

## Kuralı kapıya koy
ortam: {"taze": "kod", "defter": {"altin": 40}, "defterGoster": true}
bravo: Eksi bakiye artık yazılamaz. Kuralı unutmak mümkün değil, çünkü başka yol yok.

Modülün asıl gücü: kural **kapıdadır**. `harca` yeterli para yoksa düşürmez ve `false` der. Kullanan kişi denetimi unutsa bile bakiye eksiye inmez.

```gorev
`harca(p, n)` ekle: bakiye `n`den azsa hiçbir şey yapmadan `false`, yeterse düşüp `true` versin. `n` sıfır ya da eksiyse de `false`.
```

```baslangic
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    function oku(p)
    {
        return p.getStates().getNumber(SAYFA);
    }

    function harca(p, n)
    {
        p.getStates().add(SAYFA, -n);

        return true;
    }

    return { oku: oku, harca: harca };
})();

function main(c)
{
    var p = c.getSubject();

    if (Cuzdan.harca(p, 30)) p.send("§aKılıç senin!");
    else p.send("§cAltının yetmiyor.");

    p.send("§6Kalan: §f" + Cuzdan.oku(p));
}
```

```cozum
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    function oku(p)
    {
        return p.getStates().getNumber(SAYFA);
    }

    function harca(p, n)
    {
        if (!(n > 0) || oku(p) < n) return false;

        p.getStates().add(SAYFA, -n);

        return true;
    }

    return { oku: oku, harca: harca };
})();

function main(c)
{
    var p = c.getSubject();

    if (Cuzdan.harca(p, 30)) p.send("§aKılıç senin!");
    else p.send("§cAltının yetmiyor.");

    p.send("§6Kalan: §f" + Cuzdan.oku(p));
}
```

```ipucu
İçerideki fonksiyonlar birbirini adıyla çağırabilir: `if (oku(p) < n) return false;`
```

```ipucu
Eksi sayıya izin verirsen `harca(p, -100)` para **kazandırır**. `if (!(n > 0)) return false;` hem eksiyi hem sayı olmayanı çevirir.
```

```denetim
dene("Yeterse harcıyor", function (d) { d.calistir(); d.olsun(d.gordu("kilic senin") && d.gordu("kalan: 10"), "40 altınla 30 harcayınca: " + d.sohbet().map(duz).join(" | ")); }, { defter: { altin: 40 } });
dene("Yetmezse dokunmuyor", function (d) { d.calistir(); d.olsun(d.gordu("yetmiyor") && d.gordu("kalan: 12"), "12 altınla 30 harcamak istenince: " + d.sohbet().map(duz).join(" | ")); }, { defter: { altin: 12 } });
dene("Eksi harcama para kazandırmıyor", function (d) { var m = d.ortam.script.degisken("Cuzdan"), s = m.harca(d.oyuncu, -100); d.olsun(s === false && m.oku(d.oyuncu) === 40, "harca(p, -100) sonrası bakiye " + m.oku(d.oyuncu) + " oldu."); }, { defter: { altin: 40 } });
dene("Sıfır geçmiyor, paranın hepsi harcanabiliyor", function (d) { var m = d.ortam.script.degisken("Cuzdan"); d.olsun(m.harca(d.oyuncu, 0) === false, "harca(p, 0) false vermeli: sıfır altınlık alışveriş olmaz."); d.olsun(m.harca(d.oyuncu, 40) === true && m.oku(d.oyuncu) === 0, "40 altını olan oyuncu 40 harcayabilmeli."); }, { defter: { altin: 40 } });
```

## Kapıcının defteri
ortam: {"taze": "kod", "defter": {"altin": 100}, "defterGoster": true}
bravo: Bir satır ekledin, bütün sunucudaki harcamalar kayda geçti. Modülün ödülü bu.

"Altınım kayboldu" diyen oyuncuya ne diyeceksin? Bütün harcamalar tek kapıdan geçtiği için kaydı **tek yere** koyman yeterli.

Her harcama Mappet günlüğüne yazılsın: `mappet.getLogger().info("...")`. Günlüğü oyuncular görmez, sen görürsün.

```gorev
Başarılı her harcamada `info` ile şunu yaz: `Cuzdan: Oyuncu 30 harcadi (kilic), kalan 70`. Neden bilgisi `harca`nın üçüncü bilgisi olsun.
```

```baslangic
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    function oku(p)
    {
        return p.getStates().getNumber(SAYFA);
    }

    function harca(p, n, neden)
    {
        if (!(n > 0) || oku(p) < n) return false;

        p.getStates().add(SAYFA, -n);

        return true;
    }

    return { oku: oku, harca: harca };
})();

function main(c)
{
    var p = c.getSubject();

    Cuzdan.harca(p, 30, "kilic");
    Cuzdan.harca(p, 20, "elma");
    Cuzdan.harca(p, 500, "kale");
}
```

```cozum
var Cuzdan = (function ()
{
    var SAYFA = "altin";

    function oku(p)
    {
        return p.getStates().getNumber(SAYFA);
    }

    function harca(p, n, neden)
    {
        if (!(n > 0) || oku(p) < n) return false;

        p.getStates().add(SAYFA, -n);
        mappet.getLogger().info("Cuzdan: " + p.getName() + " " + n + " harcadi (" + neden + "), kalan " + oku(p));

        return true;
    }

    return { oku: oku, harca: harca };
})();

function main(c)
{
    var p = c.getSubject();

    Cuzdan.harca(p, 30, "kilic");
    Cuzdan.harca(p, 20, "elma");
    Cuzdan.harca(p, 500, "kale");
}
```

```ipucu
Satır `add`den sonra gelir ki kalan doğru olsun: `"Cuzdan: " + p.getName() + " " + n + " harcadi (" + neden + "), kalan " + oku(p)`
```

```denetim
dene("İki kayıt düşüyor", function (d) {
  d.calistir(); var l = d.kayit("info"), ad = d.oyuncu.getName(); d.olsun(l.length === 2, "İki başarılı harcama var, günlükte " + l.length + " kayıt var. Başarısız harcama yazılmamalı.");
  d.olsun(sade(l[0]) === sade("Cuzdan: " + ad + " 30 harcadi (kilic), kalan 70"), "İlk kayıt: \"" + l[0] + "\"");
}, { defter: { altin: 100 } });
dene("Oyuncu günlüğü görmüyor", function (d) { d.calistir(); d.olsun(!d.sohbet().length, "Kayıt sohbete de yazılmış. Yalnız günlüğe gitmeli."); }, { defter: { altin: 100 } });
```

## Son

- Modül: hemen çalışan bir fonksiyon, geriye yalnız kapıları verir.
- Kural kapıda durursa unutulamaz.
- Tek kapı varsa kayıt, sınır, bildirim tek satırdır.

İçeride kalan `SAYFA` gibi kutulara dışarıdan ulaşılamaz; bu bir eksik değil, amaçtır. Yarın altını başka bir yerde saklamaya karar verirsen yalnız modülün içi değişir.
