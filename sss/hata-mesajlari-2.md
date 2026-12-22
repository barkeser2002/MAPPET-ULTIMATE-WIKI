# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/7 · [önceki](hata-mesajlari.md) · [sonraki](hata-mesajlari-3.md)

## "has no main function" diyor ama fonksiyon yerinde

Bu mesaj iki ayrı durumda çıkar ve ikincisi yanıltır. Mesajın **sonuna** bak:

| Sonunda yazan | Gerçek neden |
| --- | --- |
| `NoSuchMethodException: No such function ...` | Fonksiyon gerçekten yok ya da adı farklı yazılmış. |
| `NullPointerException: ...` | Fonksiyon çalıştı, içinden bir Mappet çağrısı boş değer yüzünden patladı. |
| `ClassCastException: ...` | Fonksiyon çalıştı, bir çağrıya yanlış türde değer verildi. |
| `IllegalArgumentException: ...` | Fonksiyon çalıştı, verilen değer kabul edilmedi. Devamı nedenini yazar. |

Komut, JavaScript hatası dışındaki her Java hatasını aynı cümleyle bildirir. Bu mesajda satır numarası yoktur; yerini bulmak için şüpheli satırların arasına `p.send("1")`, `p.send("2")` koy ya da şüpheli parçayı sar:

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
