# Hata avı H4: Kaybolan değer

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](deger-sirasi-2.md)

**Düzey:** orta · **Konu:** [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md)

## Hatalı kod

```javascript
function main(c)
{
    c.scheduleScript("patlat", 40);
    c.setValue("guc", 4);
    c.getSubject().sendActionBar("§c2 saniye sonra patlayacak!");
}

function patlat(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var guc = c.getValue("guc");

    c.getWorld().explode(p, pos.x, pos.y, pos.z, guc, false, false);
}
```

## Belirti

İki saniye sonra patlama olmuyor; bunun yerine `patlat` fonksiyonunda hata çıkıyor. Araya `p.send("guc = " + guc)` konunca `guc = null` yazıyor.

## İpucu

`main` içindeki iki satırın yerini değiştir ve yeniden dene.

## Neden

`scheduleScript` çağrıldığı anda olay nesnesinin bir kopyasını alır: özne, object ve o ana kadar konmuş değerler. Zamanlanan fonksiyon bu kopyayı görür. `setValue` zamanlamadan sonra çağrıldığı için kopyada `guc` yoktur.

Aynı nedenle zamanlanan fonksiyonun `setValue` ile yaptığı değişiklik de onu zamanlayan fonksiyona geri dönmez; her çağrı kendi kopyasıyla çalışır.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    c.setValue("guc", 4);                    // önce değer
    c.scheduleScript("patlat", 40);          // sonra zamanlama
    p.sendActionBar("§c2 saniye sonra patlayacak!");
}

function patlat(c)
{
    var p = c.getSubject();
    var guc = c.getValue("guc");

    if (!p || guc === null) return;

    var pos = p.getPosition();

    c.getWorld().explode(p, pos.x, pos.y, pos.z, guc, false, false);
}
```
