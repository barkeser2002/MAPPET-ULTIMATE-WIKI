# Kod okuma K5: Ölüm hapsi (codemandeath.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](olum-hapsi.md) · [sonraki](olum-hapsi-3.md)

## Cevaplar

1. Yedi: `main` (`player_death`), `giris` (`player_login`), `cikis` (`player_logout`), ve komutla çağrılan `iptal`, `reset`, `resetall`. Yedincisi kendi kendini zamanlayan `adim` döngüsüdür.
2. Bitiş anı değil, kalan süre saklanıyor. Döngü her turda geçen süreyi `kalanMs` değerinden düşer; oyuncu çıkınca döngü durur ve `cikis` kalanı yazar; `giris` kaldığı yerden yeniden başlatır. Eski sürüm bitiş zamanını saklıyordu (`S_BITIS`): oyuncu çıkıp süre dolduktan sonra girince hapisten "kaçmış" oluyor, ama hapis konumunda ve kör kalıyordu.
3. O an hapiste olan oyuncuların çalışan kaydını: kalan süre, dönüş noktası, hapis konumu, döngü kimliği. Her 2 tick'te değişen bir sayıyı state'e yazmak diske sürekli yük olurdu. Kalan süre state'e 200 tick'te bir (`kayitTick`) ve çıkışta yazılır. Ani kapanmada kaybolan en çok 10 saniyelik ilerlemedir: oyuncu en fazla 10 saniye fazla yatar.
4. Üst sınır (1000 ms): sunucu takılırsa ya da saat ileri atlarsa tek turda dakikalar düşmesin. Alt sınır (0): saat geri alınırsa kalan süre artmasın.
5. Her 2 tick'te konumuna bakılıyor; hapis noktasından 0.3 bloktan fazla kaymışsa (`> 0.09`, uzaklığın karesi) ışınlanıyor, kaymamışsa yalnızca hızı ve düşme mesafesi sıfırlanıyor. Eski sürüm her 2 tick'te koşulsuz `tp` ve `effect` komutu çalıştırıyordu: saniyede 10 komut, her biri ayrıştırılıp sohbet kaydına düşen.
6. Döngünün jetonu. `adim` her turda `h.kimlik !== kimlik` ise çıkar. Oyuncu hapisteyken çıkıp hemen girerse eski döngünün son turu hâlâ zamanlanmış olabilir; `giris` yeni bir kayıt ve yeni bir kimlikle başlar, eski döngü kendi kimliğini bulamaz ve biter, bkz. [H5](../hata-avi/cift-dongu.md).
