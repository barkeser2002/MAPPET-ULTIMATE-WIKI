# Tuş bypass: tetikleyici tuşlarını Minecraft'tan almak

[← Teknikler](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](tus-bypass-2.md)

**Aralık 2026 Mappet sürümü ister.** `setHotkeyOverride` ve `isHotkeyOverride` genel Mappet'te yoktur; bu sunucunun Mappet'inde vardır ([başvuru](../yenilikler/script/tus-bypass.md)). Eski Mappet'te çağrıyı `try` içine al, script hata vermeden devam eder.

## Ne işe yarar
Normalde bir tuş tetikleyicisi (Sunucu ayarları > Tuş tetikleyicileri) çalışırken o tuşun Minecraft'taki işi de çalışır: E envanteri açar, Q eşya atar. Bypass açıkken listedeki tuşlar yalnızca tetikleyiciye gider.

## API
- `p.setHotkeyOverride(true / false)`: oyuncunun istemcisinde bypass'ı açar ya da kapatır.
- `p.isHotkeyOverride()`: sunucunun o oyuncuya gönderdiği son değer.

## Kısa örnek
```javascript
var CFG = { tusBypass: true };

function tusBypass(p, acik)
{
    if (!CFG.tusBypass && acik) return;

    try { p.setHotkeyOverride(acik); } catch (e) {}
}
```
Kapatma çağrısı `CFG.tusBypass` false olsa da gider: ayar sonradan kapatılırsa açık kalmış bypass temizlenir.
