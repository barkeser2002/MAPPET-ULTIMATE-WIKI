# Rehber: Sinemada aile koruması

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](aile-korumasi-2.md)

Aile koruması, [sinema odalarında](sinema.md) yetişkin içeriğin açılmasını engeller. Bütün odalarda açık gelir. Yalnız [kurucular](../../ozel-alan/kurucular.md) değiştirebilir.

**Yalnızca yeni sürümde.** Mappet 1.3.41 ve üstü gerekir; eski sürümlerde yoktur.

## Açıkken ne olur

Koruma açıkken, yetkililer ve kurucular dahil herkes yalnız şu sitelerin linklerini açabilir:

- YouTube, Twitch, Kick, Vimeo, Dailymotion ve Streamable
- kurucuların eklediği siteler

Bu sitelerde olsa bile 18+ işaretli videolar ile adında yetişkin içerik geçenler açılmaz.

Koruma yalnız sinemada geçerlidir. Dünyaya konan [video ekranına](video-ekrani-ve-sinema.md) ve `/mp video show` ile [ekranda oynatılan videoya](ekranda-video.md) karışmaz.

## Site ekle

1. Sinemada oda listesini aç. Odadaysan önce **Odalar** düğmesine bas.
2. Alttaki **Aile koruması** düğmesine bas. Bu düğmeyi yalnız kurucular görür.
3. **Ek izinli siteler** kutusuna adları virgülle ayırarak yaz: `ornek.com, video.ornek.net`
4. **Kaydet** düğmesine bas.

Yazdığın sitenin alt adresleri de açılır: `ornek.com` yazınca `video.ornek.com` da geçer. En çok 100 site eklenir.

Yanlış yazılan adlar ve bilinen yetişkin siteleri listeye girmez, uyarı da çıkmaz. Kaydettikten sonra pencereyi yeniden açıp listeye bak.

Eklediğin sitenin sahibi, videoyu izleyen herkesin IP adresini görebilir. Yalnız güvendiğin siteleri ekle.
