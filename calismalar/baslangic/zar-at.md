# Çalışma B2: Zar at: rastgele sayı, başlık ve ses

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](zar-at-2.md)

**Düzey:** başlangıç · **Süre:** 10 dk · **Önce oku:** [mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md), [ses çalma](../../rehberler/efektler/ses-calma.md)

## Görev

İki zar atan bir script yaz:

- Sonucu aksiyon çubuğunda göster: `Zar: 3 + 5 = 8`.
- İki zar aynı gelirse ekran ortasında "ÇİFT!" başlığı çıksın ve bir ses çalsın.
- Çift atışları oyuncunun state'inde say.

## İpuçları

- `Math.random()` 0 ile 1 arasında (1 hariç) sayı verir. 1 ile 6 arası tam sayı: `Math.floor(Math.random() * 6) + 1`.
- Sesi dünyada çalarsan yakındaki herkes duyar; konum olarak oyuncunun konumunu ver.

## Çözüm

```javascript
function zar()
{
    return Math.floor(Math.random() * 6) + 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var a = zar(), b = zar();

    p.sendActionBar("§7Zar: §f" + a + " + " + b + " = §e" + (a + b));

    if (a !== b) return;

    var cift = Math.floor(p.getStates().add("zar_cift", 1));
    var pos = p.getPosition();

    p.sendTitle("§6ÇİFT!");
    p.sendSubtitle("§7Toplam çift atışın: " + cift);
    c.getWorld().playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 1.0, 1.2);
}
```

## Neden böyle

- `zar` ayrı bir fonksiyon. Aynı hesabı iki kez yazmak yerine iki kez çağırıyoruz; yarın 20 yüzlü zar istersen tek yeri değiştirirsin.
- `(a + b)` parantez içinde. Parantezsiz yazarsan JavaScript sayıları dizgiye ekler ve `3 + 5 = 35` görürsün.
- `if (a !== b) return;` erken çıkıştır. Asıl iş iç içe `if` bloklarına gömülmez, okunması kolay kalır.
- Ses adı `minecraft:` önekiyle tam yazılır. Yanlış ad hata vermez, yalnızca ses çıkmaz.
