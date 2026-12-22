# Örnek: Kronometre

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kronometre-2.md)

## Kod (devam)

```javascript
function iptal(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    mappet.set("krono." + p.getName(), null);
    p.sendActionBar("§7İptal edildi");
}

function bitir(p, ad, s)
{
    var gecen = Date.now() - s.bas, st = p.getStates(), eski = st.getNumber("krono_eniyi");

    mappet.set("krono." + ad, null);
    p.sendActionBar("§a§l" + sureYaz(gecen));
    p.send("§aBitti: §f" + sureYaz(gecen));

    if (eski === 0 || gecen < eski)
    {
        st.setNumber("krono_eniyi", gecen);
        p.send("§6Yeni en iyi süre!" + (eski > 0 ? " §7(" + sureYaz(eski - gecen) + " daha hızlı)" : ""));
        p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.2);
    }
}
```

## Geliştirme fikirleri

- Başlat ve bitir fonksiyonlarını basınç plakalarına bağlamak.
- Kontrol noktalı sürüm için [parkur sayacı](parkur-sayaci.md) örneğine geçmek.

## İlgili sayfalar

- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
- [Rehber: döngü kurma](../../rehberler/zamanlama/dongu-kurma.md)
- [Rehber: kalıcı HUD gösterme](../../rehberler/arayuz/hud.md)
