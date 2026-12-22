# ezo_kiskac.js — analiz

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Kol pozları morph'un uzuvlarıyla oynatılır. Enerji önce avuçta toplanır, hedefin gövdesine akar, parmak halkası daralır ve patlar. Kırılan bloklar sonradan yerine konur.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
Dosyada açıklamalı 18 ayar var; ilk 14 tanesi:
- `CONFIG.sahip` (`"OyuncuAdi"`): boş "" bırakırsan herkes kullanabilir
- `CONFIG.menzil` (`30`): hedef arama menzili
- `CONFIG.kopmaMesafesi` (`48`): hedef bu kadar uzaklaşırsa işlem iptal olur
- `CONFIG.hasar` (`20`): patlamada verilen hasar (0 = hasarsız)
- `CONFIG.geriItme` (`1.2`): patlamada dışa itme gücü
- `CONFIG.patlamaYaricap` (`4.5`): hasar / itme alanı
- `CONFIG.kirmaYaricap` (`2.6`): kırılan blok alanı (restoreTick sonra geri gelir)
- `CONFIG.restoreTick` (`100`): bloklar kaç tick sonra geri gelsin (100 = 5 sn)
- `CONFIG.enkaz` (`28`): etrafa saçılan blok sayısı
- `CONFIG.vanillaPatlama` (`false`): true: ek olarak vanilla patlama parçacığı çıkar
- `CONFIG.boyut` (`64`): displayMorph parametresi (önceki scriptlerle aynı)
- `T_KALDIR` (`16`): kol kalkar
- `T_AKIS` (`40`): yeşil akış hedefe ulaşır
- `T_TUT` (`20`): gövde kavranır

## Dikkat
- Yüklenen dosyanın adı `ezo 2.js` idi; bağlantılarda boşluk sorun çıkardığı için klasör `ezo_kiskac` adını aldı. [ezo2](../ezo2/index.md) ayrı bir scripttir.
- Yalnızca `sahip` değerindeki oyuncu kullanır; boş bırakılırsa herkes kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.
