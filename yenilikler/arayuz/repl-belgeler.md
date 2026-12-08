# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](repl-belgeler-2.md)

Script editöründen üç yardımcı pencere açılır: REPL (anlık JS çalıştırma konsolu), kütüphane seçici (scriptin `libraries` listesi) ve belge paneli (scripting API dokümantasyonu). Harita yapımcısı ve script yazan herkes kullanır; REPL kodu sunucuda çalışır.

## Nasıl kullanılır

| Ne | Nasıl açılır | Ekran |
|---|---|---|
| REPL | Script editörün sağ ikon çubuğundaki REPL düğmesi (`MPIcons.REPL`, ipucu: `mappet.gui.scripts.repl.title`). Tekrar basınca editöre döner. | Editörün yerine geçer; alt kısımda giriş, üstte günlük. |
| Kütüphaneler | İkon çubuğundaki "daha fazla" düğmesi (`Icons.MORE`, ipucu: `mappet.gui.scripts.libraries.tooltip`) | Ortada overlay, 0.4 x 0.6 |
| Belgeler | İkon çubuğundaki yardım düğmesi (`Icons.HELP`, ipucu: `mappet.gui.scripts.documentation.title`) | Overlay, 0.9 x 0.9 |

Belgeler ayrıca bağlam menüsünden açılır: bir metot üzerinde sağ tık, "Belgeleri aç: <metot>" (`mappet.gui.scripts.context.docs`). Bu, ilgili metodu doğrudan gösterir.

### REPL kullanımı

- Yazı alanına JS yaz, **Enter** ile çalıştır. **Shift+Enter** yeni satır ekler.
- Girdi boşsa hiçbir şey gönderilmez.
- **Ctrl+Yukarı / Ctrl+Aşağı**: gönderilmiş komutlar arasında gezinir (istemci tarafı geçmiş listesi, oturum boyunca).
- `clear()` yazıp Enter: günlük ve girdi temizlenir. Bu, sunucuya gitmeden istemcide yapılır.
- Günlükteki bir satıra sağ tık: "Metni kopyala".
- Sonuç, yazdırılan (`print`) metinler ve son ifadenin değeri olarak günlüğe düşer. Hata durumunda mesaj kırmızı yazılır.
- Yazı alanının bağlam menüsü, script editörünün menüsüyle aynıdır (`GuiScriptPanel.createScriptContextMenu`).
