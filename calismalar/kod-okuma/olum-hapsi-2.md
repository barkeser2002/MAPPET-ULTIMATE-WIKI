# Kod okuma K5: Ölüm hapsi (codemandeath.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](olum-hapsi.md) · [sonraki](olum-hapsi-3.md)

## Cevaplar

1. Yedi: `main` (`player_death`), `giris` (`player_login`), `cikis` (`player_logout`), ve komutla çağrılan `iptal`, `reset`, `resetall`. Yedincisi kendi kendini zamanlayan `adim` döngüsüdür.
2. Bitiş anı değil, kalan süre saklanıyor. Döngü her turda geçen süreyi `kalanMs` değerinden düşer; oyuncu çıkınca döngü durur ve `cikis` kalanı yazar; `giris` kaldığı yerden yeniden başlatır. Eski sürüm bitiş zamanını saklıyordu (`S_BITIS`): oyuncu çıkıp süre dolduktan sonra girince hapisten "kaçmış" oluyor, ama hapis konumunda ve kör kalıyordu.
3. O an hapiste olan oyuncuların çalışan kaydını: kalan süre, dönüş noktası, hapis konumu, döngü kimliği. Her turda değişen sayıyı state'e yazmak diske yük olurdu. Kalan süre state'e 100 turda bir ve çıkışta yazılır. Ayar bunu 10 saniye sayar, ama [içeriden yazılan 2, 3 tick sürer](../../kopya-kagidi/zamanlama-2.md): gerçekte 15 saniyedir. Ani kapanmada en çok bu kadarı kaybolur.
4. Üst sınır (1000 ms): sunucu takılırsa ya da saat ileri atlarsa tek turda dakikalar düşmesin. Alt sınır (0): saat geri alınırsa kalan süre artmasın.
5. Her turda konumuna bakılıyor; hapis noktasından 0.3 bloktan fazla kaymışsa (`> 0.09`, uzaklığın karesi) ışınlanıyor, kaymamışsa yalnızca hızı ve düşme mesafesi sıfırlanıyor. Eski sürüm her turda koşulsuz `tp` ve `effect` komutu çalıştırıyordu; hepsi sohbet kaydına düşüyordu.
6. Döngünün jetonu. `adim` her turda `h.kimlik !== kimlik` ise çıkar. Oyuncu hapisteyken çıkıp hemen girerse eski döngünün son turu hâlâ zamanlanmış olabilir; `giris` yeni bir kayıt ve yeni bir kimlikle başlar, eski döngü kendi kimliğini bulamaz ve biter, bkz. [H5](../hata-avi/cift-dongu.md).
