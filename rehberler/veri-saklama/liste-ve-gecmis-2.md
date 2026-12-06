# Rehber: Liste ve geçmiş tutma

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](liste-ve-gecmis.md)

`kilik.js` ve `ResettingEllemeyinBozulur.js` oyuncunun morph'unu belirli aralıklarla okur ve yalnızca değiştiyse geçmişe ekler. `ResettingSword1.js` bu geçmişi sondan başa doğru uygular: oyuncular adım adım önceki görünümlerine döner, bkz. [morph geçmişi](../morph/morph-gecmisi.md).

Sınır koymak şart: sınırsız büyüyen liste her kayıtta biraz daha yavaşlar ve oyuncu verisini şişirir. Morph NBT'si gibi büyük kayıtlarda sınır 10-20 arasında tutulmalı.

Mesajlaşma gibi çok satırlı kayıtlarda `TelsizByPolat.js` her konuşmayı ayrı anahtarda saklar (anahtar iki numaranın birleşimidir) ve ekranda yalnızca son satırları gösterir; kaydırma çubuğu eski satırlara ulaşır.

Kaynak scriptler: [`TP.js`](../../scripts/TP/index.md), `kilik.js`, `ResettingEllemeyinBozulur.js`, `ResettingSword1.js`, `TelsizByPolat.js`
