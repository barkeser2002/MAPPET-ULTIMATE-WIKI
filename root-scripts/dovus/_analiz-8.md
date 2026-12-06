# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 8/10 · [önceki](_analiz-7.md) · [sonraki](_analiz-9.md)

## Fonksiyon haritası (1/3): genel yardımcılar
- [nowMs()](nowMs.md): milisaniye saati (kullanılmıyor)
- [N()](N.md): `Number(v)` kısaltması
- [pName()](pName.md): oyuncu adı, hata olursa `""`
- [sinirla()](sinirla.md), [lerp()](lerp.md), [rnd()](rnd.md), [yumusat()](yumusat.md): sınırla, doğrusal ara değer, rastgele, smoothstep
- [hata()](hata.md): `mappet.getLogger().error`
- [gs()](gs.md), [gn()](gn.md): state'ten güvenli metin / sayı okuma
- [runCmd()](runCmd.md): komut çalıştırır
- [pos()](pos.md): konumu düz `{x, y, z}` sayılarına çevirir
- [yawAl()](yawAl.md), [pitchAl()](pitchAl.md): güvenli bakış açısı okuma (kullanılmıyor)
- [oyuncuAl()](oyuncuAl.md): oyuncuyu adıyla yeniden bulur
- [fx()](fx.md): tek parçacık çağrısı
- [toz()](toz.md): renkli `reddust`
- [ses()](ses.md): konumda `minecraft:` sesi çalar
- [iksir()](iksir.md), [iksirKaldir()](iksirKaldir.md): adıyla iksir verir / varsa kaldırır
- [halkaY()](halkaY.md), [halkaDik()](halkaDik.md), [kureFx()](kureFx.md), [cizgi()](cizgi.md), [catlak()](catlak.md): parçacık şekilleri
