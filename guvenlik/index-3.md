# Güvenlik: scripte açık ve kapalı olanlar

[← Master](../wiki.md)

Parça 3/3 · [önceki](index-2.md)

## Arşivde etkilenen scriptler

Ham dosyalar izin listesiyle karşılaştırıldı (oyunda denenmedi):

| Script | Takılan yer |
|---|---|
| [`gojo_purple.js`](../scripts/gojo_purple/index.md) | Kod taraması: hiç çağrılmayan `checkAndInstallVoicePack` içinde `java.io.FileOutputStream` ve `java.net.URL` geçtiği için scriptin tamamı reddedilir. O fonksiyonu silmek yeter |
| [`Darklord.js`](../root-scripts/Darklord/index.md), `Ae.js`, `Grim.js`, `EzoicMask.js`, `EzoicMask2.js`, `UnEzoicMask.js`, `UnEzoicMask2.js`, `MercanElArosWorldFade.js` | Alan bulmak için yansıma (`getClass()`, `getDeclaredField`) kullanıyor |
| [`ezoic_radyasyon.js`](../scripts/ezoic_radyasyon/index.md) (sunucu sürümü) | `mermi_dondurma` içindeki `getClass().getSimpleName()` |
| [`test.js`](../root-scripts/test/index.md) | `java.lang.System`: `nowMs()` hata olunca 0 döndürür, zaman ölçen satırlar yanlış sonuç verir |
| [`codemanbilgisayar.js`](../root-scripts/codemanbilgisayar/index.md), [`dovus.js`](../root-scripts/dovus/index.md) | `java.lang.System` ile zaman okur; hata olunca JavaScript saatine düştüğü için çalışmaya devam eder |

`Saydam.js` ve gökyüzü paketi gönderen scriptlerin (`MercanElArosSky.js` gibi) kullandığı sınıflar izin listesindedir.

## Script takıldıysa

1. Sunucu günlüğünde `[Mappet-Guard]`, `[Mappet-Jail]` ya da `[Mappet-CommandGuard]` satırını bul.
2. Aynı işi yapan bir API yöntemi ara: [`IScriptEntity`](../api/IScriptEntity/index.md), [`IScriptWorld`](../api/IScriptWorld/index.md), [`IScriptServer`](../api/IScriptServer/index.md).
3. API'de yoksa çağrıyı `try/catch` içine al ve yedek yol yaz, bkz. [savunmacı çağrılar](../teknikler/savunmaci-cagri.md).
