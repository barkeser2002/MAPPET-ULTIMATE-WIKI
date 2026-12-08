# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](repl-belgeler-2.md) · [sonraki](repl-belgeler-4.md)

### Belge verisinde Aralık'ta eklenen metotlar — `docs.json`

Aşağıdakiler `docs.json`'a Aralık'ta girdi (a51d2bb ile HEAD arası, sınıf bazında metot adları). İmzalar buradan kopyalanmadı; tam imza için `src/main/resources/assets/mappet/docs.json` dosyasına bak.

| Sınıf | Yeni metot adları |
|---|---|
| `IScriptPlayer` | `isHotkeyOverride`, `setHotkeyOverride` |
| `IScriptWorld` | `fadeAudio`, `setAudioPitch`, `setAudioVolume` |
| `IScriptFactory` | `getAudioError`, `getTextureInfo`, `isAudioReady`, `isTextureReady`, `loadAudio`, `loadTexture`, `texture` |
| `IScriptEvent` | `cancelScheduled` |
| `IMappetUIContext` | `notify` |
| `IMappetUIBuilder` | `progress`, `sound` |
| `UIStringListComponent`, `UILayoutComponent` | `scrollTo`, `scrollToEnd` |

Yeni sınıflar: `IScriptTextureInfo`, `UISoundComponent`, `UIProgressComponent`. `UIProgressComponent` ayrıca `docs.copyMethods(...)` listesine girdi (`UILabelBaseComponent`, `UIButtonComponent`, ... ile birlikte kopyalanan metotlar).

## Belge verisi nereden gelir

1. **Paketteki `docs.json`** (`assets/mappet/docs.json`): `DocMerger` onu `/assets/mappet/docs.json` kaynağından okur. Temel veri budur.
2. **Eklentiler** (addon): `DocMerger.addAddonsDocs` ile eklenir.
3. **Yerel klasör**: `<config>/documentation/` altındaki dosyalar birleştirilir (`DocMerger.getMergedDocs`). Alt klasörü `translation` olan dosyalar yalnızca oyun dilinin koduyla adlandırılmış olanlar için eklenir.
4. Birleştirme `DocMerger.mergeDocs(mainDocs, doc)` ile yapılır. Sonra belge paneli ağacı kurar (`parseDocs`).

Ağaç: `Scripting API` (`user` paketi), `UI API` (`ui.components`, `Graphic`) ve `extra...` paketleri. `docs_new_structure` açıksa `scripting` altında Entities / NBT / Items / Blocks alt listeleri oluşur.
