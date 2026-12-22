# Örnek: Bilgi çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](bilgi-cubugu-2.md)

## Kod (devam)

```javascript
function parca(p, tur)
{
    if (tur === "can")
    {
        var oran = p.getHp() / p.getMaxHp();

        return (oran > 0.5 ? "§a" : (oran > 0.25 ? "§e" : "§c")) + Math.ceil(p.getHp()) + " can";
    }

    if (tur === "aclik") return "§6" + p.getHunger() + " tokluk";
    if (tur === "yon") return "§b" + YONLER[((Math.round(p.getYaw() / 45) % 8) + 8) % 8];

    if (tur === "konum")
    {
        var k = p.getPosition();

        return "§f" + Math.floor(k.x) + " " + Math.floor(k.y) + " " + Math.floor(k.z);
    }

    // Oyun günü 24000 tick'tir ve 0 değeri sabah 06:00'dır
    var dk = Math.floor(((Number(p.getWorld().getTime()) + 6000) % 24000) * 60 / 1000);
    var sa = Math.floor(dk / 60);

    dk = dk % 60;

    return "§7" + (sa < 10 ? "0" : "") + sa + ":" + (dk < 10 ? "0" : "") + dk;
}
```

## Geliştirme fikirleri

- Para ya da görev bilgisini eklemek.
- Aynı bilgiyi [kalıcı HUD](../../rehberler/arayuz/hud.md) ile köşeye almak.

## İlgili sayfalar

- [Rehber: kalıcı HUD gösterme](../../rehberler/arayuz/hud.md)
- [Rehber: aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Teknik: jetonla iptal](../../teknikler/iptal-jetonu.md)
