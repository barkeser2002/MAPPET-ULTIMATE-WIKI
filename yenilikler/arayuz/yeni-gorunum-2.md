# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](yeni-gorunum.md) · [sonraki](yeni-gorunum-3.md)

Notlar:
- Liste gizliyken düzenleyici sola kayar ve yalnızca üst çubuk ile düzenleyici kalır.
- Düzenleyici ve gezinti arka planı `LookColors.EDITOR` (yarı saydam) ile çizilir; dünya görünür kalır. Dünyayı gösteren panellerde (bölgeler, koşul modelleri, HUD sahneleri, videolar, dokular, modeller) bu arka plan çizilmez.

## Sol gezinme (GuiMappetNavigation)

Panel düğmeleri dört gruba ayrılır. Gruplar ve sıra `GuiMappetDashboard.placePanels()` içinde sabittir:

| Grup (başlık) | Paneller (sıra) |
|---|---|
| İÇERİK (`CONTENT`) | Görevler, Görev zincirleri, Diyaloglar, NPC'ler, Fraksiyonlar, Üretim masaları |
| MANTIK (`LOGIC`) | Olaylar, Fonksiyonlar, Koşul modelleri, Scriptler, Bölgeler |
| GÖRSEL (`VISUAL`) | Arayüzler, HUD sahneleri, Videolar (1.3.38), Sesler, Dokular, Modeller |
| SUNUCU (`SERVER`) | Sunucu ayarları, Boyutlar, Loglar, Güvenlik |

- Geniş ekran: en az 700 GUI pikseli genişlik ve yüksekliğe sığarsa (`NavLayout.MIN_LABELED_SCREEN`, `BRAND + grup sayısı * 14 + panel sayısı * 16 <= yükseklik`) panel adları gösterilir. Gezinme sütunu 120 px (`LABELED_WIDTH`). En üstte "Mappet" başlığı (`mappet.gui.nav.title`), her grubun üstünde küçük grup başlığı yazılır.
- Dar ekran: yalnızca ikonlar, 20 px sütun (`COMPACT_WIDTH`). Gruplar arasında 6 px boşluk (`GAP`) ve yatay ayırıcı çizgi bulunur. Yükseklik yetmezse satırlar 16 px'ten 12 px'e kadar (`MIN_ROW`) küçülür ve boşluk 2 px'e iner.
- Etkin panel, panel renginin (McLib ana rengi) %25 opaklıktaki zemini ve solda 2 px'lik çizgiyle işaretlenir.
- İkonun üzerine gelince, ad yalnızca ikon modunda ipucu (tooltip) olarak çıkar.
- Her panelde "Görünürlük" (izinlere göre gizlenen paneller) değişirse düzen yeniden hesaplanır.
