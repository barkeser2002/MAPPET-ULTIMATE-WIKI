# Ayarları koddan ayır
slug: ayar-tablosu
seviye: orta
bolum: Veriyi düzenle
sure: 5
simge: command_block
ozet: Bütün sayılar ve mesajlar scriptin tepesinde, tek nesnede. Denge ayarı için koda dokunma.
hedef: Fiyatı, süreyi ve mesajı kodun içinden çıkarıp tek bir tabloda toplayacaksın.

Şifa scriptin çalışıyor. Bir hafta sonra arkadaşın "5 seviye çok pahalı, 3 olsun" diyor. Kodda 5'i arıyorsun: biri ücret, biri verilen can, biri mesajın içinde. Hangisi hangisi?

Kolay seviyede bir kutuya **bir** değer koyuyordun. Bugün bir kutuya **adı olan birçok değer** koyacaksın. Buna **nesne** denir:

```javascript
var AYAR = {
    ucret: 5,
    sifa: 10,
    mesaj: "§aİyileştin."
};
```

- Süslü parantez burada kod bloğu değil, **tablo** açar.
- Her satır `ad: değer`. Satırlar **virgülle** ayrılır, sonuncudan sonra virgül yok.
- İçinden okumak için nokta: `AYAR.ucret` cevap olarak 5 verir.

Tepede durup hiç değişmeyen kutuların adı BÜYÜK harfle yazılır. Kural değil, alışkanlık: gören herkes "bu ayar" der.

## Sayıları tepeye taşı
ortam: {"can": 6, "seviye": 7, "kontrol": ["can", "seviye"]}
bravo: Artık denge ayarı için kodun içine girmene gerek yok. Tepedeki sayıyı değiştirip tekrar dene.

Bu script 5 seviye alıp 10 can veriyor. `AYAR` hazır ama kod onu **kullanmıyor**: sayılar hâlâ içeride.

```gorev
Koddaki 5'lerin ve 10'un yerine `AYAR.ucret` ve `AYAR.sifa` yaz. Mesajdaki 5 de tablodan gelsin. Script aynı çalışmalı.
```

```baslangic
var AYAR = {
    ucret: 5,
    sifa: 10
};

function main(c)
{
    var p = c.getSubject();

    if (p.getXpLevel() < 5)
    {
        p.send("§cBunun için 5 seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - 5, 0);
    p.setHp(p.getHp() + 10);
    p.send("§aİyileştin.");
}
```

```cozum
var AYAR = {
    ucret: 5,
    sifa: 10
};

function main(c)
{
    var p = c.getSubject();

    if (p.getXpLevel() < AYAR.ucret)
    {
        p.send("§cBunun için " + AYAR.ucret + " seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - AYAR.ucret, 0);
    p.setHp(p.getHp() + AYAR.sifa);
    p.send("§aİyileştin.");
}
```

```ipucu
Üç tane 5, bir tane 10 var. İlki `if` satırında: `p.getXpLevel() < AYAR.ucret`
```

```ipucu
Mesajın içindeki 5 tırnağın içinde. Tırnağı kapat, artıyla ekle, yeniden aç: `"§cBunun için " + AYAR.ucret + " seviye gerekir."`
```

```yanlis
var AYAR = {
    ucret: 5,
    sifa: 10
};

function main(c)
{
    var p = c.getSubject();

    if (p.getXpLevel() < AYAR.ucret)
    {
        p.send("§cBunun için 5 seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - AYAR.ucret, 0);
    p.setHp(p.getHp() + AYAR.sifa);
    p.send("§aİyileştin.");
}
```

```denetim
dene("Şifa eskisi gibi çalışıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye === 2, "7 seviyeyle çalıştırınca " + d.ben.seviye + " seviye kaldı, 2 kalmalıydı.");
  d.olsun(d.ben.can === 16, "Can 6 iken " + d.ben.can + " oldu, 16 olmalıydı.");
}, { can: 6, seviye: 7 });
dene("Seviyesi yetmeyen uyarı alıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 6 && d.ben.seviye === 3, "3 seviyeyle şifa verildi ya da seviye alındı.");
  d.olsun(d.gordu(/5 seviye/), "Uyarıda ücret yazmıyor: \"" + d.sonMesaj() + "\"");
}, { can: 6, seviye: 3 });
dene("İçeride çıplak 5 ve 10 kalmadı", function (d, kod) {
  var govde = kod.temiz.slice(kod.temiz.indexOf("function main"));
  d.olsun(!/\b10\b/.test(govde), "main içinde hâlâ 10 yazıyor. Yerine AYAR.sifa koy.");
  d.olsun(!/\b5\b/.test(govde), "main içinde hâlâ 5 yazıyor (mesajın içindekine de bak). Yerine AYAR.ucret koy.");
});
dene("Tam 5 seviye de yetiyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye === 0 && d.ben.can === 16, "Seviyesi tam 5 olan oyuncu şifa alamadı. Ücret 5, yani 5 yetmeli: < kalsın, <= olmasın.");
}, { can: 6, seviye: 5 });
```

