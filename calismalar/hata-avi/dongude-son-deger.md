# Hata avı H18: Üç kez "Başla"

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongude-son-deger-2.md)

**Düzey:** orta · **Konu:** kapanış (closure) · **Önceki:** [A11](../ilk-adimlar/bekletme.md), [B5](../baslangic/geri-sayim.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var yazilar = ["3", "2", "1", "Başla"];

    for (var i = 0; i < yazilar.length; i++)
    {
        c.scheduleScript(i * 20 + 1, function (e)
        {
            p.sendTitle("§e" + yazilar[i]);
        });
    }
}
```

## Belirti

Saniyede bir başlık çıkıyor, ama dördünde de `undefined` yazıyor.

## İpucu

İlk zamanlanan fonksiyon çalıştığı anda döngü çoktan bitmiş durumda. O anda `i` kaç?

## Neden

Zamanlanan fonksiyon `i`'nin **değerini** değil, `i` **değişkeninin kendisini** taşır. Döngü bir anda biter ve `i` 4 olarak kalır. Bir saniye sonra çalışan fonksiyon o değişkene bakar ve `yazilar[4]` ister; öyle bir eleman yoktur.

`var` ile tanımlanan değişken fonksiyon başına bir tanedir; döngünün her turu için ayrı bir `i` oluşmaz. Yeni JavaScript'te bunu `let` çözer, ama Mappet'in eski sürümü `let` okuyamaz, yeni sürümünde de bu davranış denenmedi. Aşağıdaki yol her sürümde çalışır.

## Düzeltilmiş

```javascript
function goster(c, p, yazi, tick)
{
    c.scheduleScript(tick, function (e) { p.sendTitle("§e" + yazi); });
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var yazilar = ["3", "2", "1", "Başla"];

    for (var i = 0; i < yazilar.length; i++) goster(c, p, yazilar[i], i * 20 + 1);
}
```
