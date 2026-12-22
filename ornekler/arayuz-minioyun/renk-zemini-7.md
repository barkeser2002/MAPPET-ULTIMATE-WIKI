# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](renk-zemini-6.md)

## Kod (devam)

```javascript
function ele(o)
{
    if (o.getDimension() === BOYUT)          // başka boyuta geçtiyse yerinden oynatma
    {
        o.setMotion(0, 0, 0);
        o.setFallDistance(0);                // yoksa indiği yerde düşme hasarı alır
        o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
    }

    baslik(o, "§c§lELENDİN", "", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);
}

function bitir(c, s, kazanan)
{
    yaz(null);
    geriKoy(c);

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("renkzemin_galibiyet", 1);

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§e§lBERABERE", kazanan ? "§fkazandı! §7(" + s.tur + " tur)" : "", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject())) return;

    yaz(null);

    // Oyun yoksa da yarım kalmış kaydı onarır
    if (!geriKoy(c)) c.getSubject().send("§eZemin onarılamadı: arenanın yanında dur ve yeniden çalıştır.");

    if (s) herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
```

## Geliştirme fikirleri

- Müzik eklemek: [ses çalma](../../rehberler/efektler/ses-calma.md).
- Benzer renklerle zor kip.

## İlgili sayfalar

- [Rehber: blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [Rehber: kır ve onar](../../rehberler/bloklar/kir-ve-onar.md)
- [Eriyen zemin](eriyen-zemin.md)
