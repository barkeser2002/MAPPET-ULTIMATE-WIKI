# Rehber: İsim, kimlik ve seçiciyle bulma

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](secici-ile-bulma.md)

- Komutlara verilecek hedef için seçiciyi doğrudan komutun içine yaz; varlıkları tek tek gezmeye gerek kalmaz, bkz. [komut çalıştırma](../sohbet-ve-komut/komut-calistirma.md).

Uyarı: `getEntities("@e")` yüklü bütün varlıkları döndürür. `highperc.js` bunu her çalıştırmada yapar; kalabalık sunucuda pahalıdır. Yarıçap ya da tür filtresi ekle (`@e[r=50]`), veya `world.getEntities(x, y, z, 50)` kullan.

Varlık nesnesini tick'ler arasında saklamak yerine kimliğini sakla. Nesne, varlık öldüğünde ya da bölge bellekten çıktığında geçersiz kalır; kimlikle yeniden bulmak güvenlidir.

Kaynak scriptler: `sandikbypolat.js`, `highperc.js`, [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md), `deicideye.js`, `ZorlaBakis.js`
