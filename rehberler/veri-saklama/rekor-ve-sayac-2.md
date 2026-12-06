# Rehber: Rekor, sayaç ve istatistik

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](rekor-ve-sayac.md)

Zaman damgalı kayıt (son giriş, son ödül) için `Date.now()` değerini `setNumber` ile yaz. Sayı çok büyük görünse de state ondalık sayı tuttuğu için sığar. Gösterirken `new Date(sayi)` ile tarihe çevir; `athenaarena.js` içindeki `fmtDate` ve `ago` ("3 dk önce") fonksiyonları buna örnektir.

Kaynak scriptler: `2048.js`, `Tetris.js`, `atari.js`, `arcade.js`, [`codemandeath.js`](../../root-scripts/codemandeath/index.md)
