# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](bul-degistir-2.md)

Script editöründe metin bulma, bulup değiştirme ve satır numarasına gitme. Script yazan harita yapımcısı kullanır. Bulma çubuğu editörün sağ üst köşesinde açılır ve Ctrl+F / Ctrl+G ile açılır; ekranda başka bir metin kutusu odaktaysa bu tuşlar çubuğu açmaz.

## Nasıl kullanılır

| Tuş | Ne yapar |
|---|---|
| `Ctrl + F` | Bul çubuğunu açar (bul/değiştir modu). Editörde tek satırlık bir seçim varsa, seçili metin arama kutusuna yazılır. |
| `Ctrl + G` | Satıra git modunu açar. Kutuya imlecin bulunduğu satır numarası yazılır. |
| `Enter` (bul kutusu) | Sonraki eşleşmeye gider. |
| `Shift + Enter` (bul kutusu) | Önceki eşleşmeye gider. |
| `F3` | Sonraki eşleşme (yalnızca arama modu açıkken). |
| `Shift + F3` | Önceki eşleşme (yalnızca arama modu açıkken). |
| `Enter` (değiştir kutusu) | Seçili eşleşmeyi değiştirir ve bir sonrakine geçer. |
| `Enter` (satır kutusu) | Yazılan satıra gider ve çubuğu kapatır. |
| `Esc` (çubuğun kutularından biri odaktayken) | Çubuğu kapatır, klavye tekrar metne döner. |

Adımlar:

1. Script editöründe metne tıkla (editör odakta olmalı).
2. `Ctrl + F` ile bul çubuğunu aç.
3. Aranacak metni yaz. Her karakter değişiminde ilk eşleşme bulunur ve seçilir. Durum metni `k / n` biçiminde gösterilir (ör. `3 / 17`).
4. `Enter` / `F3` ile eşleşmeler arasında gez.
5. Değiştirmek için "Şununla değiştir" kutusuna metni yaz ve:
   - **Değiştir**: seçili eşleşmeyi değiştirir, sonrakine geçer.
   - **Tümü**: bütün eşleşmeleri tek seferde değiştirir.
6. Satıra gitmek için `Ctrl + G`, numarayı yaz, `Enter`.
