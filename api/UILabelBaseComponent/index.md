# UILabelBaseComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Yazısı olan bileşenlerin ortak yöntemleri: düğme, etiket, metin, yazı kutusu, açma kapama kutusu ve ilerleme çubuğu.

- Nasıl alınır: `ui.label(...)`, `ui.button(...)`, `ui.textbox(...)`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- Alt sınıflar: [UIButtonComponent](../UIButtonComponent/index.md), [UILabelComponent](../UILabelComponent/index.md), [UITextComponent](../UITextComponent/index.md), [UITextareaComponent](../UITextareaComponent/index.md), [UITextboxComponent](../UITextboxComponent/index.md), [UIToggleComponent](../UIToggleComponent/index.md), [UIProgressComponent](../UIProgressComponent/index.md)
- Özgün İngilizce Javadoc: [ai/api/UILabelBaseComponent.txt](../../ai/api/UILabelBaseComponent.txt)

## Yazı ve renk

- [`label`](label.md): Yazıyı değiştirir
- [`color`](color.md): Yazı rengini ayarlar (`0xRRGGBB`)
- [`textShadow`](textShadow.md): Yazı gölgesini açar ya da kapatır; rengi değiştirmez (yeni sürüm)
- [`resetColor`](resetColor.md): Daha önce verilen yazı rengini siler (yeni sürüm)
- [`hasBackground`](hasBackground.md): Düğme, yazı kutusu ve ilerleme çubuğunun arka planını gösterir ya da gizler; çubukta boş kısmı gizler (yeni sürüm)
