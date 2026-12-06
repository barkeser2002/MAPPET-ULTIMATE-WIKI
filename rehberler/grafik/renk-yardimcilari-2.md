# Rehber: Renk ve çizim yardımcıları

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](renk-yardimcilari.md)

Sıfır ya da eksi boyutlu dikdörtgeni atlamak ilerleme çubuklarında işe yarar: doluluk sıfırken hiçbir şey çizilmez.

Etiket ve butonlarda renk saydamlık baytı olmadan verilir: `b.background(0x0f3460)`, `etiket.color(0xffffff)`. `label.background(0x88000000)` ise ARGB alır.

Kaynak scriptler: `arcade.js`, `2048.js`, `athenaarena2.js`, `zumrutpazariv2amasyali.js`
