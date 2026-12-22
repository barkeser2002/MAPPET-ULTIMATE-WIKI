# Örnek: Athena geri sayım

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-geri-sayim-3.md)

## Kod (devam)

```javascript
function goster(p, kalan)
{
    var ui = ekran(p), son = kalan <= 3;

    if (ui)
    {
        ui.text("sayi", String(kalan));
        ui.color("sayi", son ? "red" : "white");

        if (kalan < SANIYE) ui.color("k_" + kalan, "panel");         // sağdan bir kutu söndür
    }
    else
    {
        p.sendTitleDurations(0, 22, 4);
        p.sendTitle((son ? "§c" : "§f") + kalan);
        p.sendSubtitle("§7" + BASLIK);
    }

    p.playStaticSound("minecraft:block.note.pling", 0.7, son ? 1.8 : 1);
}
```

## Geliştirme fikirleri

- `bitince` içinden [deve cüce](deve-cuce.md) ya da [eriyen zemin](eriyen-zemin.md) benzeri bir oyunu başlatmak.
- Yalnızca bir bölgedeki oyunculara göstermek.

## İlgili sayfalar

- [Rehber: arka plansız Athena tuvali](../../rehberler/athena-arayuz/hud-tuval.md)
- [Teknik: jetonla iptal](../../teknikler/iptal-jetonu.md)
- [Rehber: oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
