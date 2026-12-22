# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](repl-belgeler.md) · [sonraki](repl-belgeler-3.md)

### REPL kullanımı

- Yazı alanına JS yaz, **Enter** ile çalıştır. **Shift+Enter** yeni satır ekler.
- Girdi boşsa hiçbir şey gönderilmez.
- **Ctrl+Yukarı / Ctrl+Aşağı**: gönderilmiş komutlar arasında gezinir (istemci tarafı geçmiş listesi, oturum boyunca).
- `clear()` yazıp Enter: günlük ve girdi temizlenir. Bu, sunucuya gitmeden istemcide yapılır.
- Günlükteki bir satıra sağ tık: "Metni kopyala".
- Kod `print` ile bir şey yazdırdıysa günlüğe yalnız o metinler düşer. Hiçbir şey yazdırmadıysa son ifadenin değeri yazılır; değer yoksa gri `undefined` görünür. Hata durumunda mesaj kırmızı yazılır.
- Yazı alanının bağlam menüsü, script editörünün menüsüyle aynıdır (`GuiScriptPanel.createScriptContextMenu`).

### Kütüphane penceresi

- Liste, scriptin `libraries` alanını düzenler. Kapatınca liste doğrudan bu alana yazılır (`onClose`).
- Boş alana / listeye sağ tık:
  - "Kütüphane ekle..." (`mappet.gui.scripts.libraries.context.add`): yalnızca sunucudaki script adlarını gösterir.
    - Uzantısı ana scriptle aynı olmayanlar gizlenir (ör. `.js` scriptte `.js` olmayanlar).
    - Ana script kendisi listelenmez.
    - Zaten ekli olanlar listelenmez.
  - "Bu kütüphaneyi kaldır" (`...libraries.context.remove`): yalnızca bir kütüphane seçiliyse görünür.
- Liste sıralıdır. Listede en fazla bir kütüphane varken "Buraya sağ tıklayın..." ipucu çizilir.
