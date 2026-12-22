# Örnek: Deve cüce

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](deve-cuce-4.md)

## Kod (devam)

```javascript
function ele(c, ad)
{
    var o = c.getServer().getPlayer(ad);

    if (!o) return;

    baslik(o, "§c§lELENDİN", "§7Dikkatin dağıldı", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);

    if (o.getDimension() === BOYUT) o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);     // başka boyuttaysa dokunma
}

function bitir(c, s, kazanan)
{
    yaz(null);                               // kayıt silinince bekleyen sayaçlar da durur
    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§7Kazanan yok", kazanan ? "§fkazandı! §7(" + s.tur + " tur)" : "", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("cuce_galibiyet", 1);
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject()) || !s) return;

    yaz(null);
    herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
```

## Geliştirme fikirleri

- Zıpla, arkanı dön gibi komutlar eklemek.
- Kazanana ödül vermek: `bitir` fonksiyonuna yaz.

## İlgili sayfalar

- [Rehber: oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Teknik: jetonla iptal](../../teknikler/iptal-jetonu.md)
- [Örnek: Athena geri sayım](athena-geri-sayim.md)
