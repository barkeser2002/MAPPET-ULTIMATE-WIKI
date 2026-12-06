# Rehber: Panel iskeleti: durum, çizim, işleyici

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](panel-iskeleti-2.md)

```javascript
function kat(ctx) { for (var i = 1; i < arguments.length; i++) ctx.kat[arguments[i]] = 1; }

// eylem içinde
st.sekme = "ayar";
kat(ctx, "ust", "app");
```

Eylem işlevleri çizim yapmaz, yalnızca durumu değiştirir ve neyin yenilenmesi gerektiğini söyler. Bu ayrım sayesinde aynı eylem menüden, tuştan ve komuttan çağrılabilir.

Dikkat edilecekler:

- Bu boyuttaki scriptte "tekil" ayarını aç; yoksa her tıklamada bütün dosya yeniden derlenir. `codemanbilgisayar.js` kurulum notunda bunu en büyük hız kazancı olarak belirtir, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).
- Kapanışta yarım işleri toparla (taslak kaydet, seçimleri sıfırla), bkz. [bildirim ve taslak](bildirim-ve-taslak.md).
- Kalıcı veriyi her işleyici çağrısında yeniden okumak pahalıysa bellekte bir kopya tut ve yalnızca değiştiğinde yaz.

Kaynak scriptler: `codemanbilgisayar.js`, `test.js`, `codemanmarket.js`, `athenastore.js`, `athenarpmerkezi.js`, `codemanskilltree.js`
