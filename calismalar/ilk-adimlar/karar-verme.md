# İlk adım A6: Karar verme: if ve else

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](karar-verme-2.md)

**Süre:** 20 dk · **Önceki:** [A5](nokta-ve-api.md) · **Sonraki:** [A7](kendi-fonksiyonun.md)

## Eğer, değilse

```javascript
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 10)
    {
        p.send("§cCanın az, bir şeyler ye.");
    }
    else
    {
        p.send("§aSağlığın yerinde.");
    }
}
```

`if` parantezindeki soru doğruysa ilk süslü parantezin içi, değilse `else` kısmı çalışır. `else` zorunlu değildir. Üçüncü bir durum için araya `else if (...)` eklenir; ilk doğru olan çalışır, kalanlar atlanır.

## Soru işaretleri

| Yazım | Soru |
| --- | --- |
| `a === b` | Eşit mi? |
| `a !== b` | Farklı mı? |
| `a < b`, `a > b` | Küçük mü, büyük mü? |
| `a <= b`, `a >= b` | Küçük ya da eşit mi, büyük ya da eşit mi? |
| `soru1 && soru2` | İkisi de doğru mu? (ve) |
| `soru1 \|\| soru2` | En az biri doğru mu? (veya) |
| `!soru` | Tersi (değil) |

Tek `=` soru sormaz, kutuya değer koyar. `if (a = 5)` yazmak en sık yapılan hatalardandır; hata vermez ama her zaman doğru çıkar ([hata avı H14](../hata-avi/tek-esittir.md)).

Yazı karşılaştırırken önce `String(...)` içinden geçir: `if (String(p.getName()) === "Ali")`.

## Kapıda duran koruma

Bir script oyuncu olmadan da çalıştırılabilir: komut bloğundan, bir NPC'den, konsoldan. O zaman `p.send` hata verir. Bu yüzden wiki'deki hemen her script şöyle başlar:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;     // oyuncu yoksa ya da oyuncu değilse hemen çık

    p.send("Buraya yalnızca oyuncular gelir.");
}
```

`return` "bu işi burada bitir" demektir. `!p` "p boş mu" diye sorar; boşsa ikinci soruya hiç geçilmez.
