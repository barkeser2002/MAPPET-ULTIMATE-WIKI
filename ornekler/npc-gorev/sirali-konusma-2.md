# Örnek: Sırayla konuşan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sirali-konusma.md) · [sonraki](sirali-konusma-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var on = "konusma." + npc.getNpcId();
    var sira = st.getNumber(on + ".sira");

    if (sira > 0 && sira < SATIRLAR.length && Date.now() - st.getNumber(on + ".son") > BASA_DON_DK * 60000)
    {
        sira = 0;                                   // yarım kalmış ve üstünden zaman geçmiş
    }

    if (sira >= SATIRLAR.length)
    {
        soyle(p, TEKRAR);
        return;
    }

    soyle(p, SATIRLAR[sira] + " §8(" + (sira + 1) + "/" + SATIRLAR.length + ")");

    st.setNumber(on + ".sira", sira + 1);
    st.setNumber(on + ".son", Date.now());

    if (sira + 1 === SATIRLAR.length)
    {
        p.giveItem(mappet.createItem(HEDIYE.esya, HEDIYE.adet), true, true);
        p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
    }
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
    p.playStaticSound("minecraft:entity.villager.ambient", 0.6, 0.8);
}
```

## Ayarlar

- `SATIRLAR`: söylenecek cümleler, istediğin kadar.
- `HEDIYE`: eşya kimliği ve adedi.
- `BASA_DON_DK`: yarıda bırakılan hikâyenin kaç dakika sonra başa döneceği.
- `TEKRAR`: hikâye bittikten sonraki söz.

## Nasıl çalışır, nelere dikkat

- Sıra numarası yalnızca artar ve son satırdan sonra sıfırlanmaz; hediye bu yüzden ikinci kez alınamaz.

## Geliştirme fikirleri

- Satırlara ses kimliği ekleyip her cümlede farklı ses çal.
- Son satırda hediye yerine `p.getQuests().add("...")` ile görev ver.
