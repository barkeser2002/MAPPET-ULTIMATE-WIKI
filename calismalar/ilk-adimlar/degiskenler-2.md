# İlk adım A4: Değişkenler: sayı, yazı ve birleştirme

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](degiskenler.md)

## Hesap

`+`, `-`, `*` (çarpma), `/` (bölme) ve `%` (bölmeden kalan) vardır. Bölme ondalıklı sonuç verebilir; oyuncuya göstermeden önce yuvarla:

```javascript
function main(c)
{
    var p = c.getSubject();
    var can = p.getHp();
    var enCok = p.getMaxHp();
    var yuzde = Math.floor(can / enCok * 100);

    p.send("§cCanın: §f" + Math.floor(can) + " / " + Math.floor(enCok));
    p.send("§7Yüzde " + yuzde + ", yani " + (can / 2).toFixed(1) + " kalp");
}
```

- `Math.floor(3.9)` aşağı yuvarlar: 3. `Math.ceil` yukarı, `Math.round` en yakına yuvarlar.
- `toFixed(1)` sayıyı virgülden sonra tek basamakla yazıya çevirir.
- Minecraft'ta bir kalp iki candır; bu yüzden ikiye bölünüyor.

## Bir kez yaz, çok kez kullan

Değiştirmek isteyeceğin sayıları dosyanın en üstüne, büyük harfli adlarla koy. Scriptin ayarları tek yerde durur:

```javascript
var FIYAT = 12;
var ADET = 3;

function main(c)
{
    var p = c.getSubject();

    p.send("§e" + ADET + " tane alırsan §6" + (FIYAT * ADET) + " altın §eöder.");
}
```

En üste yalnızca hiç değişmeyen değerleri koy. Oyuncuya ait bilgi oraya yazılırsa bütün oyuncular aynı kutuyu paylaşır; doğrusu [A9](hatirlama.md)'da.

## Kendini sına

1. Tam canla canın farkını "Eksik can: 6" diye yaz.
2. `var saniye = 200;` için "3 dakika 20 saniye" yazdır. İpucu: `Math.floor(saniye / 60)` ve `saniye % 60`.
3. Şu satır ne yazar, neden: `p.send("Yaş: " + 10 + 5);`
