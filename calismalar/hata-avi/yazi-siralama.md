# Hata avı H22: 100 puan, 20 puanın altında

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yazi-siralama-2.md)

**Düzey:** başlangıç · **Konu:** diziler · **Önceki:** [A8](../ilk-adimlar/tekrar-ve-diziler.md), [O8](../orta/siralama-tablosu.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var puanlar = [100, 20, 9, 45, 1000];

    puanlar.sort();
    puanlar.reverse();

    p.send("§6En iyi üç: §f" + puanlar.slice(0, 3).join(", "));
}
```

## Belirti

Beklenen `1000, 100, 45`. Yazan: `9, 45, 20`.

## İpucu

Sıralanmış hali `100, 1000, 20, 45, 9`. Bunu bir sözlükteki kelimeler gibi oku.

## Neden

`sort` hiçbir şey söylenmezse elemanları yazıya çevirip harf harf karşılaştırır. Yazı olarak `"9"`, `"45"`ten büyüktür, çünkü ilk karakteri büyüktür. Tek basamaklı sayılarla denerken doğru görünür, bu yüzden hata sonradan fark edilir.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var puanlar = [100, 20, 9, 45, 1000];

    puanlar.sort(function (a, b) { return b - a; });      // büyükten küçüğe

    p.send("§6En iyi üç: §f" + puanlar.slice(0, 3).join(", "));
}
```
