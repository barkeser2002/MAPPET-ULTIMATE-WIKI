# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](ayarlar-loglar-bolgeler.md) · [sonraki](ayarlar-loglar-bolgeler-3.md)

## Nasıl kullanılır

### Sunucu ayarları (`GuiServerSettingsPanel`)

1. Dashboard'da "Sunucu ayarları" panelini aç (lang: `mappet.gui.panels.settings`).
2. Açılınca sunucu ayarları ve durumlar sunucudan istenir (`PacketRequestServerSettings`, `PacketRequestStates`).
3. Sol yarıda **durumlar** listesi: başlıkta "Sunucu durumları" veya "<oyuncu> durumları" yazar.
4. Sağ yarıda **genel tetikleyiciler** listesi. Bir tetikleyiciyi seçince sağ altta açıklaması ve kullanılabilir değişkenleri görünür. Tetikleyicinin blok sayısı listede `(N)` olarak yazar.
5. Forge tetikleyicileri için sağ üstteki katman düğmesine (`Icons.PROCESSOR`) bas; genel/forge listesi arasında geçer. Bu düğme yalnızca `general.enable_forge_triggers` açıksa etkindir.
6. Panelden çıkınca veya paneli kapatınca kaydedilir (bkz. "Ne zaman kaydeder").

### Loglar (`GuiLogPanel`)

1. "Loglar" panelini aç (lang: `mappet.gui.panels.logs`). Açılınca `PacketRequestLogs` gönderilir.
2. Satırlar sunucudaki `<dünya>/mappet/logs/latest.log` dosyasından gelir.
3. **Yenile**: yeni görünümde çubuğun sağındaki yenile simgesi (`Icons.REFRESH`); eski görünümde ve yeni görünümde sağ tık menüsünde "Güncelle".
4. Satır sayısı çubukta `N / M satır` yazar: `N` ekranda görünen (filtreden geçen) satır, `M` alınan toplam satır (`mappet.gui.logs.count`).
5. Arama: alttaki arama kutusu. Yanındaki üç anahtar: "Büyük/küçük harfi yoksay", "Regex", "Yalnızca mesaj".
6. Seviye filtresi (sağdaki "Seviyeler" kartı): her seviyenin adı kendi rengiyle yazar. Kapalı seviyenin satırları gizlenir.
7. Satıra sağ tık: "Mesajı kopyala" (`]` işaretlerinden sonraki metni kopyalar).
