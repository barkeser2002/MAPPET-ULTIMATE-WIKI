# Rehber: Scriptin sürüm geçmişi

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](surum-gecmisi.md)

## Oyun dışından değişen dosya

Script dosyasını FTP ile ya da bilgisayarındaki bir editörle değiştirirsen bu da geçmişe girer. Mappet değişikliği, geçmişi açtığında ya da script panelden yeniden kaydedildiğinde fark eder ve "oyun dışından değişti" diye yazar. O arada dosyayı birkaç kez değiştirdiysen hepsi tek sürüm olur.

## Adı değişen script

Adını ya da klasörünü değiştirdiğin scriptin geçmişi onunla birlikte taşınır. Önemli scriptin bir kopyasını [.js dosyası](js-dosyasi.md) olarak da sakla.

## Sınırlar

- Script başına son 200 sürüm saklanır. Bir scriptin sıkıştırılmış geçmişi 2 MB'ı aşarsa en eskiler daha erken silinir.
- Yalnız kod saklanır. Benzersiz kutusu ve kütüphaneler gibi [script ayarları](ayar-dosyasi.md) geri gelmez.
- Geçmiş dünya klasöründe değil, `config/mappet_script_history` içinde dünya adıyla durur. Yalnız dünya klasörünü yedekliyorsan bu klasörü de ekle.
- [Kilitli](../../yenilikler/paket-guvenlik/script-kilidi.md) bir scriptin geçmişini, script silinmiş olsa da, yalnız kilit sahibi görür.

## Editördeki diğer yenilikler

Büyük kod yapıştırmak hızlandı: geliştirici ölçümünde 6000 satır 8,5 saniye yerine yarım saniyede yapıştı. Oyun içi [belge araması](../../yenilikler/arayuz/repl-belgeler.md) ve [kod tamamlama](../../yenilikler/arayuz/otomatik-tamamlama.md) yeni sürümün metotlarını da bilir. Kodu bilgisayarındaki dosyadan almak için: [.js dosyasından yükle](js-dosyasi.md).

Deneme durumu: sürüm geçmişi gerçek oyunda, tek oyunculu dünyada ve iki oyunculu yerel ağda denendi. Canlı sunucu sonucu henüz yok.
