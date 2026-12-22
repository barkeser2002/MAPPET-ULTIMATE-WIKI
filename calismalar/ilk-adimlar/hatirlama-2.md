# İlk adım A9: Hatırlama: state

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hatirlama.md)

## Bir kez olsun

"Yalnızca ilk seferde" demek için deftere işaret koy ve bir dahaki sefere işarete bak:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();

    if (defter.has("ders_hediye"))
    {
        p.send("§7Hediyeni daha önce almıştın.");
        return;
    }

    defter.setNumber("ders_hediye", 1);                 // önce işaretle
    p.giveItem(mappet.createItem("minecraft:cake", 1));  // sonra ver
    p.send("§dHoş geldin hediyen!");
}
```

Önce işaretlemek bir alışkanlıktır: ikinci satırda bir şey ters giderse oyuncu hediyeyi defalarca alamaz.

## Ortak defter

```javascript
function main(c)
{
    var toplam = c.getServer().getStates().add("ders_toplam", 1);

    c.send("§6Bu düğmeye sunucuda toplam " + Math.floor(toplam) + " kez basıldı.");
}
```

`add` hem artırır hem yeni değeri geri verir. `c.send` çevrimiçi herkese yazar.

## Anahtar adları

Bütün scriptler aynı defteri kullanır. `puan` adını iki script birden kullanırsa birbirinin kaydını bozar. Adın başına scriptin adını koy: `market_puan`, `parkur_puan`.

## Defterin içine bakmak

Script "kaydetmedi" sandığında önce buraya bak:

```
/mp state print @s
/mp state clear @s ders_hediye
```

İlki kendi kayıtlarını listeler, ikincisi hediye işaretini siler; böylece scripti ilk kez kullanan biri gibi yeniden deneyebilirsin.

## Kendini sına

1. Puan 50'yi geçince bir kerelik "50 puan ödülü" ver. İki kayıt gerekir: puan ve ödül işareti.
2. Oyuncunun en sevdiği rengi `setString` ile sakla, sonraki çalıştırmada o renkle selamla.
3. `sifirla` adında ikinci bir fonksiyon yaz; puanı ve işareti silsin.
