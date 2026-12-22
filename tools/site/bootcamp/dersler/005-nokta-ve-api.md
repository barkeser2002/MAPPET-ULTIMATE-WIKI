# Nokta ne demek: oyuna emir ver
slug: nokta-ve-api
seviye: kolay
bolum: Kodun dili
sure: 4
simge: compass
ozet: Oyuncunun yerini sor, canını doldur, havaya ışınla. API sayfasını kendin okumayı öğren.
hedef: Oyuna soru soracak ve emir vereceksin; bilmediğin bir emri API sayfasından okuyup kullanabileceksin.

`p.getName()` "`p`'nin adını ver" diye okunur. **Nokta "onun" demektir.** Solunda bir nesne (oyuncu, dünya, olay), sağında o nesnenin yapabildiği bir iş vardır. O işe **yöntem** denir. Parantez "şimdi yap" anlamına gelir.

İki tür yöntem var:

- **Soranlar** cevap verir: `getName()`, `getHp()`, `isSneaking()`.
- **Yapanlar** bir şeyi değiştirir: `setHp(20)`, `send("...")`.

Adın başı ipucudur: `get` ver, `set` ayarla, `is` evet mi hayır mı.

## Neredeyim
bravo: x doğu batı, y yükseklik, z kuzey güney.

`p.getPosition()` oyuncunun yerini verir. Cevap tek bir sayı değil, içinde üç değer olan bir nesnedir: `x`, `y`, `z`. Bir kutuya koyup içinden okuruz:

```javascript
var pos = p.getPosition();

p.send("Doğu batı: " + pos.x);
```

`pos.x` **parantezsizdir**, çünkü bir iş değil, içeride duran bir değerdir. Yerler ondalıklı gelir, `Math.floor` ile yuvarla.

```gorev
Oyuncunun yerini yuvarlanmış olarak şu biçimde yaz: `Yerin: 12, 70, -4`
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();

    p.send("Yerin: " + Math.floor(pos.x));
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();

    p.send("Yerin: " + Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z));
}
```

```ipucu
Aynı parçayı iki kez daha ekle. Aralarına virgül için `+ ", " +` koy.
```

```ipucu
`"Yerin: " + Math.floor(pos.x) + ", " + Math.floor(pos.y)` buraya kadar x ve y oldu. z'yi sen ekle.
```

```denetim
dene("Üç değer de yazıyor: x, y, z", function (d) {
  d.ben.x = 205.4; d.ben.y = 33; d.ben.z = 48.1;
  d.calistir();
  d.olsun(d.sohbet().length > 0, "Sohbete bir şey gelmedi.");
  d.olsun(/205/.test(d.sonMesaj()) && /33/.test(d.sonMesaj()) && /48/.test(d.sonMesaj()), "Oyuncu başka yere gitti: x 205.4, y 33, z 48.1. Script \"" + d.sonMesaj() + "\" yazdı. Sayıları elle yazma, pos'tan oku.");
});
dene("Sayılar yuvarlanmış", function (d) {
  d.ben.x = 12.7; d.ben.y = 70.5; d.ben.z = -3.2;
  d.calistir();
  d.olsun(/12\D+70\D+-4$/.test(d.sonMesaj().trim()), "\"Yerin: 12, 70, -4\" olmalıydı, \"" + d.sonMesaj() + "\" yazdı. Üçünde de Math.floor kullan.");
});
```

## Canı doldur
bravo: Bir yöntemin cevabını başka bir yönteme verdin.
ortam: {"can": 6, "kontrol": ["can"]}

`p.setHp(20)` canı 20 yapar. Ama bazı oyuncuların en çok canı 20 değildir; bir zırh ya da görev onu 30'a çıkarmış olabilir. O yüzden sayıyı elle yazmak yerine oyuna **sorarız**.

Bir yöntemin cevabı, başka bir yöntemin parantezine yazılabilir:

```javascript
p.send(p.getName());
```

```gorev
Oyuncunun canını tamamen doldur. En çok canı kaç olursa olsun çalışsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§aİyileştin!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.setHp(p.getMaxHp());
    p.send("§aİyileştin!");
}
```

```ipucu
En çok canı veren yöntem `p.getMaxHp()`. Bunu `setHp` parantezinin içine koy.
```

```denetim
dene("Canı 6 olan 20'ye çıkıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 20, "Script bitince can " + d.ben.can + ". 20 olmalıydı.");
}, { can: 6 });
dene("En çok canı 30 olan 30'a çıkıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 30, "En çok canı 30 olan oyuncunun canı " + d.ben.can + " oldu. Sayıyı elle yazmak yerine p.getMaxHp() kullan.");
}, { can: 4, enCok: 30 });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.setHp(20);
}
```

