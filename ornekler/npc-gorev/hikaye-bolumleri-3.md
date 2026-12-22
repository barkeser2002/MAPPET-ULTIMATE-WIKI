# Örnek: Hikâye bölümleri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](hikaye-bolumleri-2.md) · [sonraki](hikaye-bolumleri-4.md)

## Kod (devamı)

```javascript
/*
 * Test komutları (yalnız yönetici):
 *   .hikaye                  kimin hangi bölümde olduğunu listeler
 *   .hikaye <oyuncu> <no>    oyuncuyu o bölüme alır
 */
function sohbet(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).trim().split(/\s+/);

    if (parca[0] !== ".hikaye" || !p || p.getStates().getNumber("hikaye.yonetici") !== 1) return;

    c.cancel();

    var sunucu = c.getServer();

    if (parca.length < 3)
    {
        var hepsi = sunucu.getAllPlayers();

        for (var i = 0; i < hepsi.size(); i++)
        {
            var no = hepsi.get(i).getStates().getNumber(STATE);

            p.send("§e" + hepsi.get(i).getName() + " §7" + no + " §f" + BOLUMLER[no].ad + ": " + BOLUMLER[no].alt);
        }

        return;
    }

    var hedef = sunucu.isOnline(parca[1]) ? sunucu.getPlayer(parca[1]) : null;
    var yeni = parseInt(parca[2], 10);

    if (!hedef) { p.send("§cOyuncu çevrimiçi değil: " + parca[1]); return; }
    if (!BOLUMLER[yeni]) { p.send("§cBölüm 0 ile " + (BOLUMLER.length - 1) + " arasında olmalı."); return; }

    baslat(c, hedef, yeni);
    p.send("§a" + hedef.getName() + " -> " + BOLUMLER[yeni].ad);
}
```

## Ayarlar

- `BOLUMLER`: `giris` bölüm başlarken bir kez, `gecis` her denetimde çalışır.
- Örnek koşullar bu bölümdeki [dedektif](dedektif-gorevi.md), [sayaç](oldurme-sayaci.md) ve [arena boss'u](yetenekli-boss.md) örneklerinin state'lerini okur.
