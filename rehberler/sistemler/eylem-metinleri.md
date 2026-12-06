# Rehber: Eylem metinleri: girdiyi yönlendirme

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](eylem-metinleri-2.md)

Yüzlerce düğmesi olan panelde her düğme için ayrı `if` yazılmaz. Her tıklanabilir şey bir eylem metni taşır; metin tür ve değerden oluşur:

```
app:posta          uygulamayı aç
posta_ac:17        17 numaralı postayı aç
sayfa:+            sonraki sayfa
ovl:menu           açılır menüyü aç ya da kapat
```

Çözme ve dağıtma:

```javascript
function eylemUygula(c, p, st, veri, eylem, ctx)
{
    var i = eylem.indexOf(":");
    var tur = i >= 0 ? eylem.substring(0, i) : eylem;
    var arg = i >= 0 ? eylem.substring(i + 1) : "";

    // kabuk: her yerde geçerli eylemler
    if (eylem === "kapat") { kapanis(p, st); p.closeUI(); return; }
    if (tur === "app") { st.app = (st.app === arg) ? "masaustu" : arg; kat(ctx, "ust", "app"); return; }
    if (tur === "ovl") { st.ovl = (st.ovl === arg) ? "" : arg; kat(ctx, "ovl"); return; }

    // modüller: öneke göre
    if (tur.indexOf("posta") === 0) { postaEylem(c, p, st, veri, tur, arg, ctx); return; }
    if (tur.indexOf("dosya") === 0) { dosyaEylem(c, p, st, veri, tur, arg, ctx); return; }
    if (tur.indexOf("ayar") === 0) { ayarEylem(c, p, st, veri, tur, arg, ctx); return; }
}
```

Önek kuralı dosyayı kendi içinde modüllere ayırır: posta ile ilgili her eylem `posta` ile başlar ve tek bir işleve gider. Yeni özellik eklerken ana dağıtıcıya tek satır eklenir.

Gerçek düğmelerle kurulan panelde aynı fikir bileşen kimliğiyle uygulanır. `athenarpmerkezi.js` düğme kimliklerini `nav_`, `sub_`, `flt_`, `a_` önekleriyle verir; işleyici `getLast()` değerinin önekine bakıp ilgili bölüme gider.
