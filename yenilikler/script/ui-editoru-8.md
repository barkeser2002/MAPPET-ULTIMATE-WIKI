# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 8/8 · [önceki](ui-editoru-7.md)

## Sınırlar ve dikkat edilecekler

- Kopyala/yapıştır yalnız pano üzerinden çalışır. Dosya kaydetme ya da yükleme yok.
- İçe aktarma **mevcut ekranın** `ui`, `handlers`, `triggers`, `libraries`, `onClose` ve `onCloseTrigger` alanlarını değiştirir; ekran kimliği (`id`) korunur. Önce geçmişe alınır, geri alınabilir.
- İçe aktarılan scriptte dışa aktarılmamış ifadeler atlanır. Uyarı raporunda ilk 4 satır gösterilir, kalanı sayı olarak.
- Önizleme gerçek oyun davranışı değildir; tetikleyiciler ve JS işleyicileri çalışmaz. Gerçek test için **Oyunda aç** kullanılır.
- Ctrl+S kaydetme dashboard tarafından yakalanır; metin alanına yazarken de çalışır (`keyTyped`).
- Yapıştırma sonrası rapor oyuncunun sohbetine `[Arayüz Editörü] ...` satırlarıyla yazılır (`reportImport`). Panel içinde ayrıca bir özet etiketi (`import.summary`) ve uyarı kutusu var.
- Hiç ekran seçili değilken araç çubuğu düğmeleri gizlidir. Ekranı düzenleme yetkin yoksa yalnız scripti kopyalama düğmesi kullanılabilir.

## Arayüz nasıl çalışır (özet akış)

1. Ekran seçilir → `fill(data, allowed)` → bileşen listesi ve denetçi yeniden kurulur.
2. Bir düzenleme → `applyMutation` veya `finishMutation` → geçmişe yazılır → gerekirse önizleme `refreshPreview()` ile yeniden çizilir.
3. Kaydetme → `saveChanges()` → `preSave()` (kod alanındaki metni veri modeline yazar) → NBT sunucuya gider. Aynı içerik ikinci kez gönderilmez (`tracker.shouldSend`).
4. Kopyala → `UIScriptExporter.export(this.data)`.
5. Yapıştır → `UIScriptImporter.importScript(clipboard)` → `applyImportedScreen` → geçmişe yaz → `captureImportResult` → rapor.
