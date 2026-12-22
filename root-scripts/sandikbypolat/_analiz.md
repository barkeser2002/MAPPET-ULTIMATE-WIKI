# sandikbypolat.js — analiz

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
İçerik `ICERIK` dizisinden aynı sırayla yuvalara konur, rastgelelik yoktur. Düşen sandık izlenir; yere inince efekt oynar ve 30 blok yakındakilere haber verilir.

## Giriş noktaları
- [main()](main.md): sandığı düşürür.
- [takip()](takip.md): düşüşü izleyen döngü.
- [inisEfekti()](inisEfekti.md): iniş efektini oynatır.
- [iptal()](iptal.md): düşen sandığı iptal eder.

## Ayarlar
- `AYAR.yukseklik` (`40`): kaç blok yukarıdan düşecek
- `AYAR.bakisMesafesi` (`48`): en fazla kaç blok ileriye bakabilir
- `AYAR.efektSuresi` (`100`): iniş sonrası ışık sütunu (tick)
- `AYAR.mesafe` (`30`): mesaj/ses yarıçapı (blok)

## Dikkat
- Komutla konum verilebilir: `/mp script exec @p sandikbypolat main {x:200,y:70,z:-50}` (script adından sonra fonksiyon adı da yazılır).
- Örnek içerikteki `pearlstudios:baron_block` bir moda aittir; kendi eşyalarınızla değiştirin.

## İlgili rehberler
- [Nashorn (ES5) kuralları](../../rehberler/temeller/nashorn-kurallari.md)
- [Oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
- [İsim, kimlik ve seçiciyle bulma](../../rehberler/hedefleme/secici-ile-bulma.md)
- [Scriptten script çağırma ve veri aktarma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md)
- [Düşen sandık ve içi dolu blok](../../rehberler/bloklar/dusen-sandik.md)
