# Hata avı H15: 5 altına 1 ekleyince 51

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yazi-toplama-2.md)

**Düzey:** başlangıç · **Konu:** değer türleri · **Önceki:** [A4](../ilk-adimlar/degiskenler.md)

## Hatalı kod

```javascript
// player_chat tetikleyicisi: "!bagis 5"
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!bagis") return;

    c.cancel();

    var miktar = parca[1];
    var yeni = miktar + 1;                    // her bağışa 1 altın bizden

    p.send("§aBağış: " + yeni);
    c.getServer().getStates().add("kasa", yeni);
}
```

## Belirti

`!bagis 5` yazınca sohbette "Bağış: 51" görünüyor ve kasaya 51 ekleniyor.

## İpucu

`split` sana ne döndürür: sayı mı, yazı mı? `+` işaretinin iki işi olduğunu hatırla.

## Neden

Sohbetten gelen her şey yazıdır; `parca[1]` da `5` sayısı değil `"5"` yazısıdır. `+` işaretinin bir yanında yazı varsa toplamaz, **birleştirir**: `"5" + 1` sonucu `"51"` olur. `-`, `*` ve `/` ise yazıyı sayıya çevirmeyi dener; bu yüzden hata yalnızca toplamada görünür.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!bagis") return;

    c.cancel();

    var miktar = parseInt(parca[1], 10);

    if (isNaN(miktar) || miktar < 1 || miktar > 1000)
    {
        p.send("§cKullanım: !bagis <1-1000>");
        return;
    }

    var yeni = miktar + 1;

    p.send("§aBağış: " + yeni);
    c.getServer().getStates().add("kasa", yeni);
}
```
