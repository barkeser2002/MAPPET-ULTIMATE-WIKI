# Örnek: Üç aşamalı boss

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](uc-asamali-boss-3.md)

## Kod (devamı)

```javascript
// Yeniden doğan boss öldüğü durumda gelir, ilk duruma döndür
function dogdu(c)
{
    c.getSubject().getEntityData().setInt("faz", 0);
    c.getSubject().setNpcState("default");
}

function yakindakiler(c, npc, r)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, r);
    var sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).isPlayer() && hepsi.get(i).getHp() > 0) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}
```

## Ayarlar

- `ASAMALAR`: can oranı, durum adı, söz, yandaş sayısı ve itme gücü.
- `YANDAS`: çağrılan NPC'nin kimliği.
- `KORUMA_TIK`: geçişte hasar almadığı süre.

## Nasıl çalışır, nelere dikkat

- Tetikleyiciler NPC'ye değil duruma aittir. Boş eklenen bir duruma geçen boss, script bağlı olmadığı için orada takılır.
- `setInvincible` durum değişiminden sonra çağrılır; önce çağrılsa yeni durumun ayarı onu ezerdi.
- Hız ve vuruş aralığı kodla değil durumla değiştirilir, çünkü `setNpcSpeed` ve `setDamageDelay` NPC'nin yapay zekâsı kurulduktan sonra etki etmez.

## Geliştirme fikirleri

- Aşama başına farklı müzik çal.
- [Ganimet paylaşımı](ganimet-paylasimi.md) ile birleştir.

## İlgili sayfalar

[hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md) · [NPC davranışı](../../rehberler/npc/npc-davranis.md) · [IScriptNpc](../../api/IScriptNpc/index.md)
