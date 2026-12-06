# Rehber: NPC davranışını ayarlama

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](npc-davranis.md) · [sonraki](npc-davranis-3.md)

```javascript
function yolBulucu(npc)
{
    var e = npc.getMappetNpc();

    return typeof e.getNavigator === "function" ? e.getNavigator() : e.func_70661_as();
}

function yuru(npc, nokta, hiz)
{
    var yol = yolBulucu(npc);

    return typeof yol.tryMoveToXYZ === "function"
        ? yol.tryMoveToXYZ(nokta.x, nokta.y, nokta.z, hiz)
        : yol.func_75492_a(nokta.x, nokta.y, nokta.z, hiz);
}

function dur(npc)
{
    var yol = yolBulucu(npc);

    if (typeof yol.clearPath === "function") yol.clearPath();
    else yol.func_75499_g();
}
```

İki ad birden denenmesinin nedeni: sunucuda yöntemler karışık adlarıyla (`func_...`) bulunur, geliştirme ortamında okunur adlarıyla. Ayrıntı [Java sınıfları](../java/java-type.md) sayfasında. Yol bulucuya gerek kalmadan kısa mesafe taşıma için `npc.moveTo("quad_out", 30, x, y, z, true)` da kullanılabilir.

Düşman seçimi: kime saldırılacağına script karar veriyorsa bir süzgeç yaz. `npcherobrinewhitegoku.js` şunları düşman sayar: düşman mob listesindeki varlıklar, ayarda adı geçen NPC şablonları ve hedefi bir oyuncu ya da birlikten biri olan her canlı. Oyuncular ve kendi birliği hiçbir zaman düşman değildir.

```javascript
function dusmanMi(e, birlikKimlikleri)
{
    if (!e || e.isPlayer() || !e.isLivingBase() || e.getHp() <= 0) return false;

    var hedef = e.getTarget();

    if (!hedef) return false;
    if (hedef.isPlayer()) return true;

    return birlikKimlikleri.indexOf(String(hedef.getUniqueId())) >= 0;
}
```

Dikkat edilecekler:

- `setTarget` yalnızca hedefi verir; NPC'nin saldırabilmesi için şablonunda hasarı ve saldırı ayarları olmalı.
- `follow` ad ya da seçici alır, varlık nesnesi almaz.
