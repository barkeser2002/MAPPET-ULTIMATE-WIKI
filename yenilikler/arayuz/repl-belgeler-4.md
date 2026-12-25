# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](repl-belgeler-3.md) · [sonraki](repl-belgeler-5.md)

| Sınıf | Yeni metot adları |
|---|---|
| `IScriptPlayer` | `isHotkeyOverride`, `setHotkeyOverride` |
| `IScriptWorld` | `fadeAudio`, `setAudioPitch`, `setAudioVolume`; v1.3.19'da `seekAudio`, `pauseAudio`, `resumeAudio`, `isAudioPaused`, `getAudioPosition`, `getAudioDuration` ([ses konumu](../script/ses-konum.md)) |
| `IScriptServer` | v1.3.13'te `setHotkey`, `removeHotkey`, `getHotkeys`, `getHotkeyScript`, `getHotkeyFunction` ([kısayol tuşları](../script/kisayol-tuslari.md)) |
| `IScriptFactory` | `getAudioError`, `getTextureInfo`, `isAudioReady`, `isTextureReady`, `loadAudio`, `loadTexture`, `texture` |
| `IScriptEvent` | `cancelScheduled` |
| `IMappetUIContext` | `notify` |
| `IMappetUIBuilder` | `progress`, `sound` |
| `UIStringListComponent`, `UILayoutComponent` | `scrollTo`, `scrollToEnd` |

`mappet.createAthenaUI` ve öteki Athena arayüz metotları belge verisine 1.3.38 ile girdi; eski sürümlerde belge penceresi ve otomatik tamamlama onları göstermez. Anlatımı: [Athena arayüz rehberi](../../rehberler/athena-arayuz/index.md).

Yeni sınıflar: `IScriptTextureInfo`, `UISoundComponent`, `UIProgressComponent`. `UIProgressComponent` ayrıca `docs.copyMethods(...)` listesine girdi (`UILabelBaseComponent`, `UIButtonComponent`, ... ile birlikte kopyalanan metotlar).
