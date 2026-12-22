# Hata mesajını oku, kendin düzelt
slug: hatayi-oku
seviye: kolay
bolum: İlk scriptin
sure: 4
simge: redstone_torch
ozet: Beş bozuk script. Mesajdaki satır numarasını ve anahtar kelimeyi bulup düzeltirsin.
hedef: Kırmızı bir hata gördüğünde nereye bakacağını bilecek, en sık yapılan beş hatayı kendin düzelteceksin.

Herkes hata yapar. Deneyimli birinin farkı, mesajı okumasıdır. Bu derste sana beş bozuk script vereceğiz. Her birinde önce **çalıştır**, mesaja bak, sonra düzelt.

Mesajda üç şey ara:

1. **Dosya adı:** hata hangi scriptte.
2. **Satır numarası:** `ilk.js:5` beşinci satır demektir.
3. **Açıklama:** İngilizce kısa bir cümle. Bu sayfada altına Türkçesini de yazıyoruz, oyunda yalnızca İngilizcesi çıkar.

## Böyle bir emir yok
bravo: "is not a function" gördüğünde artık ilk işin yazıma bakmak.

Kodu çalıştır. Editörde bir satır kırmızıya boyanacak ve altında şunu göreceksin:

```text
ilk.js:5  p.sent is not a function
```

"`p.sent` diye bir emir yok" diyor. Emrin adı yanlış yazılmış.

```gorev
Emrin adını düzelt, `Merhaba!` sohbete gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.sent("Merhaba!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

```ipucu
Önceki derslerde sohbete yazan emir neydi? Son harfine dikkat et.
```

```denetim
dene("Merhaba! sohbete geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("merhaba"), "Hata gitti ama sohbette Merhaba! yok.");
});
```

## Böyle bir kutu yok
bravo: Kutunun adı açıldığı satırla kullanıldığı satırda aynı olmalı.

Bu sefer mesaj farklı:

```text
ilk.js:5  "oyuncu" is not defined
```

"`oyuncu` adında bir kutu açılmamış" diyor. Yukarıya bakarsan `var` ile açılan kutunun adının başka olduğunu görürsün.

```gorev
Mesajın gitmesini sağla. İki yoldan biriyle: ya kutuyu kullanan satırı ya da kutuyu açan satırı değiştir.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    oyuncu.send("Buradayım!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Buradayım!");
}
```

```baska
function main(c)
{
    var oyuncu = c.getSubject();

    oyuncu.send("Buradayım!");
}
```

```ipucu
Kutu `p` adıyla açılmış, `oyuncu` adıyla kullanılmış. İkisi aynı olmalı.
```

```denetim
dene("\"Buradayım!\" sohbete geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("buradayim"), "Hata gitti ama sohbette Buradayım! yok.");
});
```

## Kapanmayan tırnak
bravo: Yazım hatasında dosya hiç okunmaz, o yüzden sağlam satırlar da çalışmaz.

```text
ilk.js:5:11  Missing close quote
```

`Missing close quote`: kapanan tırnak eksik. Mappet yazının nerede bittiğini bilemiyor.

Dikkat et, dördüncü satırdaki mesaj doğru yazılmış ama o da sohbete gelmiyor. Bu bir **yazım hatası**: Mappet dosyayı baştan sona okuyamadan hiçbir satırı çalıştırmaz.

```gorev
Eksik tırnağı koy, iki mesaj da gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    p.send("Birinci mesaj");
    p.send("İkinci mesaj);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    p.send("Birinci mesaj");
    p.send("İkinci mesaj");
}
```

```ipucu
Hatalı satırı bir üstteki sağlam satırla harf harf karşılaştır.
```

```denetim
dene("Birinci mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("birinci mesaj"), "Birinci mesaj sohbette yok.");
});
dene("İkinci mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("ikinci mesaj"), "İkinci mesaj sohbette yok.");
});
```

## Kapanmayan parantez
bravo: eof "dosyanın sonu" demek. Hata sonda görünür ama eksik yukarıdadır.

```text
Expected } but found eof
```

`eof`, "end of file" yani **dosya sonu** demektir. Mesaj şunu söylüyor: "Bir `}` bekliyordum ama dosya bitti."

Bu hatada gösterilen satır yanıltabilir: Mappet eksiği ancak sona gelince fark eder. Açılan her `{` için bir `}` say.

```gorev
Eksik işareti doğru yere koy.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Parantezler tamam");
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Parantezler tamam");
}
```

```ipucu
`main` işinin başını gösteren `{` ikinci satırda. Sonunu gösteren `}` nerede olmalı?
```

```denetim
dene("Script hatasız çalışıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("parantezler tamam"), "Hata gitti ama mesaj gelmedi.");
});
```

## Main bulunamadı
bravo: Mappet main adını harfi harfine arar.

```text
Script is either missing or has no main function! ... No such function main
```

Bu mesajda satır numarası yoktur, çünkü sorun bir satırda değil: Mappet çalıştıracağı işi bulamadı.

```gorev
Mappet'in aradığı adı düzelt.
```

```baslangic
function mian(c)
{
    var p = c.getSubject();

    p.send("Beni buldun!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Beni buldun!");
}
```

```ipucu
İlk satırdaki adı harf harf oku: m, i, a, n.
```

```denetim
dene("Mappet main fonksiyonunu buluyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("beni buldun"), "main çalıştı ama mesaj gelmedi.");
});
```

## Hepsi bir arada
bravo: İki hatayı da tek tek buldun. Gerçek hayatta da böyle olur: biri gider, sıradaki görünür.

Bu scriptte birden çok hata var. Mappet hepsini birden söylemez; **ilk takıldığını** söyler. Birini düzelt, yeniden çalıştır, sıradakine geç.

```gorev
Script hatasız çalışsın ve iki mesaj da gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Hata avı başladı";
    p.Send("Hata avı bitti");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Hata avı başladı");
    p.send("Hata avı bitti");
}
```

```ipucu
İlk hata beşinci satırda: `p.send(` ile açılan parantez kapanmadan `;` gelmiş.
```

```ipucu
İkinci hata altıncı satırda. Büyük ve küçük harf aynı şey değildir.
```

```denetim
dene("İlk mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("hata avi basladi"), "\"Hata avı başladı\" sohbette yok.");
});
dene("İkinci mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("hata avi bitti"), "\"Hata avı bitti\" sohbette yok.");
});
```

## Son

| Mesajda geçen | Nereye bak |
| --- | --- |
| `is not a function` | Emrin adı yanlış yazılmış. |
| `is not defined` | O adda kutu yok; ya adı yanlış ya tırnak unutulmuş. |
| `Missing close quote` | Kapanan tırnak eksik. |
| `Expected ... but found ...` | Parantez, virgül ya da noktalı virgül eksik. |
| `No such function main` | `function main(c)` satırı yok ya da adı yanlış. |

Takıldığında bak: [hata mesajları ne diyor](sss/hata-mesajlari.md). İlk bölüm bitti; sırada kodun dili var.
