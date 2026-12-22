# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](npc-fraksiyon-durumlar-3.md) · [sonraki](npc-fraksiyon-durumlar-5.md)

**Durum (states) düzenleyici**
- Satır düzeni (yeni görünüm): anahtar alanı, tür düğmesi, değer alanı, kaldırma simgesi. Üstte **Anahtar**, **Tür**, **Değer** başlıkları durur.
- Yeni durum eklemek: Sunucu ayarları panelinde durumlar başlığının sağındaki **+** simgesi. Ad `state_N` biçimindedir (N, durum sayısının bir fazlasından başlayan, kullanılmayan ilk sayı) ve değeri `0` (sayı) olur.
- Tür düğmesi sayı ile metin arasında geçiş yapar. Metinden sayıya geçince değer `0` olur, sayıdan metne geçince değer boş metin olur.
- Anahtar yeniden adlandırma: boş ad ya da var olan bir ad yazılırsa anahtar metni kırmızı olur ve değişiklik uygulanmaz.
- Kaldırma simgesi satırı onaysız siler.

## Script API

Bu konuda script API yok. Durumlar ve NPC verisi scriptlerden başka wiki bölümlerinde anlatılır.

## Ayarlar ve komutlar

| Anahtar (McLib yolu) | Tür | Varsayılan | Taraf | Ne yapar |
|---|---|---|---|---|
| `gui.new_look` | boolean | `true` | istemci | Yeni görünümü açar/kapatır. Bir sonraki açılışta geçerli. |
| `npc.tool_only_op` | boolean | `true` | sunucu | NPC aracını yalnız OP oyuncular kullanabilir. |
| `npc.tool_only_creative` | boolean | `false` | sunucu | NPC aracını yalnız yaratıcı modda kullanılabilir yapar. |

- Araç kullanımı sunucuda `SecurityPermission.NPCS` iznini ister. İzin yoksa işlem reddedilir ve denetime yazılır.
- Komut yok. Ekranlar yalnız ağ paketleriyle çalışır: `PacketNpcList`, `PacketNpcTool`, `PacketNpcState`.
