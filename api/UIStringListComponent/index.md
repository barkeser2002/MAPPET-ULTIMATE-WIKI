# UIStringListComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Tıklanarak seçilen metin listesi. Değeri seçilen yazıdır; `id.index` anahtarında sırası bulunur.

- Nasıl alınır: `ui.stringList(["Bir", "İki"])`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- [Tam örnek](_giris.md)
- Ayrıca bak: [Oyuncu seçici](../../rehberler/arayuz/oyuncu-secici.md)
- Özgün İngilizce Javadoc: [ai/api/UIStringListComponent.txt](../../ai/api/UIStringListComponent.txt)

## Öğeler

- [`values`](values.md): Listedeki bütün öğeleri değiştirir
- [`setValues`](setValues.md): Listedeki bütün öğeleri değiştirir; `values(liste)` ile aynı işi yapar
- [`getValues`](getValues.md): Listedeki öğeleri döndürür
- [`selected`](selected.md): Seçili öğeyi sırasıyla ayarlar (0 ilk öğe)

## Görünüm ve kaydırma

- [`background`](background.md): Listenin arkasına renk koyar (`0xAARRGGBB`); renk verilmezse yarı saydam siyah kullanılır
- [`scrollTo`](scrollTo.md): Listeyi, verilen sıradaki öğe en üstte olacak şekilde kaydırır (yeni sürüm)
- [`scrollToEnd`](scrollToEnd.md): Listeyi son öğeye kaydırır (yeni sürüm)
