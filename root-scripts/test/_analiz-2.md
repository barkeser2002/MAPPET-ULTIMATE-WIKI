# test.js — analiz

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Akış
1. [uiAc()](uiAc.md) arayüzü kurar ve [cizPC()](cizPC.md) bütün ekranı çizer: duvar kâğıdı, üst çubuk, görev çubuğu, pencere ve açık uygulama.
2. Her uygulamanın tek bir çizim işlevi vardır: [appDesktop()](appDesktop.md), [appMail()](appMail.md), [appFiles()](appFiles.md), [appPaint()](appPaint.md), [appGallery()](appGallery.md), [appNews()](appNews.md), [appSettings()](appSettings.md), [appAbout()](appAbout.md).
3. [pcHandlerIc()](pcHandlerIc.md) tıklamayı eylem metnine çevirir, [aksiyon()](aksiyon.md) öneke göre dağıtır: [aksiyonMail()](aksiyonMail.md), [aksiyonFile()](aksiyonFile.md), [aksiyonPaint()](aksiyonPaint.md), [aksiyonGaleri()](aksiyonGaleri.md), [aksiyonHaber()](aksiyonHaber.md), [aksiyonAyar()](aksiyonAyar.md), [aksiyonKabuk()](aksiyonKabuk.md).
4. Değişiklikten sonra ekran [yerindeCiz()](yerindeCiz.md) ile yerinde yenilenir ya da [yenidenAc()](yenidenAc.md) ile baştan açılır.
5. Üst katmanlar: başlat menüsü ([cizStartMenu()](cizStartMenu.md)), sağ tık menüsü ([cizCtx()](cizCtx.md)), pencere ([cizModal()](cizModal.md), [modalUygula()](modalUygula.md)), bildirim ([cizToast()](cizToast.md)).

## Yeni sürümle farkı
- Burada pencere sabit 720x460; yeni sürüm ekranı ölçüp 400x236 ile 760x470 arasında boyutlanır.
- Burada arayüz durumu oyuncu state'ine yazılır ve her değişiklik `state_changed` tetikleyicisini çalıştırır; yeni sürüm durumu geçici belleğe taşır.
- Kalıcı verinin anahtarları aynıdır; yeni sürüm bu kayıtları okuyup kendi biçimine taşır.
- Yeni sürümde Hesap, Mayın ve Sistem uygulamaları, posta eki ve eşya kargosu, haber kategorileri ve yetkili listesi eklenmiştir.
