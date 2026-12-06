# Rehber: Sağ tıkın üç tetikleyicisi

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sag-tik-2.md)

Oyuncu sağ tıkladığında üç tetikleyiciden yalnızca biri çalışır:

- `InteractWithAir`: erişim mesafesinde ne blok ne varlık varken.
- `InteractWithBlock`: bir bloğa bakarken.
- `InteractWithEntity`: bir varlığa bakarken.

Mappet kaynağında havaya tıklama için açık bir denetim vardır: bakış doğrusu erişim mesafesi içinde bir bloğa değiyorsa ya da o doğru üzerinde bir varlık varsa `InteractWithAir` çalışmaz. Yani yalnızca bu tetikleyiciyi dolduran eşya, oyuncu yere ya da duvara bakarken tepki vermez.

Arşivdeki dağılım bunu gösteriyor:

- 2.455 eşyada üç tetikleyici birlikte dolu ve içlerinde aynı bloklar var. Script bloklarının hemen hepsi (500 bloğun 486'sı) üç tetikleyiciye üçer kopya olarak konmuş.
- 702 eşyada yalnızca `InteractWithAir` dolu. Bunlar bloğa bakarken çalışmaz; bazen bilerek (yanlışlıkla sandık açarken tetiklenmesin diye), çoğu zaman unutulduğu için.
- 172 eşyada hava ve blok dolu, varlık boş: oyuncuya ya da NPC'ye bakarken çalışmaz.

## Her yerde çalışan eşya

Yetenek "tıkla ve çalışsın" türündeyse aynı script bloğunu üç tetikleyiciye de ekle. Script tarafında fark gözetmen gerekmez; subject üçünde de tıklayan oyuncudur.

Bloğa tıklamanın asıl etkisini (kapı açma, blok koyma) engellemek istersen scriptte iptal et:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (c.getValue("block") !== null) c.cancel();   // sandık açılmasın, blok konmasın

    yetenek(c, p);
}
```
