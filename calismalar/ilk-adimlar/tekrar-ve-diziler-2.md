# İlk adım A8: Tekrar: for döngüsü ve diziler

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tekrar-ve-diziler.md)

- Dört elemanlı dizide sıralar 0, 1, 2, 3'tür. `ODULLER[4]` boştur (`undefined`).
- `Math.random()` 0 ile 1 arasında bir sayı verir. Uzunlukla çarpıp aşağı yuvarlayınca geçerli bir sıra çıkar. Dizi uzarsa kod değişmez.
- Diziye eleman eklemek: `dizi.push(deger)`. İçinde var mı: `dizi.indexOf(deger) !== -1`.

## Bütün oyuncuları gezmek

`c.getServer().getAllPlayers()` çevrimiçi oyuncuların listesini verir. Bu bir JavaScript dizisi değil, Java listesidir; uzunluğu `size()`, elemanı `get(i)` ile alınır:

```javascript
function main(c)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i);

        o.send("§6[Duyuru] §fEtkinlik başlıyor!");
        o.playStaticSound("minecraft:block.note.pling", 1.0, 1.0);
    }
}
```

Kural basit: köşeli parantezle kendin yazdıysan `length` ve `[i]`, Mappet'ten geldiyse `size()` ve `get(i)`.

## Atla ve bitir

Döngü içinde `continue;` "bu turu geç", `break;` "döngüyü bitir" demektir. Çoğu zaman istenmeyenleri elemek için kullanılır: `if (o.getHp() >= o.getMaxHp()) continue;`

## Kendini sına

1. 10'dan 1'e geriye say: başlangıç 10, koşul `i >= 1`, her turda `i--`.
2. Canı yarının altında olan her oyuncunun canını doldur ve kaç kişiyi iyileştirdiğini söyle.
3. `i <= ODULLER.length` yazarsan ne olur? Dene ve son satıra bak.
4. Ödüllere adet ekle; her eleman yazı yerine küçük bir tablo olsun: `[{ id: "minecraft:apple", adet: 3 }, { id: "minecraft:diamond", adet: 1 }]`. Elemana `ODULLER[i].id` ve `ODULLER[i].adet` diye ulaşılır.
