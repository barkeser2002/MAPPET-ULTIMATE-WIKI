# Rehber: Oyuncu seçme listesi ve arama kutusu

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](oyuncu-secici.md)

- Seçilen ismi handler'dan sonraki adıma taşımak için state'e ya da `mappet.set("anahtar_" + p.getName(), ad)` ile geçici belleğe yaz, bkz. [geçici bellek](../veri-saklama/gecici-bellek.md).
- Seçimi kullanmadan önce oyuncunun hâlâ çevrimiçi olduğunu `c.getServer().getPlayer(ad)` ile doğrula; `null` dönebilir.
- Son seçilenleri hatırlamak için [`TP.js`](../../scripts/TP/index.md) içindeki virgülle ayrılmış geçmiş listesi işe yarar, bkz. [liste ve geçmiş](../veri-saklama/liste-ve-gecmis.md).

Kaynak scriptler: `amasyalielleme.js`, `KaranlikPortalPolat.js`, `trol.js`, `amasyalikoordinat.js`, [`TP.js`](../../scripts/TP/index.md)
