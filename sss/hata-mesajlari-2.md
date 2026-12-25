# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/8 · [önceki](hata-mesajlari.md) · [sonraki](hata-mesajlari-3.md)

Script **adı** yanlışsa mesaj çıkmayabilir, komut sessizce biter. Hiç tepki yoksa önce adı denetle.

## "has no main function" diyor ama fonksiyon yerinde

Mappet 1.3.38 ve üstünde fonksiyon yoksa ya da yazım hatası yüzünden dosya yüklenemediyse çıkar. Yazım hatası yalnız ilk çalıştırmada görünür; sonra `/mp script errors <ad>` ile bak. Öteki hatalar `... scripti hata verdi:` (`Script ... failed:`) diye gelir. Eski sürümlerde mesajın **sonuna** bak:

| Sonunda yazan | Gerçek neden |
| --- | --- |
| `NoSuchMethodException: No such function ...` | Fonksiyon yok, adı farklı ya da dosya yüklenememiş. |
| `NullPointerException: ...` | Fonksiyon çalıştı, içinden bir Mappet çağrısı boş değer yüzünden patladı. |
| `ClassCastException: ...` | Fonksiyon çalıştı, bir çağrıya yanlış türde değer verildi. |
| `IllegalArgumentException: ...` | Fonksiyon çalıştı, verilen değer kabul edilmedi. Devamı nedenini yazar; yeni sürümde yalnız neden yazılır, `IllegalArgumentException` adı görünmez. |

Eski sürümde komut, JavaScript hatası dışındaki her Java hatasını aynı cümleyle bildirir. İki sürümde de bu mesajda satır numarası yoktur; yerini bulmak için şüpheli satırların arasına `p.send("1")`, `p.send("2")` koy ya da şüpheli parçayı sar:

```javascript
function main(c)
{
    var p = c.getSubject();
    var dunya = c.getWorld();
    var pos = p.getPosition();

    try
    {
        var at = dunya.spawnEntity("minecraft:at", pos.x, pos.y, pos.z);     // yanlış ad: null döner

        p.mount(at);                                                         // boş değere binilemez
    }
    catch (e) { p.send("§cat çağırma: " + e); }
}
```
