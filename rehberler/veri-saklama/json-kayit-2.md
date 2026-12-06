# Rehber: JSON ile yapılı veri saklama

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](json-kayit.md)

- Anahtara sürüm eki koy (`market_v1`). Yapıyı kökten değiştirirsen `v2` anahtarına geç; eski veri bozulmadan kalır.
- İki script aynı anahtarı okuyup yazabilir. Market menüsü ve yönetim paneli ayrı dosyalardır ama aynı sunucu state'ini kullanır; biri stoğu düşürür, diğeri ürünü düzenler.
- Oku, değiştir, yaz adımlarını aynı fonksiyon çağrısında bitir. Veriyi menü açılırken okuyup dakikalar sonra yazarsan arada başkasının yaptığı değişikliği ezersin.
- Kayıt büyüdükçe her okuma ve yazma pahalanır. Oyuncuya özel veriyi oyuncunun state'ine, ortak veriyi sunucuya böl.
- Kısa alan adları (`sc`, `hi`, `ph`) sık yazılan kayıtlarda boyutu küçültür; `2048.js` oyun durumunu böyle tutar.

Kaynak scriptler: [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md), [`codemanmarketyonetimpaneli.js`](../../root-scripts/codemanmarketyonetimpaneli/index.md), `athenastore.js`, `2048.js`, `kilik.js`
