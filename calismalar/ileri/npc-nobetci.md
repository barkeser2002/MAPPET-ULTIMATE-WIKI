# Çalışma İ5: Nöbetçi NPC

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](npc-nobetci-2.md)

**Düzey:** ileri · **Süre:** 55 dk · **Önce oku:** [NPC çağırma](../../rehberler/npc/npc-cagirma.md), [NPC davranışı](../../rehberler/npc/npc-davranis.md), [hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md)

## Görev

Oyuncuyu koruyan tek bir nöbetçi yaz. Önce Mappet panosunda `nobetci` adında, saldırı hasarı olan bir NPC şablonu hazırla.

- Eşya kullanılınca nöbetçi oyuncunun arkasında doğsun ve onu izlesin. Nöbetçi varken eşya yeniden kullanılırsa geri gönderilsin.
- Sahibine bir canlı vurursa nöbetçi ona saldırsın.
- Nöbetçi 2 dakika sonra, öldüğünde ya da sahibi oyundan çıktığında ortadan kalksın ve kayıt temizlensin.

## İpuçları

- NPC nesnesini saklayamazsın; kimliğini sakla: `npc.getUniqueId()`. Sonra `c.getServer().getEntity(kimlik)` ile bul.
- `follow` ad alır, varlık nesnesi almaz.
- Üç giriş noktası gerekir: eşya (`main`), `entity_damaged` tetikleyicisi (`hasar`) ve kendini zamanlayan ömür döngüsü.
