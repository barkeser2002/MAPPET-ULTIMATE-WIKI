# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](otomatik-tamamlama-2.md)

Script yazarken editör iki tür öneri gösterir: nokta sonrası API metotları (`c.getPl` gibi) ve noktasız yazılan scriptin kendi fonksiyon/değişken adları ile Mappet'in verdiği adlar. Script yazan harita yapımcısı ve sunucu sahibi kullanır. Oyuncu da bu ekranı açarsa aynı şekilde çalışır.

## Nasıl kullanılır

Liste yalnızca script panelinde (`GuiScriptPanel`) ve UI, tetikleyici betik ekranlarında açılır. Editör `completion()` ile oluşturulur.

Öneri listesi iki durumda açılır:

| Durum | Ne önerilir | Ne zaman |
|--------|-------------|----------|
| Nokta sonrası (`c.`, `c.getPl`) | Alıcının tipinin metotları | Harf yazılmadan da açılır (`c.` yazınca tüm metotlar) |
| Noktasız (`co`, `mapp`) | Scriptin fonksiyon/değişken/parametre adları, `mappet`, anahtar kelimeler | En az 2 harf yazılınca |
| Nokta sonrası, tip bilinmiyor | Bütün dokümante metotlar, eşleşenler | En az 2 harf yazılınca (`UNTYPED_PREFIX = 2`) |

Açılış ve güncelleme (`GuiTextEditor.keyTyped`):

- Harf (ve `.`) yazıldığında liste açılır veya daralır.
- Geri silme tuşu, liste açıkken, listeyi yeniden hesaplar.
- Ad parçası olmayan bir karakter (boşluk, parantez, `;` vb.) listeyi kapatır. Shift, Ctrl, Alt, Meta ve Caps Lock tek başına listeyi kapatmaz.
- Ctrl + Boşluk listeyi elle açar.
- Seçim yapılıyorken, satır kaydırılıp görünmez olunca veya editör odağını kaybedince liste kapanır.

Örnek: `c.getPl` yazma adımları (oyuncu gözünden)
