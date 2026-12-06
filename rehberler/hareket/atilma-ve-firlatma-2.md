# Rehber: Atılma ve fırlatma: setMotion

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](atilma-ve-firlatma.md)

- Atılmadan sonra düşme hasarını istemiyorsan iniş anına kadar `p.setFallDistance(0)` çağır, bkz. [hız ve uçuş](hiz-ve-ucus.md).
- Yerdeki varlığa yalnızca yatay hız verirsen sürtünme hemen yutar. Dikeye 0.2 ile 0.6 arası ekle.
- Yukarı fırlatma `setMotion(0, 1.2, 0)` gibi tek satırdır. Havada asılı tutmak için her tick'te hızı yeniden yazman gerekir, bkz. [döngü kurma](../zamanlama/dongu-kurma.md).
- Atılmayı spam'e karşı [bekleme süresi](../zamanlama/bekleme-suresi.md) ile sınırla.
- Zıplamayı bakışa göre ayarlayabilirsin: [`sekmeasasiwhiteezoic.js`](../../root-scripts/sekmeasasiwhiteezoic/index.md) `getLook().y` değerini 0 ile 1 arasına sıkıştırır; oyuncu yukarı baktıkça ileri hızı azaltıp dikey hızı artırır, yalnızca yerdeyken çalışır ve inene kadar her tick `setFallDistance(0)` çağırır.

Kaynak scriptler: `atraindash.js`, `dashh.js`, `yukalani.js`, `denemeke.js`, [`sekmeasasiwhiteezoic.js`](../../root-scripts/sekmeasasiwhiteezoic/index.md)
