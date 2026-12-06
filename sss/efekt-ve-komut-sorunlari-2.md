# SSS: Efekt ve komut sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](efekt-ve-komut-sorunlari.md)

## Komut çalışmıyor

1. Dönen sayıya bak: `c.executeCommand(...)` 0 döndürüyorsa komut başarısızdır.
2. Aynı komutu sohbete yazıp dene; oyun hatayı söyler.
3. `p.executeCommand` oyuncunun yetkisiyle çalışır; yetki isteyen komutta sessizce başarısız olur.
4. Koordinatı kısalt: `x.toFixed(2)`. Çok uzun ondalık ya da `1e-7` gibi yazım komutu bozar.
5. Yazım 1.12.2'ye ait olmalı; yeni sürümlerin `execute as ... run` biçimi yoktur ([komutlar](../kopya-kagidi/komutlar.md)).
6. Yetki ve sunucu yönetimi komutları bu wiki'nin anlattığı Mappet sürümünde scriptten çalışmaz ([güvenlik](../guvenlik/index.md)).

## Komut yanlış kişiyi etkiliyor

`@p` en yakın oyuncudur; komutu çalıştıran kişi olmak zorunda değildir. Kullananı hedeflemek için `@s`, belirli kişi için adını yaz. Vuruş tetikleyicisinde `@s` vurulandır ([eşyalarda sık hatalar](../rehberler/esya-tetikleyici/sik-hatalar.md)).

## Patlama blokları kırıyor

`dunya.explode(x, y, z, guc)` kısa biçimi araziyi de kırar. Yalnızca görüntü ve hasar için uzun biçimi kullan ve son iki argümanı `false` ver ([patlama ve yıldırım](../rehberler/efektler/patlama-ve-yildirim.md)).

## Efekt herkeste değil, yalnızca bende çıkıyor

Oyuncuya özel çağrı kullanılmıştır: `p.playSound`, oyuncu verilen `spawnParticles`, `p.sendTitle`. Herkese göstermek için dünyadaki karşılığını kullan ya da yakındaki oyuncuları gezip her birine gönder ([yarıçap taraması](../rehberler/hedefleme/yaricap-taramasi.md)).
