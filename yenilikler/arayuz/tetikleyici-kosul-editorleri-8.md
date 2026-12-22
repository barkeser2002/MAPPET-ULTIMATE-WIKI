# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](tetikleyici-kosul-editorleri-7.md) · [sonraki](tetikleyici-kosul-editorleri-9.md)

- Üstte 24 px'lik çubuk: yol (`Tetikleyici düzenleyici / Komut`), sağda kapatma simgesi. Başlık etiketi gizlenir.
- Sol sütun: genişlik `BlockLook.listWidth(width)` = pencere genişliğinin %35'i, 100–160 px arası. Başlık `mappet.gui.triggers.blocks` = "Bloklar"; sağında **+** düğmesi.
- Liste satırı: solda metin (`stringify()`), sağ kenarda blok türünün renginde küçük bir kare. Eski görünümde renk sol kenarda dört piksellik şerit ve gradyan olarak çizilir.
- Sağ taraf: seçili bloğun editörü; kartlar arası 6 px boşluk, kaydırılabilir.
- Hiç blok seçili değilse ortada ipucu (`mappet.gui.triggers.empty`) çıkar; liste boşsa listede "Buraya sağ tıklayın..." yazar (`mappet.gui.right_click`).
- Düğme (`GuiLookCountButton`): etiket solda, blok sayısı sağda; sığmazsa etiket kırpılır, sayı kalır. Boşluk 8 px.

Eski görünümde (`new_look` kapalı) aynı pencere klasik `GuiEditorOverlayPanel` ile açılır; liste başlığı ve düğmeler McLib'in standart öğeleridir.

Düzenleyici, Java'da `GuiTriggerOverlayPanel` ile yapılır; açılış `GuiOverlay.addOverlay(GuiBase.getCurrent(), panel, 0.55F, 0.75F)` çağrısıyla (koşul için `0.6F, 0.8F`).

## Sınırlar ve dikkat edilecekler

- Blok değişiklikleri doğrudan `Trigger` / `Condition` nesnesine yazılır. Düzenleyici kapatıldığında `onClose` çağrılır ve üst öğe (`GuiTriggerElement`) etiketini (ipucu) yeniler.
- `save_morph` bloğunda `EntityNpc` ve `EntityPlayerMP` dışındaki hedefler sessizce atlanır.
- `voice_audio` yalnız `PLAYER` ve `GLOBAL` hedeflerini destekler; GUI'de diğerleri kapalıdır.
- `script` bloğu satır içi kodunu her tetiklemede yeniden tarar (`MappetScriptGuard.scan`); kod uzunsa her tetiklemede maliyet olur.
