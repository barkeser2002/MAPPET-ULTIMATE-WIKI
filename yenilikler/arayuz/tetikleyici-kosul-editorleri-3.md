# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](tetikleyici-kosul-editorleri-2.md) · [sonraki](tetikleyici-kosul-editorleri-4.md)

## Yeni tetikleyici bloğu nasıl eklenir

1. Blok sınıfını `api/triggers/blocks/` altında `AbstractTriggerBlock`'tan (ya da `StringTriggerBlock`, `DataTriggerBlock`, `MorphTriggerBlock` gibi bir ara sınıftan) türet. Zorunlu metotlar: `trigger(DataContext context)`, `isEmpty()`. Kayıt ve NBT için `serializeNBT(NBTTagCompound)` ve `deserializeNBT(NBTTagCompound)` yaz; üst sınıfın bunları çağırdığından emin ol.
2. `CommonProxy.java` içinde tetikleyici kayıt zincirine ekle: `.register("<tip>", <Sınıf>.class, Colors.<RENK>)`.
3. Panel sınıfını `client/gui/triggers/panels/` altında yaz (`GuiAbstractTriggerBlockPanel<T>`'den türet). Yapıcı imzası: `(Minecraft mc, GuiTriggerOverlayPanel overlay, T block)`. Alanları `addMain`, `addSection`, `addCard` ile ekle (yeni görünümde kart, eski görünümde etiket).
4. `GuiTriggerOverlayPanel.PANELS` haritasına `Sınıf.class → Panel.class` ekle. Panel, `getConstructors()[0]` ile yansıma kullanılarak oluşturulur; bu yüzden yapıcı imzası aynen olmalıdır, aksi halde panel açılmaz (hata `printStackTrace` ile yalnız loglanır).
5. Lang anahtarları ekle: `mappet.gui.trigger_types.<tip>` (adı) ve gerekirse `mappet.gui.triggers.*`. `en_US.lang` ve `tr_TR.lang` ikisine de yaz.
6. Renk için `Colors` sınıfındaki bir sabiti kullan; yeni görünümde liste satırının sağındaki küçük kare, eski görünümde sol şerit bu renkle çizilir.

Eski NBT biçimleri (`Sound`, `Trigger`, `Command`, `Dialogue`, `Script`) `Trigger.deserializeNBT` içinde ayrı alanlardan okunur; yeni blok eklerken bu eski anahtarlara dokunma.
