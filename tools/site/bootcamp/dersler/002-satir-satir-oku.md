# Kodun her parçası ne işe yarar
slug: satir-satir-oku
seviye: kolay
bolum: İlk scriptin
sure: 4
simge: book
ozet: Süslü parantez, nokta, tırnak ve noktalı virgül. Renkli yazı, ekranın ortasında başlık.
hedef: Bir scripti satır satır okuyabilecek, oyuncuya üç ayrı yerden ve renkli yazı gösterebileceksin.

İlk derste kodu değiştirdin ama ne dediğini konuşmadık. Bu derste her işaretin görevini öğreneceksin. Ezberlemen gerekmiyor; hepsi sonraki derslerde tekrar tekrar karşına çıkacak.

## Satır satır okuma

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

| Parça | Türkçesi |
| --- | --- |
| `function main(c)` | "`main` adında bir iş tanımlıyorum. Çalışırken bana `c` diye bir şey verilecek." |
| `{` ve `}` | İşin başı ve sonu. Arasındaki satırlar bu işe aittir. |
| `var p =` | "`p` adında bir kutu aç, içine sağdakini koy." |
| `c.getSubject()` | "Bu olayı başlatan kim?" Sen çalıştırdıysan cevap sensin. |
| `p.send("Merhaba!")` | "`p` kutusundaki oyuncuya bu yazıyı gönder." |
| `;` | Cümlenin noktası. |

Mappet bir scripti çalıştırınca `main` adlı işi arar. `c` ise olayın kendisidir: kim başlattı, hangi dünyada oldu. Bütün scriptler ona soru sorarak başlar.

**Soru:** `p.send("Selam")` satırındaki `p` nedir?

```secenek
- [ ] "Paragraf" anlamına gelen özel bir emir :: Hayır, p bizim koyduğumuz bir ad. Üstteki satırda var p ile açtık.
- [x] İçinde oyuncunun durduğu, adını bizim koyduğumuz kutu :: Doğru. var p = c.getSubject(); satırı oyuncuyu p kutusuna koydu. Adı p değil oyuncu da olabilirdi.
- [ ] Oyuncuya gidecek yazı :: Yazı tırnağın içindeki Selam. p, o yazının kime gideceğini söylüyor.
```

## Renkli yazı
bravo: Yeşil yazdın. § işaretinden sonraki harf rengi seçer.

Yazının içine `§` işareti ve bir harf koyarsan **oradan sonrası** o renge boyanır. İşaretin kendisi oyunda görünmez.

| Kod | Renk | Kod | Renk |
| --- | --- | --- | --- |
| `§a` | yeşil | `§c` | kırmızı |
| `§e` | sarı | `§b` | açık mavi |
| `§6` | altın | `§f` | beyaz |

Türkçe klavyede `§` yoktur. Editörün üstündeki **§ Renk** düğmesine basıp rengi seç, imlecin olduğu yere yazılır.

```gorev
Mesajın **yeşil** görünmesini sağla.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Bu yazı yeşil olsun.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("§aBu yazı yeşil olsun.");
}
```

```ipucu
Renk kodu tırnağın **içinde**, yazının en başında durmalı. İmleci açılan tırnağın hemen sağına koy, sonra rengi seç.
```

```ipucu
Satır şöyle görünmeli: `p.send("§aBu yazı yeşil olsun.");`
```

```denetim
dene("Mesaj yeşil başlıyor (§a)", function (d) {
  d.calistir();
  d.olsun(d.sohbet().length > 0, "Sohbete hiçbir şey gelmedi.");
  d.olsun(d.sohbet().some(function (m) { return /^\s*§a\s*\S/i.test(m); }), /§/.test(d.sohbet().join("")) ? "Renk var ama mesaj §a ile başlamıyor." : "Mesajda renk kodu yok. Açılan tırnağın hemen sağına §a koy.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.send("Bu yazı §cyeşil olsun.");
}
```

## Yazının üç yeri
bravo: Üç emir, ekranın üç ayrı yeri.

Oyuncuya yazı göstermenin üç yeri vardır:

