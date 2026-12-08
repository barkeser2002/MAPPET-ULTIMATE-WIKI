# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](ayarlar-loglar-bolgeler-4.md) · [sonraki](ayarlar-loglar-bolgeler-6.md)

| Yol | Tür | Varsayılan | Taraf | Ne yapar |
|---|---|---|---|---|
| `gui.new_look` | boolean | `true` | istemci | Yeni görünüm (Style A). Panel, dashboard kurulurken seçilir; değişince dashboard yeniden kurulur (`GuiMappetDashboard.get`) |
| `general.enable_forge_triggers` | boolean | `false` | sunucu | Açıksa Sunucu ayarlarında forge tetikleyici katmanı etkinleşir; kapalıysa katman düğmesi devre dışıdır |

Panellerin kullandığı sunucu paketleri (ayrıntı için kod):

| Panel | İstek | Yanıt / kayıt |
|---|---|---|
| Sunucu ayarları | `PacketRequestServerSettings`, `PacketRequestStates` | `PacketServerSettings`, `PacketStates` |
| Loglar | `PacketRequestLogs` (son satır zamanı) | `PacketLogs` (paket başına bir metin) |
| Bölgeler | — | `PacketEditRegion` (blok konumu + NBT) |
| Koşul modelleri | — | `PacketEditConditionModel` (blok konumu + NBT) |

Komut yok. Loglar için sunucuda `SecurityPermission.LOGS` izni gerekir; izin yoksa istek reddedilir ve denetim kaydı düşer.

## Arayüz nasıl çalışır

Yeni görünüm ortak sabitleri: çubuk yüksekliği `LookDraw.HEADER = 24`, liste sütunu genişliği `LookDraw.LIST = 200` (`client/gui/utils/look/LookDraw.java`).
