# Rehber: Envanter arayüzü: başkasının eşyalarını gösterme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](envanter-arayuzu-2.md)

Seçili yuvayı vurgulamak için ızgaranın altına boş bir grafik bileşeni koy ve seçimde içine çerçeve çiz (`g.removeAll(); g.rect(...)`), bkz. [katmanlar](../grafik/katmanlar.md).

Dikkat edilecekler:

- Hedef oyuncunun adını menü açılırken state'e yaz; işleyici her çağrıda oyuncuyu adından yeniden bulsun. Menü açıkken hedef çıkabilir.
- Seçim sırasında gördüğün eşya ile alma anındaki eşya farklı olabilir (yuvaya başka şey konmuş). Kesinlik gerekiyorsa seçimde eşyanın parmak izini de sakla ve alırken karşılaştır, bkz. [eşya kaydetme](esya-kaydetme.md).
- Bu tür bir menü güçlü bir yetkidir. Kimin açabileceğini ve hangi mesafeden açılabileceğini sınırla, bkz. [yetki kontrolü](../temeller/yetki-kontrolu.md) ve [bakılan varlık](../hedefleme/bakilan-varlik.md).
- Kendi envanterini düzenleme menüsünde `ui.item` bileşenini açık bırakırsan oyuncu eşya seçiciden istediği eşyayı alabilir. Yalnızca yaratıcı araçlarda açık bırak.

Kaynak scriptler: `EnventerCalByPolat.js`, `esyacalma.js`, `itemcal.js`, `DwayneItem.js`
