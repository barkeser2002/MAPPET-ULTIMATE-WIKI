# Rehber: Event'i scriptle oluştur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](event-olusturma-2.md)

Event, sırayla çalışan adımlardan oluşan bir akıştır: komut çalıştır, bekle, koşula bak, script çağır. Panelde düğüm düğüm çizmek yerine adımları scriptte yazabilirsin. Sonuç sıradan bir event'tir; **Olaylar** panelinde açılır ve düzenlenir.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## En kısa event

```javascript
function main(c)
{
    c.getServer().getEvents().set("hosgeldin", mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .timer(40)
        .command("/tell @s İyi oyunlar"));
}
```

Scripti çalıştır, sonra event'i kendi üstünde dene: `/mp event trigger @s hosgeldin`.

- Adımlar yazdığın sırayla çalışır.
- `timer` bekletir; 20 tik bir saniyedir, en az 1 olabilir.
- `set` event'i oluşturur, varsa değiştirir. Aynıysa dosyaya dokunmaz.
- Event kendi kendine başlamaz. Bir tetiğe bağlaman gerekir: [sunucu ayarını scriptle kur](sunucu-ayari.md).

## Koşul: devam et ya da dur

`condition` tek değerle yazılırsa kapı gibi çalışır. İfade doğru değilse event burada biter.

```javascript
var odul = mappet.createEventBuilder()
    .condition("state(\"seviye\", subject) >= 5")
    .command("/give @s minecraft:diamond")
    .command("/tell @s Seviye ödülün geldi");

c.getServer().getEvents().set("odul", odul);
```

- `state("ad", subject)` olayı başlatan oyuncunun state'ini, `state("ad")` sunucunun state'ini okur.
- Koşulda `"@s"` çalışmaz. Komut adımında çalışır.
- Başarısız olan komut da event'i durdurur; ardındaki adımlar çalışmaz.
