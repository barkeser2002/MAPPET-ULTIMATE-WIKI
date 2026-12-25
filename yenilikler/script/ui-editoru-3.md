# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](ui-editoru-2.md) · [sonraki](ui-editoru-4.md)

### Hazır ekran ayarları (kitaplık menüsü)

Menü şu hazır ayarları uygular (`applyPreset`): `reactive_form` (Tepkisel form), `centered_modal` (Ortalanmış pencere), `sidebar_workspace` (Kenar çubuklu çalışma alanı), `chat_dock` (Sohbet alanı), `quest_board` (Görev panosu), `shop_window` (Dükkan penceresi), `character_sheet` (Karakter sayfası). Hazır ayar, açık ekranın bütün içeriğinin yerine geçer; vazgeçersen **Geri al** ile önceki hâline dönersin.

Aynı menüdeki **Hazır parça ekle** satırları ise ekranı silmeden seçili yere bir bileşen grubu ekler: Görev kartı, Diyalog kutusu, Bildirim balonu, Sekme menüsü, Dükkan satırı, Büyük başlık, Eylem alt çubuğu, Arama çubuğu, Gösterge kutusu ve Boş durum.

Kaydettiğin ekranı scriptten [`mappet.getUI`](../../api/IScriptFactory/getUI.md) ile adıyla açabilirsin. Mappet 1.3.38 ve üstünde script de ekran kaydedebilir: [kayıtlı arayüz](../../rehberler/arayuz/kayitli-arayuz.md).
