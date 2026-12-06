# Rehber: State temelleri

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](state-temelleri.md)

- Önek, temizliği de kolaylaştırır: `resetMasked("envcal_*")` scriptin bütün kayıtlarını siler.

Oyuncunun bütün state'ini silen bir bakım menüsü örneği `States-Polat.js` dosyasında var: bir buton kendi kayıtlarını, diğeri çevrimiçi herkesinkini `clear()` ile temizler. Bu, görev ve diğer scriptlerin kayıtlarını da sileceği için yalnızca test sunucusunda kullanılmalı.

State değeri Mappet panelinden ve koşullardan da okunabilir; script ile görev ya da diyalog arasında veri taşımanın yolu budur.

Kaynak scriptler: `States-Polat.js`, `PolatKol.js`, `lokiiluzyontick.js`, `sentry_madde.js`, `atraindash.js`
