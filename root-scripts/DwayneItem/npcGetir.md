# DwayneItem.js — npcGetir() (satır 524)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](npcGetir-2.md)

```javascript
// ---------------------------------------------------
//  NPC GETİR
// ---------------------------------------------------
function npcGetir(c, p)
{
    var st = p.getStates();
    var hedefAd = durum(st, K_HEDEF);
    var item = esyaOlustur(durum(st, K_ESYA));

    if (item === null)
    {
        secimiTemizle(st);
        bilgi(p, "§c[Envanter] Kayıtlı eşya okunamadı, seçim silindi. Scripti tekrar çalıştırıp yeniden seç.");

        return;
    }

    var morph = morphBul(c, hedefAd, durum(st, K_MORPH));

    // Senin önünde, sana dönük doğsun
    var pos = p.getPosition();
    var look = p.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;
    var x = pos.x + fx * NPC_MESAFE;
    var z = pos.z + fz * NPC_MESAFE;
    var npc = p.getWorld().spawnNpc(NPC_ID, x, pos.y, z);

    if (npc === null || npc === undefined)
    {
        bilgi(p, "§c[Envanter] NPC doğurulamadı. Mappet NPC panelinde '" + NPC_ID + "' adında bir NPC var mı?");

        return; // seçim silinmez, düzelttikten sonra tekrar denenebilir
    }

    try { npc.setMorph(morph); } catch (err) { mappet.getLogger().error("envanter_npc morph uygulanamadi: " + err); bilgi(p, "§c[Envanter] Görünüm uygulanamadı (sunucu loguna bakın)."); }

    try { npc.setMainItem(item); } catch (err) { mappet.getLogger().error("envanter_npc esya verilemedi: " + err); bilgi(p, "§c[Envanter] Eşya NPC'ye verilemedi (sunucu loguna bakın)."); }

    if (NPC_ISMI_GOSTER && hedefAd !== "")
    {
        try { npc.setName(hedefAd); } catch (err) {}
    }
```
