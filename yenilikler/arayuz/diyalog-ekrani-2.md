# Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](diyalog-ekrani.md) · [sonraki](diyalog-ekrani-3.md)

Yeni görünümde düzen:
- Sol alt tarafta (soldan ekran genişliğinin %8'i içeride), ekran genişliğinin yarısı kadar (en az 220, en çok 440 piksel) ve ekran yüksekliğinden 10 piksel boşluklu (en çok 360 piksel) bir kolon.
- Kolonun üstünde konuşanın adı çubuğu (18 piksel): diyalog başlığı, yoksa NPC'nin özel adı, o da yoksa "Diyalog".
- Metin kartı: en üstte, adın altında; yanıtların üstüne kadar uzanır.
- Yanıtlar: düz satırlar. Her satırda solda sayı sütunu (`1.`), sağda metin. Üzerine gelince satır aydınlanır. Satır sayısı arttıkça yükselir, kolonun %45'ine kadar çıkar, sonra kaydırılır.
- Alt satır (14 piksel): ipucu yazısı.

## Script API

Bu konuda script API yok. Diyalog metni ve yanıtları `PacketDialogueFragment` ile gelir; yanıt metni `getProcessedText()` ile işlenmiş olarak gösterilir.

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `gui.new_look` | Doğru/yanlış | açık | İstemci | Yeni görünüm. Diyalog ekranı da bunu okur. Değişiklik bir sonraki açılışta geçerli olur. |
| `gui.dialogue_typewriter` | Doğru/yanlış | açık | İstemci | Metni harf harf göster. Kapalıyken metin bir anda görünür, yanıtlar da hemen çıkar. Yalnızca yeni görünümde etkili. |

Ayar kodu: `Mappet.java` satır 417-418 (`guiNewLook`, `guiDialogueTypewriter`). Her ikisi de istemci tarafı; sunucu bu değerleri değiştiremez. Yazı hızı (40) koda sabit: `TypewriterText.SPEED`. Ayarlanabilir değil.

Biçim kodları: metinde `§` ile başlayan renk ve stil kodları harf sayılmaz ve bölünmez; metin boyanmış olarak belirir.
