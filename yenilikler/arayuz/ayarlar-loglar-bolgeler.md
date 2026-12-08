# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](ayarlar-loglar-bolgeler-2.md)

Dört dashboard paneli (harita yapımcısı ve sunucu sahibi kullanır): sunucu genel tetikleyicileri ve durumları, sunucu logları, bölge blokları ve koşul modeli blokları. Aralık 2026'da bu panellere "yeni görünüm" (Style A) eklendi. Eski görünüm `gui.new_look` kapalıyken aynen kalır. Log paketleme tarafında LogChunker eklendi; koşul modeli listesine yukarı/aşağı taşıma düğmeleri geldi (ListMoves).

## Aralık'ta ne değişti

| Konu | Önceki durum | Şimdi |
|---|---|---|
| Görünüm | Tek düzen (eski) | İki düzen: `gui.new_look` açıksa yeni (üstte 24 px çubuk), kapalıysa eski |
| Sunucu ayarları | Sol yarı durumlar, sağ yarı tetikleyiciler | Aynı yarılar, her yarıda bölüm başlığı ve kart |
| Loglar | Metin alanı + sağda seviyeler | Üstte çubuk (satır sayısı, yenile), koyu kart, sağda seviye kartı, altta araç çubuğu |
| Log paketleri | Sığmayan satır sessizce atılıyordu | `LogChunker` kayıtları bölmeden paketler; sığmayan tek kayıt kısaltılır (`" ..."`) |
| Bölgeler / Koşul modelleri | Eski düzen | Yeni görünümde liste solda, düzenleyici yanda, üstte çubuk, `N` kısayolu kenar çubuğunu açar/kapatır |
| Koşul modeli listesi | Yalnızca Ekle / Kaldır | Ekle / Kaldır + Yukarı taşı / Aşağı taşı (`ListMoves`) |

Ayrıntı için: `git -C /home/claude/mappet diff a51d2bb HEAD -- src/main/java/mchorse/mappet/client/gui/panels/`. Commit'ler: `5cd90cb` (sunucu ayarları ve loglar), `0e10adc` (bölgeler ve koşul modelleri), ikisi de 2026-12-06.
