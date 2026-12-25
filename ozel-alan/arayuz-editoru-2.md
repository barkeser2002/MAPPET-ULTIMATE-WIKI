# Özel alan: Arayüz editörü

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](arayuz-editoru.md)

## Düğmeye kod bağlama

İki yol vardır.

**1. Kodu bileşenin içine yaz.** Bileşeni seç, **Davranış** sekmesinde **Bileşen JS işleyicisi** alanına yaz. Kodda `c` ve `uiContext` hazırdır; `function main(c)` yazılmaz. Kimliği `isim` olan bir yazı kutusunu okuyan düğme:

```javascript
c.getSubject().send('Yazdığın: ' + uiContext.getData().getString('isim'));
```

Bileşenin bir kimliği olmalıdır. Kimlik boşsa alanın üstünde **JS işleyicisi için bileşene bir kimlik verin** yazar.

**2. Scripte bağla.** Hiçbir bileşen seçili değilken **Bu arayüzü yöneten script ve fonksiyon** alanına scriptin ve fonksiyonun adını yaz. Ad önce kendi alanında aranır. Fonksiyonun nasıl yazıldığı [arayüzü kaydet, adıyla aç](../rehberler/arayuz/kayitli-arayuz.md) sayfasındadır.

Koddan kurulan menülerde değişen bir şey yoktur: `mappet.createUI(c, "handler")` özel scriptte de çalışır.

## Dikkat

- Düğmedeki kod özel script olarak çalışır; süresi [işlem hakkından](sinirlar.md) gider.
- `c.getServer().getUIs()` ortak arayüzlerle çalışır. Oradan kaydettiğin arayüz kendi alanına gelmez.
- Araç çubuğundaki **Geri al** ve **Yinele** yalnız editör açıkken yaptıklarını geri alır. Scriptlerdeki gibi kayıtlı bir sürüm geçmişi arayüzde ve HUD'da yoktur.
