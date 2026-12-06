# codemanbilgisayar.js — analiz

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_analiz-2.md) · [sonraki](_analiz-4.md)

## Akış
1. [uiAc()](uiAc.md) arayüzü kurar: grafik katmanları, tek bir tıklama alanı ve gereken metin kutuları.
2. [ciz()](ciz.md) katmanları sırayla çizer: duvar kâğıdı ([cizDuvar()](cizDuvar.md)), üst çubuk ve uygulama çubuğu ([cizUst()](cizUst.md)), pencere ([cizPencere()](cizPencere.md)), açık uygulama ([cizUygulama()](cizUygulama.md)), üst katman ([cizOverlay()](cizOverlay.md)).
3. Çizen her işlev tıklanabilir dikdörtgenini bir bölge tablosuna eylem metniyle kaydeder.
4. [pcHandlerIc()](pcHandlerIc.md) tıklamanın koordinatını okur, [aksiyonBul()](aksiyonBul.md) ile bölgeyi bulur ve [aksiyon()](aksiyon.md) çağırır.
5. [aksiyonIc()](aksiyonIc.md) eylem metninin önekine göre ilgili uygulamanın işlevine dağıtır: [postaAksiyon()](postaAksiyon.md), [dosyaAksiyon()](dosyaAksiyon.md), [cizimAksiyon()](cizimAksiyon.md), [haberAksiyon()](haberAksiyon.md), [ayarAksiyon()](ayarAksiyon.md), [hesapAksiyon()](hesapAksiyon.md), [mayinAksiyon()](mayinAksiyon.md).
6. İşlev hangi katmanların kirlendiğini [kat()](kat.md) ile bildirir; yalnızca onlar yeniden çizilip gönderilir.
7. Menü kapanınca [kapanis()](kapanis.md) yarım kalan postayı taslaklara kaydeder.
