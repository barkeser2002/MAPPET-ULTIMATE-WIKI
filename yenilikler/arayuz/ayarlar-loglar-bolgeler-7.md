# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](ayarlar-loglar-bolgeler-6.md)

### Ne zaman kaydeder

| Panel | Kayıt zamanı | Gönderilen |
|---|---|---|
| Sunucu ayarları | Panelden çıkınca (`disappear`) ve kapatınca (`close`) | Ayarlar (varsa) ve açık durumlar |
| Loglar | Kayıt yok (salt okuma) | — |
| Bölgeler | Başka bloğa geçerken (`fill`) ve kapatınca; yalnızca panel açıkken (`wasOpened`) | `PacketEditRegion` |
| Koşul modelleri | Başka bloğa geçerken ve kapatınca; yalnızca panel açıkken | `PacketEditConditionModel` |

### Klavye

| Tuş | Panel | İşlev |
|---|---|---|
| `N` | Bölgeler, Koşul modelleri | Kenar çubuğunu aç/kapat (`mappet.gui.panels.keys.toggle_sidebar`) |

## Sınırlar ve dikkat edilecekler

- Loglar "yenile" yalnızca son alınan satırdan sonrasını ister. Dosya dışarıdan silinir veya yeniden başlatılırsa ekrandaki eski satırlar kalır; "Yenile" bunları temizlemez.
- Log satırları birikir (`logLines` panelde silinmez). Çok uzun oturumda liste büyür.
- Koşul modelinde sıra önemlidir: blok listeyi baştan sona gezer ve koşulu tutan **son** satırın morph'unu gösterir (`TileConditionModel`). Genel koşulu üste, özel koşulu alta koyun. Hiçbiri tutmazsa morph gösterilmez.
- Sunucu ayarlarında forge tetikleyicileri tehlikelidir (dünyayı bozabilir); yalnızca bilerek açın.
- Yeni görünüm ile eski görünüm arasında geçiş için dashboard kapatılıp açılmalı; panel değişimi anında değil.
- Yeni görünümde panel düzeni sabit piksellerle (200 px, 120 px, 24 px, 34 px) çizilir; çok dar pencerede liste ve editör sıkışabilir.
