# Değişkenler: kutulara değer koy
slug: degiskenler
seviye: kolay
bolum: Kodun dili
sure: 4
simge: chest
ozet: Oyuncunun adını, altınını, canını kutularda tut; yazıyla birleştir, hesap yap.
hedef: Bilgiyi kutularda saklayacak, yazıyla sayıyı doğru birleştirecek ve oyuncunun canını yüzde olarak yazdıracaksın.

**Değişken**, üstünde ad yazan bir kutudur. `var` ile açılır, `=` ile doldurulur, adını yazınca içindeki okunur:

```javascript
var altin = 25;
```

Şimdiye kadar `var p = c.getSubject();` yazarken aslında hep bir kutu açıyordun. Şimdi kendi kutularını açacaksın.

## Adıyla selamla
bravo: Bu script artık herkese kendi adıyla sesleniyor.

`p.getName()` oyuncunun adını verir. Onu bir kutuya koyup yazıyla birleştirebiliriz. Birleştirmek için aralarına `+` konur:

```javascript
var ad = p.getName();

p.send("Oyuncu: " + ad);
```

Tırnağın içindeki `Oyuncu: ` olduğu gibi yazılır. `ad` tırnağın **dışında** olduğu için kutunun içi yazılır. Tırnaktan önceki boşluğu unutma, yoksa yazılar yapışır.

```gorev
Script herkesi kendi adıyla selamlasın. Adı Ece olan biri çalıştırınca `Merhaba, Ece` yazmalı.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    p.send("Merhaba, yabancı");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    p.send("Merhaba, " + ad);
}
```

```ipucu
`yabancı` kelimesini tırnağın içinden sil. Sonra kapanan tırnaktan sonra `+ ad` ekle.
```

```ipucu
`p.send("Merhaba, " + ad);`
```

```denetim
dene("Senin adınla selamlıyor", function (d) {
  d.calistir();
  d.olsun(!/\bad\b/.test(sade(d.sonMesaj())) || d.gordu(d.ben.ad), "Kutunun içi değil adı yazıldı. ad kelimesi tırnağın dışında olmalı.");
  d.olsun(d.gordu(d.ben.ad), "Mesajda oyuncunun adı (" + d.ben.ad + ") geçmiyor.");
  d.olsun(d.gordu("merhaba"), "Mesaj Merhaba ile başlasın.");
});
dene("Adı Ece olan birini de kendi adıyla selamlıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/merhaba,? ?ece/), "Ece çalıştırdı ama sohbette \"" + d.sonMesaj() + "\" yazdı. Adı elle yazma, kutudan al.");
}, { ad: "Ece" });
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    p.send("Merhaba, Oyuncu");
}
```

## Kutunun içini değiştir
bravo: = "eşittir" değil, "sağdakini hesapla, soldaki kutuya koy" demek.

Kutunun içindeki sonradan değişebilir:

```javascript
var puan = 10;

puan = puan + 5;     // artık 15
```

`=` işareti matematikteki eşittir **değildir**. "Sağdakini hesapla, sonucu soldaki kutuya koy" demektir. Bu yüzden `puan = puan + 5` anlamlıdır. `var` yalnızca kutu ilk açılırken yazılır.

İşaretler: `+` topla, `-` çıkar, `*` çarp, `/` böl.

```gorev
Oyuncunun 25 altınından 5 altın vergi kes. Sonucu sen yazma, `altin` ve `vergi` kutularından **hesaplat**. Sohbette `Kalan altın: 20` görünsün.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var altin = 25;
    var vergi = 5;

    // altin kutusundan vergiyi burada düş

    p.send("Kalan altın: " + altin);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var altin = 25;
    var vergi = 5;

    altin = altin - vergi;

    p.send("Kalan altın: " + altin);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var altin = 25;
    var vergi = 5;

    p.send("Kalan altın: " + (altin - vergi));
}
```

```ipucu
"altin kutusuna, altin eksi vergi'yi koy" cümlesini koda çevir.
```

```ipucu
`altin = altin - vergi;`
```

```denetim
dene("Sohbette \"Kalan altın: 20\" yazıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/kalan altin: ?20$/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor.");
});
dene("Sonuç kutulardan hesaplanıyor", function (d, kod) {
  d.olsun(kod.geciyor(/altin\s*-\s*vergi|altin\s*-=\s*vergi/), "20 sayısını elle yazmak yerine altin - vergi işlemini yaptır.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    p.send("Kalan altın: 20");
}
```

## 2 artı 3 kaç eder
bravo: Yazıya eklenen her şey yazı olur; önce toplamak için parantez gerekir.

`5` bir sayıdır, `"5"` ise yazıdır. `+` işareti ikisinde farklı davranır:

