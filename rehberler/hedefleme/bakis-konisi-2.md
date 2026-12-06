# Rehber: Bakış konisi: açıyla hedef seçme

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bakis-konisi.md)

- Hedefin göğüs hizası (`p.y + 1.0`) alınır; ayak noktası alınırsa yakındaki hedefte açı büyür.

Ayar önerileri:

- Eşik 10-15 derece yakın dövüş için rahat, 5 derece uzak mesafe için isabetlidir. `darbeemilimi.js` 10 blok menzilde 15 derece kullanır.
- Aynı fonksiyon arşivde altı scriptte neredeyse kelimesi kelimesine var (`parcala.js`, `jumpscares.js`, `Voidlarspine.js`...). Ortak kütüphane scriptine taşımak mantıklıdır, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).
- Koni duvarı görmez. Duvar arkasındaki hedefi elemek için seçilen hedefe `world.rayTraceBlock(...)` ile görüş hattı kontrolü ekle, bkz. [çekme ve kanca](../hareket/cekme-ve-kanca.md) içindeki `chainBlocked`.
- NPC ve mobları da hedeflemek için filtreyi `e.isLivingBase()` yap.

Kaynak scriptler: `30blokparcalama.js`, `darbeemilimi.js`, `jumpscares.js`, `parcala.js`, `Voidlarspine.js`, `deneme1.js`
