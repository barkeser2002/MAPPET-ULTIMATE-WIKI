# Hata avı H6: Başkasının hedefine giden yetenek

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ortak-degisken.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (p.isSneaking())
    {
        var isin = p.rayTrace(30);

        if (isin && isin.isEntity())
        {
            st.setString("isaret_id", String(isin.getEntity().getUniqueId()));
            p.sendActionBar("§eİşaretlendi.");
        }

        return;
    }

    var hedef = c.getServer().getEntity(String(st.getString("isaret_id")));

    if (!hedef) { p.sendActionBar("§7Önce birini işaretle."); return; }

    var hp = hedef.getPosition();

    p.setPosition(hp.x, hp.y, hp.z);
    p.sendActionBar("§a" + st.add("isaret_sayi", 1) + ". ışınlanman");
}
```

## Ders

- Oyuncuya ait her şey oyuncunun state'ine gider. Kalıcıdır ve oyuncu başınadır.
- Varlık saklama, kimliğini sakla; gerektiğinde `getEntity` ile yeniden bul. Bulunamazsa hedef artık yok demektir.
- En üstteki `var` yalnızca sabitler için güvenlidir (`var MENZIL = 30`). Geçici ama oyuncuya özel veri gerekiyorsa adı anahtara ekle: `mappet.set("isaret." + ad, ...)`, bkz. [geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md).
- Tek oyuncuyla denenen kod bu hatayı hiç göstermez. Oyuncuya özel veri tutan her scripti iki hesapla dene.
