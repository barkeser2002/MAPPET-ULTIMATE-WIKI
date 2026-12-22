# Örnek: Kimlik kartı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kimlik-karti-3.md) · [sonraki](kimlik-karti-5.md)

## Kod (devam)

```javascript
function goster(c, p)
{
    var st = p.getStates();

    if (!st.has("rp_kimlik_no")) { p.send("§cKimliğin yok. Çıkarmak için: §f!kimlik"); return; }

    var pos = p.getPosition(), yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, UZAKLIK);
    var satirlar = [
        "§8§m                              ",
        "§6§lKİMLİK KARTI §7No: §f" + Math.floor(st.getNumber("rp_kimlik_no")),
        "§7Ad Soyad: §f" + st.getString("rp_ad") + " " + st.getString("rp_soyad"),
        "§7Yaş: §f" + Math.floor(st.getNumber("rp_yas")) + "   §7Meslek: §f" + (String(st.getString("rp_meslek")) || "yok"),
        "§8§m                              "
    ];

    for (var i = 0; i < yakin.size(); i++)
    {
        var e = yakin.get(i);

        if (e.isPlayer()) satirlar.forEach(function (s) { e.send(s); });
    }
}
```

## Ayarlar

- `UZAKLIK`: kartı kaç blok içindekiler görür.
- `DEGISTIRME_BEDELI`: ad ya da yaş değiştirme ücreti.
- Yaş sınırı iki yerde yazar: `form` içindeki `limit(18, 90, true)` ve `handler` içindeki kontrol. İkisini birlikte değiştir.

## Nasıl çalışır

- Formdaki sınırlar yalnız istemcidedir. `handler` adı, soyadı ve yaşı sunucuda yeniden denetler, yalnız harfe izin verir.
- `adDuzelt` büyük ve küçük harfi elle düzeltir. JavaScript'in `toUpperCase` ve `toLowerCase` yöntemleri Türkçe i, I ve İ harflerini yanlış çevirir.
- Kimlik numarası sunucu state'indeki `rp_kimlik_sayac` sayacından gelir ve ad değişince aynı kalır.
- `rp_ad` ve `rp_soyad` ortak state'lerdir, başka scriptler de oyuncunun roleplay adını buradan okuyabilir.
