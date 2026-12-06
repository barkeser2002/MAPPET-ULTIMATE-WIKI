# Rehber: Liste ve geçmiş tutma

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](liste-ve-gecmis.md)

Sınır koymak şart: sınırsız büyüyen liste her kayıtta biraz daha yavaşlar ve oyuncu verisini şişirir. Morph NBT'si gibi büyük kayıtlarda sınır 10-20 arasında tutulmalı.

Mesajlaşma gibi çok satırlı kayıtlarda `TelsizByPolat.js` her konuşmayı ayrı anahtarda saklar (anahtar iki numaranın birleşimidir) ve ekranda yalnızca son satırları gösterir; kaydırma çubuğu eski satırlara ulaşır.

Kaynak scriptler: `TP.js`, `kilik.js`, `ResettingEllemeyinBozulur.js`, `ResettingSword1.js`, `TelsizByPolat.js`