## Yeni bir ayar ekle
ortam: {"can": 12, "seviye": 7, "kontrol": ["can", "seviye"], "defterGoster": true}
bravo: Yeni kural, yeni satır. Tabloyu okuyan biri scriptin bütün kurallarını beş saniyede görür.

Tablonun asıl gücü büyürken görünür. Yeni bir kural geldiğinde önce tabloya satır eklersin, sonra kodda adını kullanırsın.

En sık yapılan hata **virgülü unutmaktır**:

```javascript
var AYAR = {
    ucret: 5        // virgül yok: bir alttaki satır hata verir
    sifa: 10
};
```

```gorev
Canı zaten yüksek olan boşuna seviye harcamasın. Tabloya `ustSinir: 15` satırını ekle. Oyuncunun canı `AYAR.ustSinir` ya da üstündeyse `Zaten iyisin.` yazıp bitir.
```

```baslangic
var AYAR = {
    ucret: 5,
    sifa: 10
};

function main(c)
{
    var p = c.getSubject();

    // canı ustSinir ya da üstündeyse burada bitir

    if (p.getXpLevel() < AYAR.ucret)
    {
        p.send("§cBunun için " + AYAR.ucret + " seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - AYAR.ucret, 0);
    p.setHp(p.getHp() + AYAR.sifa);
    p.send("§aİyileştin.");
}
```

```cozum
var AYAR = {
    ucret: 5,
    sifa: 10,
    ustSinir: 15
};

function main(c)
{
    var p = c.getSubject();

    if (p.getHp() >= AYAR.ustSinir)
    {
        p.send("§7Zaten iyisin.");
        return;
    }

    if (p.getXpLevel() < AYAR.ucret)
    {
        p.send("§cBunun için " + AYAR.ucret + " seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - AYAR.ucret, 0);
    p.setHp(p.getHp() + AYAR.sifa);
    p.send("§aİyileştin.");
}
```

```ipucu
Önce tablo: `sifa: 10` satırının sonuna virgül koy, altına `ustSinir: 15` yaz.
```

```ipucu
"15 ya da üstü" demek `>=` demektir: `if (p.getHp() >= AYAR.ustSinir)`
```

```denetim
dene("Canı 15 olan seviye harcamıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye === 7, "Canı 15 olan oyuncudan seviye alındı.");
  d.olsun(d.gordu("zaten iyisin"), "Mesaj \"" + d.sonMesaj() + "\" oldu, \"Zaten iyisin.\" bekleniyordu.");
}, { can: 15, seviye: 7 });
dene("Canı 14 olan iyileşiyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye === 2 && d.ben.can === 20, "Canı 14, seviyesi 7 olan oyuncu iyileşmedi.");
}, { can: 14, seviye: 7 });
dene("Sınır tablodan geliyor", function (d, kod) {
  d.olsun(/ustSinir\s*:/.test(kod.temiz), "AYAR tablosunda ustSinir satırı yok.");
  d.olsun(/AYAR\s*\.\s*ustSinir/.test(kod.temiz), "Kod AYAR.ustSinir değerini okumuyor.");
});
```

## Kendini sına
Hangisi ayar tablosuna girmeli?

```secenek
- [ ] `var p = c.getSubject();` :: Oyuncu her çalışmada değişir. Tabloya yalnızca değişmeyen kurallar girer; main dışında c zaten yoktur.
- [x] Bekleme süresi: 60 saniye :: Doğru. Sonradan "30 olsun" denecek her değer tablonun işidir.
- [ ] Oyuncunun o anki canı :: Her an değişen bilgi ayar değildir, oyundan okunur.
```

## Son

- Nesne, adı olan değerler tablosudur: `{ ad: değer, ad: değer }`.
- Okumak için `AYAR.ad`.
- Sonradan değişecek her sayı, süre ve mesaj tepeye gider.

İki yerde yazan aynı sayı bir gün mutlaka birbirinden ayrılır. Tablo bunu imkânsız yapar.
