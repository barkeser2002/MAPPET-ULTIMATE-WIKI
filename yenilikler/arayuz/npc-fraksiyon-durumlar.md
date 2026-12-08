# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](npc-fraksiyon-durumlar-2.md)

NPC'leri, fraksiyonları ve durumları (states) düzenleyen ekranların Aralık'ta değişen hali. Harita yapımcısı (dashboard, NPC ve fraksiyon paneli), sunucu sahibi (NPC aracı için izin ve ayarlar) ve oyun içi NPC aracını kullanan yapımcı için. Aralık'tan önce bu ekranların tek görünümü vardı. Şimdi `gui.new_look` ayarı açıksa (varsayılan) yeni görünüm (Style A: koyu kartlar, düz satırlar, üstte başlık çubuğu) kullanılır; kapalıysa eski görünüm kalır.

## Nasıl kullanılır

**Görünüm seçimi**
- `gui.new_look` (varsayılan `true`) kapalıyken eski düzen gelir. Değişiklik panel bir sonraki açılışta geçerli olur (ayar açıklamasında yazılı).
- Yeni görünüm kodda `GuiMappetDashboard.isNewLookEnabled()` ile okunur. Ekranlar açılırken bir kez kaydedilir (`newLook` alanı).

**Oyun içi NPC aracı (`ItemNpcTool`)**

| İşlem | Sonuç |
|---|---|
| Havaya sağ tık | NPC ve durum listesini açar (`GuiNpcToolScreen`). Hiç NPC yoksa bir şey olmaz. |
| Bloğa sağ tık | Bloğun üstüne yeni NPC koyar. Sneak (Shift) yoksa canlı durum ekranını açar. |
| NPC'ye sağ tık | Canlı durum ekranını açar (`GuiNpcStateScreen`). |
| NPC'ye Shift + sağ tık | NPC'yi siler. |

**NPC araç ekranı (`GuiNpcToolScreen`)**
1. Sol kartta **NPC** listesi, sağ kartta **Durum** listesi durur. Başlık: "NPC aracı yapılandırması".
2. Bir NPC'ye tıkla: sunucudan o NPC'nin durumları istenir ve sağdaki liste dolar.
3. Ekranı kapatınca seçim, elindeki aracın NBT'sine yazılır (`Npc` ve `State`). Seçim boşsa ilgili anahtar silinir.
4. Ekran açılırken aracın kayıtlı `Npc` ve `State` değerleri önceden seçili gelir.
