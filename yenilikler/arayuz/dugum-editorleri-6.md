# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](dugum-editorleri-5.md)

## Sınırlar ve dikkat edilecekler

- Yeni görünüm değişikliği yalnızca panel bir sonraki açılışta geçerli olur. Açık panel hemen değişmez.
- Düğüm paneli sınıfı kayıtlı değilse `pickNode` istisna yakalar, `printStackTrace` yazar ve panel açılmaz. Kayıt `GuiEventPanel.PANELS` haritasında yapılır.
- Fonksiyon panelinde `updateSignature()` her çizimde çağrılır. İmza ve tür satırı, düğümün değişmesini beklemeden güncellenir.
- Düğüm metin alanları `100000` karakter sınırına sahiptir (`GuiTextElement`). Kısa alanlar (`1000`) ile karıştırmayın.
- `StringNode` LOWER/UPPER işlemleri kullanıcı metnini yerel ayara göre çevirir. Bu, kasıtlı bir durumdur.