| Yazılan | Sonuç | Neden |
| --- | --- | --- |
| `2 + 3` | `5` | İki sayı toplanır. |
| `"2" + "3"` | `"23"` | İki yazı uç uca eklenir. |
| `"Toplam: " + 2 + 3` | `"Toplam: 23"` | Soldan başlanır; yazıya eklenen her şey yazı olur. |

Çözüm, matematikteki gibi parantezdir: parantezin içi önce yapılır.

```gorev
Önce çalıştır ve yanlış sonucu gör. Sonra düzelt: `Toplam: 5` yazsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var elma = 2;
    var armut = 3;

    p.send("Toplam: " + elma + armut);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var elma = 2;
    var armut = 3;

    p.send("Toplam: " + (elma + armut));
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var elma = 2;
    var armut = 3;
    var toplam = elma + armut;

    p.send("Toplam: " + toplam);
}
```

```ipucu
`elma + armut` kısmını parantez içine al.
```

```denetim
dene("Sohbette \"Toplam: 5\" yazıyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu(/23/), "Hâlâ 23 yazıyor: sayılar yazı gibi uç uca eklendi. elma + armut parantez içinde olsun.");
  d.olsun(d.gordu(/toplam: ?5$/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor.");
});
dene("Toplam kutulardan hesaplanıyor", function (d, kod) {
  d.olsun(kod.geciyor(/elma\s*\+\s*armut|armut\s*\+\s*elma/), "5 sayısını elle yazma; elma ve armut kutularını toplat.");
});
```

## Can yüzdesi
bravo: Gerçek bir can göstergesi yaptın.
ortam: {"can": 13, "kontrol": ["can"]}

Oyuncunun canı `p.getHp()`, en çok canı `p.getMaxHp()` ile okunur. Yüzdeyi bulmak için ikisini bölüp 100 ile çarparız.

Bölme ondalıklı çıkabilir: `64.99999`. Oyuncuya göstermeden önce `Math.floor(...)` ile aşağı yuvarla. `Math.floor(3.9)` sonucu 3'tür.

Oyunun altında **Can** kutusu var. Değiştirip yeniden çalıştırarak dene.

```gorev
`yuzde` kutusunu doğru hesapla. Canı 13, en çok canı 20 olan oyuncuda `Canın: %65` yazmalı.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var can = p.getHp();
    var enCok = p.getMaxHp();
    var yuzde = 0;

    p.send("Canın: %" + yuzde);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var can = p.getHp();
    var enCok = p.getMaxHp();
    var yuzde = Math.floor(can / enCok * 100);

    p.send("Canın: %" + yuzde);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    p.send("Canın: %" + Math.round(p.getHp() * 100 / p.getMaxHp()));
}
```

```ipucu
Yüzde = can bölü en çok can, çarpı 100. Önce bunu yaz, sonucu gör.
```

```ipucu
Sonra hepsini `Math.floor( ... )` içine al: `Math.floor(can / enCok * 100)`
```

```denetim
dene("Canı 13 olan %65 görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/%65(?!\d|[.,]\d)/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor, %65 olmalı.");
}, { can: 13 });
dene("Canı 7 olan %35 görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/%35(?!\d|[.,]\d)/), "Can 7 iken \"" + d.sonMesaj() + "\" yazıyor, %35 olmalı.");
}, { can: 7 });
dene("Sonuç tam sayı", function (d) {
  d.calistir();
  d.olsun(!/\d[.,]\d/.test(d.sonMesaj()), "Sonuç ondalıklı: \"" + d.sonMesaj() + "\". Math.floor ile yuvarla.");
  d.olsun(d.gordu(/%16|%17/), "Can 5, en çok can 30 iken \"" + d.sonMesaj() + "\" yazdı.");
}, { enCok: 30, can: 5 });
```

## Kendini sına
Aşağıdaki satırı kafanda çalıştır, sonra seç:

```javascript
p.send("Yaş: " + 10 + 5);
```

```secenek
- [ ] `Yaş: 15` :: Öyle olması için toplamanın parantez içinde olması gerekirdi: "Yaş: " + (10 + 5)
- [x] `Yaş: 105` :: Doğru. Soldan başlanır: yazıya 10 eklenir, "Yaş: 10" olur; ona da 5 eklenir.
- [ ] Hata verir :: Hata vermez. Yazı ile sayı + ile birleşebilir, sayı yazıya dönüşür.
```

## Son

- `var ad = deger;` kutu açar ve doldurur.
- `=` "sağdakini soldaki kutuya koy" demektir.
- `"yazı" + kutu` birleştirir; önce toplatmak için parantez kullan.
- `Math.floor` aşağı yuvarlar.

Kutu adında boşluk olmaz, Türkçe harf kullanmamak en güvenlisidir. `x` yerine `kalanSure` gibi ne tuttuğunu söyleyen adlar seç.
