# Örnek: Gelişen silah

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](gelisen-silah-3.md)

```javascript
function kutla(c, p, seviye)
{
    var m = govde(p);

    p.sendTitle("§6Seviye " + seviye);

    for (var i = 0; i < OZELLIKLER.length; i++)
    {
        if (OZELLIKLER[i].seviye === seviye) p.sendSubtitle(OZELLIKLER[i].ad);
    }

    fx(c.getWorld(), "totem", m, 40, 0.4, 0.4);
    ses(c.getWorld(), "entity.player.levelup", m, 1, 0.8);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `govde`, `hedefMi`, `canlilar`, `fx`, `toz`, `nokta`, `halka`, `ses`, `cubuk`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Kayıt state'te değil eşyanın NBT etiketindedir (`gs_seviye`, `gs_xp`). `getData()` etiketin kendisini verir; yazılan sayı eşyaya işler, `setMainItem` değişikliği oyuncuya bildirir.
- `getInt` olmayan anahtarda 0 verir. `Math.max(1, ...)` yeni silahı 1. seviyeden başlatır, ayrı bir kurulum gerekmez.
- Ek hasar `damageAs` ile değil `setHp` ile, vuruştan hemen önce düşülür: canlılar hasardan sonra yarım saniye korunduğu için ayrı bir küçük vuruş hiç işlemezdi. Can en az 1 bırakılır, öldüren vuruş hep silahın kendisi olur. Bu hasar zırhı saymaz.

## Genişletme fikirleri

- Aynı hedefe vurup durarak seviye kasmayı önle: son hedefin kimliğini ve sayısını tut, 10 vuruştan sonra deneyim verme.
- Seviyeyi büyüye çevir: NBT'deki `ench` listesini seviyeye göre yaz.
- Oyuncuya bağlı yap: ilk vuruşta `gs_sahip` yaz, başkası vurunca uyar ve çalışma.

## İlgili sayfalar

- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
- [Eşya oluşturma, ad ve açıklama](../../rehberler/envanter/esya-olusturma.md)
- [Proje P4: Seviye sistemi](../../calismalar/projeler/seviye-sistemi.md)
