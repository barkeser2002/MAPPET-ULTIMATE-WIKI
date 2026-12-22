# Kopya kâğıdı: NPC

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](npc-2.md)

Mappet NPC'sinin kendi çağrıları [IScriptNpc](../api/IScriptNpc/index.md), her varlıkta çalışanlar [oyuncu ve varlık](oyuncu-ve-varlik.md) sayfasındadır. Anlatımı: [NPC rehberi](../rehberler/npc/index.md). Komutları: [komutlar](komutlar.md).

## Çağırma ve bulma

| Çağrı | Not |
| --- | --- |
| `w.spawnNpc("asker", x, y, z)` | Panodaki `asker` NPC'sini `default` durumuyla çağırır. |
| `w.spawnNpc("asker", "ofkeli", x, y, z)` | Belirli durumla. NPC ya da durum adı yoksa `null` döner. |
| `w.spawnNpc(ad, durum, x, y, z, yaw, pitch, kafaYaw)` | Bakış yönüyle. |
| `npc.getUniqueId()` | Saklanacak kimlik. NPC nesnesini saklama. |
| `c.getServer().getEntity(kimlik)` | Kimlikle bulur; ölmüşse ya da bulunduğu yer yüklü değilse `null`. |
| `e.isNPC()`, `e.getNpcId()`, `e.getNpcState()` | NPC mi, hangi NPC, hangi durumda. |
| `c.getNPC()` | Olaydaki NPC (subject ya da object); yoksa `null`. |

## Davranış

| Çağrı | İş |
| --- | --- |
| `npc.setNpcState("ofkeli")` | Bütün ayar takımını değiştirir: morph, hız, hasar, hizip. Ad yoksa `default` durumuna geçer. |
| `npc.follow("Ali")` | Oyuncuyu izler. Ad, kimlik ya da `@` ile başlayan seçici. `""` bırakır. |
| `npc.setTarget(e)`, `npc.setTarget(null)` | Saldırtır, bıraktırır. |
| `npc.setAIEnabled(false)` | Dondurur: yürümez, dönmez, saldırmaz. |
| `npc.setMorph(morph)` | Görünüş. NPC ile birlikte kaydedilir. |
| `npc.moveTo("quad_out", 30, x, y, z, true)` | 30 tick'te noktaya kaydırır; yol bulmaz, duvardan geçer. |
| `npc.setRotationsAI(yaw, pitch, kafaYaw)` | Başını sabit yöne çevirir. `clearRotationsAI()` bırakır. |
| `npc.observe(e)`, `npc.observe(null)` | Bir varlığa bakar, bırakır. |
