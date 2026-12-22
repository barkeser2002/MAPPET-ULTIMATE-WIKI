# Rehber: Başkasının morph'una dönüşme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](baskasinin-morphu.md)

Kopyayı NPC'ye verme, yani yerinde bir illüzyon bırakma (`lokiiluzyon.js`):

```javascript
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var npc = c.getWorld().spawnNpc("illusion", "default", pos.x, pos.y, pos.z);

    if (!npc) return;

    var morph = p.getMorph();

    if (morph != null) npc.setMorph(morph);

    npc.setRotations(p.getPitch(), p.getYaw(), p.getYawHead());
    npc.setHp(p.getHp());
    npc.setMainItem(p.getMainItem());
}
```

`"illusion"` Mappet panosunda önceden oluşturulmuş bir NPC şablonunun adıdır; şablon yoksa `spawnNpc` `null` döner. İllüzyonun süresi dolunca kaldırılması ve davranışı için bkz. [NPC rehberleri](../npc/index.md).

Dikkat edilecekler:

- Morph'u olmayan oyuncuyu kopyalarken oyuncu modelini skin'iyle üret: `'{Skin:"' + ad + '",Name:"blockbuster.player"}'`.
- Başkasının görünümüne bürünmek rol sunucularında kötüye kullanılabilir. Scripti [yetki kontrolü](../temeller/yetki-kontrolu.md) ile sınırla.

Kaynak scriptler: `kilik.js`, `eldrixkilik.js`, `ellemeyin.js`, `lokiiluzyon.js`, `raxxaniluzyon.js`
