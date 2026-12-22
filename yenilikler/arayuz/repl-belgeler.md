# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](repl-belgeler-2.md)

Script editöründen üç yardımcı pencere açılır: REPL (anlık JS çalıştırma konsolu), kütüphane seçici (scriptin `libraries` listesi) ve belge paneli (scripting API dokümantasyonu). Harita yapımcısı ve script yazan herkes kullanır; REPL kodu sunucuda çalışır.

## Nasıl kullanılır

| Ne | Nasıl açılır | Ekran |
|---|---|---|
| REPL | Script editörün sağ ikon çubuğundaki REPL düğmesi (`MPIcons.REPL`, ipucu: `mappet.gui.scripts.repl.title`). Tekrar basınca editöre döner. | Editörün yerine geçer; alt kısımda giriş, üstte günlük. |
| Kütüphaneler | İkon çubuğundaki "Kütüphaneleri yönet..." düğmesi (`Icons.MORE`, ipucu: `mappet.gui.scripts.libraries.tooltip`) | Ortada overlay, 0.4 x 0.6 |
| Belgeler | İkon çubuğundaki yardım düğmesi (`Icons.HELP`, ipucu: `mappet.gui.scripts.documentation.title`) | Overlay, 0.9 x 0.9 |

Belgeler ayrıca bağlam menüsünden açılır: scriptte metodun adını **seç**, sonra sağ tıkla. Menüde o metodu taşıyan her sınıf için bir "Belgeleri aç: <sınıf>" satırı çıkar (`mappet.gui.scripts.context.docs`). Satır, o sınıftaki metodu doğrudan gösterir. Hiçbir şey seçili değilse bu satırlar çıkmaz.
