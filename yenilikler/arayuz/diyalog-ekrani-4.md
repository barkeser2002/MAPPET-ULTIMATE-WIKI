# Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](diyalog-ekrani-3.md) · [sonraki](diyalog-ekrani-5.md)

Düzenleyici (`GuiDialoguePanel`), yeni görünüm:
- Düğüm grafiği tam alanı kaplar; düğüm paneli sağ kenara yapışır, genişlik 250 (`GuiNodePanel.COLUMN_WIDTH`), üst-alt boşluk yok. Eski görünümde 240 genişlik ve 16'şar piksel boşluk.
- Sol liste sütununun altında "Diyalog ayarları" kartı: "Kapanış tetikleyicisi" (`GuiTriggerElement`) ve "Kapatılabilir" anahtarı. Eski görünümde bu iki öğe sol sütunun altında düz bir kutuda durur.
- Hiç diyalog seçili değilken orta alanda "Düzenlemeye başlamak için listeden bir diyalog seçin veya oluşturun..." yazısı çıkar (yeni görünüm anahtarı `mappet.gui.nodes.info.select_dialogue`). Eski görünüm `empty_dialogue` anahtarını ve "sağdaki listeden" metnini kullanır.

Kaydetme: bu ekran sunucuya yalnızca oyuncu bir yanıt seçtiğinde (`PacketPickReply`), geri dönünce (`-1`), quest eylemi yapınca (`PacketQuestAction`) veya Esc ile kapatınca (`PacketFinishDialogue`) veri gönderir. Diyalog düzenleyicisi kendi kayıt düğmesiyle kaydeder; bu ekran bir şey kaydetmez.

## Sınırlar ve dikkat edilecekler

- Yanıt tuşları yalnızca ilk dokuz yanıta bağlıdır (`ReplyKeys.COUNT = 9`). Onuncu ve sonraki yanıtlar için tuş yoktur, başlarında `>` işareti çıkar ve yalnızca tıklamayla seçilir.
- Yazı sürerken Boşluk, Enter ve yanıt tuşları metni tamamlar ama hiçbir yanıtı seçmez. Oyuncu hızlı tuşlamada yanlış yanıtı seçemez; bu bilerek böyle yapılmıştır.
- Tamamlama ipucu yalnızca "tıklayın ya da Boşluk" der; Enter ve numpad Enter da çalışır, ipucu bunları söylemez.
- Kapatılamayan diyalogda Esc'in yaptığı tek şey ipucunu 3 saniye göstermektir. Sunucuya hiçbir paket gitmez.
