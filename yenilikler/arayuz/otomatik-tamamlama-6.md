# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](otomatik-tamamlama-5.md) · [sonraki](otomatik-tamamlama-7.md)

- Sol taraf: `Satır N, Sütun M` (imleç). Yanına, hata varsa `N. satırda hata` ve `Satır kaydırma` (kaydırma açıksa) eklenir. Hata metni kırmızımsı renkle çizilir.
- Sağ taraf: script dilinin adı. Uzantı `js` veya boşsa `JavaScript`, `kts`/`kt` ise `Kotlin`, diğerleri büyük harf olarak gösterilir (`ScriptStatus.language`).
- Yer yetmezse parçalar sondan düşer; dil adı yalnız imleç konumu için yer kaldığında görünür.
- REPL editörün yerini aldığında çubuk çizilmez.

### Hata satırı işaretleme (ScriptError)

- Sunucu hatası `mappet.error.script.error` anahtarıyla gelir (argümanlar: script kimliği, satır, sütun, mesaj). `ScriptError.parse` bunu okur; satır 1 tabanlıdır, editörde 0 tabanlı tutulur.
- `DashboardChatHandler`, sohbetteki Mappet hata çevirisini (`mappet.error.` önekli, `mappet.error.content.save` hariç) bulup açık dashboard panelinin `handleServerError` metoduna verir.
- `GuiScriptPanel.handleServerError`: hata açık scriptteyse editör o satıra ve sütuna gider (`jumpTo`), satır kırmızı işaretlenir (`setErrorLine`) ve bildirim çıkar: `Satır N: <özet>`. Hata başka bir scriptteyse (kütüphane) `<script>, satır N: <özet>` bildirilir. Satırsız hata yalnızca özetini bildirir (8 sn).
- Çalıştır düğmesine basılınca eski işaret kaldırılır (`setErrorLine(-1)`), tekrar başarısız olursa yeniden konur.
- Hata satırı durum çubuğunda da görünür.
