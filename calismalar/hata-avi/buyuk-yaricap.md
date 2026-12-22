# Hata avı H23: Büyütünce kimseyi bulmayan tarama

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](buyuk-yaricap-2.md)

**Düzey:** orta · **Konu:** [yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md) · **Önceki:** [B8](../baslangic/yakindakileri-say.md)

## Hatalı kod

```javascript
var YARICAP = 60;          // 20 ile çalışıyordu, büyüttük

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = p.getPosition();
    var liste = c.getWorld().getEntities(s.x, s.y, s.z, YARICAP);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isPlayer() || e.isNPC() || !e.isLivingBase()) continue;

        e.damageAs(p, 10);
    }

    p.sendActionBar("§eTarama bitti.");
}
```

## Belirti

20 blokta çalışan yetenek 60 yapılınca tamamen durdu. Yanı başındaki yaratığa bile işlemiyor. Hata yok, "Tarama bitti" yazısı geliyor.

## İpucu

Döngü kaç kez dönüyor? `liste.size()` değerini yazdır.

## Neden

`getEntities` yarıçapı 50'den büyükse hiç arama yapmaz ve **boş liste** döndürür. Kutu biçiminde de (`x1, y1, z1, x2, y2, z2`) bir kenar 100'ü geçerse aynısı olur. Sınır, bir scriptin yanlışlıkla bütün haritayı taramasını önlemek içindir, ama aşıldığını söylemez.

Tarama kutusunun bir köşesi yüklenmemiş bölgeye düşerse de sonuç boş gelebilir.
