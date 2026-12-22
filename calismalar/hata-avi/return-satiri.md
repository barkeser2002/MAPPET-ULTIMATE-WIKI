# Hata avı H19: Boş dönen fonksiyon

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](return-satiri-2.md)

**Düzey:** orta · **Konu:** ES5 yazımı · **Önceki:** [A7](../ilk-adimlar/kendi-fonksiyonun.md)

## Hatalı kod

```javascript
function ayarlar()
{
    return
    {
        hasar: 6
    };
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§7Hasar: " + ayarlar().hasar);
}
```

## Belirti

Script kaydedilirken hata yok. Çalışınca: `TypeError: Cannot read property "hasar" from undefined`. Hatanın gösterdiği satır `ayarlar` içinde değil, çağrıldığı yerde.

## İpucu

Hata "undefined'ın hasar'ı olmaz" diyor. `ayarlar()` ne döndürmüş?

## Neden

JavaScript satır sonunda cümle bitmiş görünüyorsa noktalı virgülü kendisi koyar. `return` tek başına geçerli bir cümledir, bu yüzden satır `return;` diye okunur ve fonksiyon hiçbir şey döndürmeden çıkar. Alttaki `{ hasar: 6 }` ise hiç çalışmayan bir bloktur; `hasar:` orada bir etiket sayılır ve hata da vermez.

Süslü parantezi alt satıra yazma alışkanlığı fonksiyonlarda ve `if`'lerde sorunsuzdur, `return` ile nesne döndürürken değildir.

## Düzeltilmiş

```javascript
function ayarlar()
{
    return {
        hasar: 6
    };
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§7Hasar: " + ayarlar().hasar);
}
```
