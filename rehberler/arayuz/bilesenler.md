# Rehber: Bileşenler ve değerlerini okuma

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bilesenler-2.md)

Sık kullanılan giriş bileşenleri ve `handler` içinde okunma biçimleri:

```javascript
// kurarken
ui.toggle("Sadece ben göreyim", ayar.sadeceBen).id("sadece");
ui.trackpad(ayar.menzil).id("menzil").limit(2, 48, true);       // tam sayı
ui.trackpad(ayar.hiz).id("hiz").limit(1, 10, false).increment(0.5);
ui.stringList(isimler, 0).id("liste");
ui.textarea(ayar.not).id("not");

// handler içinde
var data = ctx.getData();
var sadeceBen = data.getBoolean("sadece");
var menzil = data.getInt("menzil");
var hiz = data.getDouble("hiz");
var secilen = String(data.getString("liste"));
var notMetni = String(data.getString("not"));
```

Hangi bileşen veriye ne yazar (Mappet kaynağındaki `populateData`):

- `button`, `icon`: tıklama sayacı (tam sayı). Değeri değil `getLast()` kimliğini kullan.
- `textbox`, `textarea`: dizgi.
- `toggle`: boolean.
- `trackpad`: `limit(min, max, true)` ya da `integer()` verildiyse tam sayı, yoksa ondalık.
- `stringList`: seçili satırın metni.
- `click`: beş ondalık sayılık liste, bkz. [tıklama alanı](../grafik/tiklama-alani.md).
- `item`: eşya NBT'si, `morph`: morph NBT'si.

İpuçları:

- `stringList` bir Java listesi ya da JavaScript dizisi alır. Boş liste yerine `["(boş)"]` gönder; `asdasdasdad.js` böyle yapar.
- Her değişiklikte handler çağrılır. Yazı kutusunda bu her tuş demektir; `kutu.updateDelay(100)` ile gönderimi 100 ms geciktirirsen sunucuya giden paket sayısı düşer.
- `tooltip("açıklama")` fare üstüne gelince açıklama gösterir. `enabled(false)` bileşeni soluk ve tıklanamaz yapar, `visible(false)` gizler.
