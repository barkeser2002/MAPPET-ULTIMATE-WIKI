# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](otomatik-tamamlama-5.md) · [sonraki](otomatik-tamamlama-7.md)

### Hata satırı işaretleme (ScriptError)

- Sunucu hatası `mappet.error.script.error` anahtarıyla gelir (argümanlar: script kimliği, satır, sütun, mesaj). `ScriptError.parse` bunu okur; satır 1 tabanlıdır, editörde 0 tabanlı tutulur.
- `DashboardChatHandler`, sohbetteki Mappet hata çevirisini (`mappet.error.` önekli, `mappet.error.content.save` hariç) bulup açık dashboard panelinin `handleServerError` metoduna verir.
- `GuiScriptPanel.handleServerError`: hata açık scriptteyse editör o satıra ve sütuna gider (`jumpTo`), satır kırmızı işaretlenir (`setErrorLine`) ve bildirim çıkar: `Satır N: <özet>`. Hata başka bir scriptteyse (kütüphane) `<script>, satır N: <özet>` bildirilir. Satırsız hata yalnızca özetini bildirir (8 sn).
- Çalıştır düğmesine basılınca eski işaret kaldırılır (`setErrorLine(-1)`), tekrar başarısız olursa yeniden konur.
- Hata satırı durum çubuğunda da görünür.

## Sınırlar ve dikkat edilecekler

- Tip çıkarımı metinseldir: script çalıştırılmaz, yalnızca yazılan metin okunur. Atama yapılan bir değişkenin tipi, yazılmadan önceki son atamaya göre seçilir. Dallanma ve döngü takip edilmez.
- Tipi bilinmeyen alıcıda (ör. bir fonksiyonun dönüşü) önce en az iki harf gerekir. Liste bu durumda tüm dokümanın metotlarından gelir, Enter ile kabul edilmez, yalnız Tab ile kabul edilir.
- Noktasız öneriler kesin değildir (metinden okunur). Bu yüzden Enter ile kabul edilmez, yalnız Tab ile kabul edilir.
- Dokümandaki bir metot ile çalışma anındaki gerçek metot aynı olmayabilir. Öneri dokümana bağlıdır.
- Dokümandaki indeks ilk kullanımda bir kez hazırlanıp önbelleğe alınır (`DocCompletionIndex.get`).