## İmza okuma: havaya ışınla
bravo: İmzayı okuyup bilmediğin bir emri kullandın. API sayfasının tamamı böyle okunur.

Mappet'te yedi yüzden fazla yöntem var, kimse ezbere bilmez. Hepsi [API sayfalarında](api/index.md) bir **imza** ile yazılıdır:

```text
void setPosition(double x, double y, double z)
```

| Parça | Anlamı |
| --- | --- |
| `void` | Cevap vermez, yalnızca yapar. |
| `setPosition` | Adı. Harfi harfine yazılır. |
| `double x, double y, double z` | Üç sayı ister, bu sırayla. `double` ondalıklı sayı demektir. |

Kullanırken `double` yazılmaz, yalnızca değerler verilir: `p.setPosition(10, 64, 20);`

```gorev
Oyuncuyu bulunduğu yerin **5 blok üstüne** taşı. x ve z aynı kalsın. Sonra düşüşünü izle; canı biraz azalırsa şaşırma, oyunda da öyle olur.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();

    // buraya setPosition satırını yaz
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();

    p.setPosition(pos.x, pos.y + 5, pos.z);
}
```

```ipucu
Üç değer istiyor: x, y, z. Yükseklik ortadaki y. Onun dışındakiler olduğu gibi kalacak.
```

```ipucu
`p.setPosition(pos.x, ... , pos.z);` ortadaki yere `pos.y + 5` yaz.
```

```denetim
dene("Oyuncu 5 blok yukarı çıkıyor", function (d) {
  d.ben.x = 3.5; d.ben.y = 64; d.ben.z = 8.5;
  d.calistir();
  d.olsun(d.ben.y !== 64, "Oyuncu yerinden kıpırdamadı. p.setPosition çağırdın mı?");
  d.olsun(Math.abs(d.ben.y - 69) < 0.01, "Yükseklik 64'ten " + d.ben.y + " oldu, 69 olmalıydı.");
});
dene("x ve z değişmiyor", function (d) {
  d.ben.x = 3.5; d.ben.y = 80; d.ben.z = 8.5;
  d.calistir();
  d.olsun(d.ben.x === 3.5 && d.ben.z === 8.5, "Oyuncu yana da kaydı: x " + d.ben.x + ", z " + d.ben.z + ". Yerlerine pos.x ve pos.z yaz.");
  d.olsun(Math.abs(d.ben.y - 85) < 0.01, "Yüksekliği 80 olan oyuncu " + d.ben.y + " oldu. Sayıyı elle yazma, pos.y + 5 kullan.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    p.setPosition(3.5, 69, 8.5);
}
```

## Bilmediğin bir emir
bravo: Bu emri sana kimse anlatmadı, imzasından çıkardın.

Şimdi sıra tamamen sende. Oyuncuya deneyim puanı veren yöntemin imzası şu:

```text
void addXp(int points)
```

`int` tam sayı demektir.

```gorev
Oyuncuya 10 deneyim puanı ver. Envanter çubuğunun üstündeki yeşil çizgiye bak.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.addXp(10);
}
```

```ipucu
`void`: cevap vermiyor, kutuya koymaya gerek yok. Tek bir bilgi istiyor: kaç puan.
```

```denetim
dene("Oyuncu 10 deneyim puanı alıyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye > 0 || d.ben.xp > 0, "Oyuncunun deneyimi değişmedi.");
  d.olsun(d.ben.seviye === 1 && d.ben.xp === 3, "Verilen puan 10 değil.");
});
```

## Kendini sına
API sayfasında şu imzayı gördün:

```text
boolean isSneaking()
```

`boolean` "evet ya da hayır" demektir (`true` / `false`). Bu yöntem ne yapar?

```secenek
- [ ] Oyuncuyu eğilmeye zorlar :: Zorlasaydı adı set ile başlar ve void olurdu. is ile başlayanlar yalnızca sorar.
- [x] Oyuncu eğiliyor mu diye sorar, evet ya da hayır cevabı verir :: Doğru. Sıradaki derste bu cevaba göre karar vereceğiz.
- [ ] Oyuncunun eğilme hızını sayı olarak verir :: Sayı verseydi başında int, float ya da double yazardı.
```

## Son

- Nokta "onun" demektir: `nesne.yöntem(bilgiler)`.
- `get` ve `is` sorar, `set` değiştirir.
- İmzada soldaki kelime cevabın türü, parantezin içi istenen bilgilerdir.
- Bilmediğin emri [API sayfalarında](api/index.md) ya da sitenin aramasında bulursun.