- `p.send("...")`: sohbet. Kalır, geri dönüp okunur.
- `p.sendActionBar("...")`: envanter çubuğunun hemen üstü. Üç saniyede kaybolur.
- `p.sendTitle("...")`: ekranın ortası, kocaman.

Kısa bilgi için aksiyon çubuğu, önemli an için başlık, okunacak şey için sohbet iyidir.

```gorev
Sohbet satırı hazır. Altına iki satır ekle: aksiyon çubuğuna `Hazır ol`, ekranın ortasına `Başla!` yazılsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§7Yarış birazdan başlıyor.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("§7Yarış birazdan başlıyor.");
    p.sendActionBar("§eHazır ol");
    p.sendTitle("§6Başla!");
}
```

```ipucu
Emirlerin adında büyük ve küçük harf önemlidir: `sendActionBar`, `sendTitle`. Editörde `p.` yazınca çıkan listeden de seçebilirsin.
```

```ipucu
`p.sendActionBar("Hazır ol");` ve altına `p.sendTitle("Başla!");`
```

```denetim
dene("Aksiyon çubuğunda \"Hazır ol\" yazıyor", function (d) {
  d.calistir();
  d.olsun(d.aksiyon().length > 0, "Aksiyon çubuğuna bir şey yazılmadı. p.sendActionBar kullan.");
  d.olsun(d.aksiyon().some(function (m) { return sade(m).indexOf("hazir ol") >= 0; }), "Aksiyon çubuğunda \"" + duz(d.aksiyon()[0]) + "\" yazıyor, \"Hazır ol\" olmalı.");
});
dene("Ekranın ortasında \"Başla!\" yazıyor", function (d) {
  d.calistir();
  d.olsun(d.baslik().length > 0, "Ekranın ortasına bir şey yazılmadı. p.sendTitle kullan.");
  d.olsun(d.baslik().some(function (m) { return sade(m).indexOf("basla") >= 0; }), "Başlıkta \"" + duz(d.baslik()[0]) + "\" yazıyor, \"Başla!\" olmalı.");
});
dene("Sohbet mesajı duruyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("yaris"), "Hazır gelen p.send satırını silme.");
});
```

## Satırı silmeden kapat
bravo: Satır duruyor ama çalışmıyor. Bir şeyi denerken çok işine yarayacak.

`//` işaretinden sonrası Mappet için yoktur. Bunu not yazmak için kullandık; bir satırı **silmeden kapatmak** için de kullanılır. Sonra `//` işaretini kaldırınca satır geri gelir.

```javascript
// p.send("Bu satır çalışmaz.");
p.send("Bu çalışır.");   // satır sonuna da not yazılabilir
```

```gorev
İkinci mesaj şimdilik görünmesin. Satırı silme, başına `//` koyarak kapat.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Kapı açıldı.");
    p.send("Gizli: anahtar halının altında.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Kapı açıldı.");
    // p.send("Gizli: anahtar halının altında.");
}
```

```ipucu
İki eğik çizgiyi satırın en başına, `p` harfinden önce yaz.
```

```denetim
dene("\"Kapı açıldı.\" görünüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("kapi acildi"), "İlk mesaj da kayboldu. Yalnızca ikinci satırı kapat.");
});
dene("Gizli mesaj görünmüyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("anahtar"), "Gizli mesaj hâlâ sohbete geliyor.");
});
dene("Satır silinmedi, kapatıldı", function (d, kod) {
  d.olsun(/anahtar/.test(kod.metin) && !/anahtar/.test(kod.temiz), "Gizli satır kodda durmalı ama başında // olmalı.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.send("Kapı açıldı.");
}
```

## Son

- `{` ve `}` bir işin başını ve sonunu gösterir; içini dört boşluk içeriden yazmak okumayı kolaylaştırır.
- Tırnağın içi yazıdır, dışı emirdir.
- `§` ve bir harf rengi seçer. Hepsi: [renk kodları](kopya-kagidi/renk-kodlari.md).
- `send`, `sendActionBar` ve `sendTitle` yazının üç yeridir.
- `//` satırı kapatır.

Sıradaki derste kodu bilerek bozacağız. Hata mesajını okuyabilen biri artık kendi başına ilerleyebilir.
