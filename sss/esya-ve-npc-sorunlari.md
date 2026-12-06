# SSS: Eşya, hasar ve NPC sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](esya-ve-npc-sorunlari-2.md)

## Eşyaya bağladığım script çalışmıyor

- Script bloğundaki ad dosya adıyla aynı mı? `.js` uzantısı yazılmaz.
- Fonksiyon adı doğru mu? Boş bırakılırsa `main` çağrılır.
- Doğru tetikleyiciye mi konuldu? Sağ tık için üç tetikleyici vardır ve her seferinde yalnızca biri çalışır ([sağ tıkın üç tetikleyicisi](../rehberler/esya-tetikleyici/sag-tik.md)).
- Önce scripti tek başına dene: `/mp script exec @s ad`. Orada çalışıyorsa sorun eşyanın ayarındadır.

Bağlama adımları: [scripti eşyaya bağlama](../rehberler/esya-tetikleyici/scripti-baglama.md).

## Eşya bazen çalışıyor, bazen çalışmıyor

Yalnızca havaya tıklama tetikleyicisi doludur. Oyuncu yere, duvara ya da birine bakarken öbür iki tetikleyiciden biri çalışır ve onlar boştur ([hata avı H12](../calismalar/hata-avi/sadece-havaya.md)).

## Vurunca etki rakibe değil bana (ya da bana değil rakibe) işliyor

Vuruş tetikleyicisinde subject vurulan, object vurandır; öteki tetikleyicilerin tersi. "Vurana hız ver" için `c.getObject()`, "vurulanı yavaşlat" için `c.getSubject()` kullanılır ([vuruş tetikleyicisi](../rehberler/esya-tetikleyici/vurus.md), [hata avı H13](../calismalar/hata-avi/kurban-ozne.md)).

## Eşyayı bırakınca etki üzerimde kalıyor

Bırakma tetikleyicisi her durumda çalışmaz. Etkiyi çok uzun süreli verip bırakınca silmeye güvenme; kısa süreli ver ve tutulduğu sürece tazele ([tutma tetikleyicileri](../rehberler/esya-tetikleyici/tutma.md)).
