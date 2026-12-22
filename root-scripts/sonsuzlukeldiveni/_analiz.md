# sonsuzlukeldiveni.js — analiz

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Şarj, şaklatma ve tozlaşma aşamaları sinematik oynar. Toz olanlar listelenir; tek tek ya da toplu geri getirilir. Varsayılan ayarda oyuncuların çevresindeki mobların yarısı da yok olur ve geri gelmez; bu seçenek panelden kapatılabilir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [parmakSaklat()](parmakSaklat.md): 6 saniye içinde iki kez çağrılınca şaklatır.
- [geriGetir()](geriGetir.md): toz olan herkesi geri getirir.
- [tozGiris()](tozGiris.md): oyuncu girişi tetikleyicisi.
- [tozAcil()](tozAcil.md): süren şaklatmayı durdurur.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.sahipler` (`[]`): gücü kullanabilecek oyuncular (küçük harf). BOŞ = eşyaya sahip herkes! DOLDUR!
- `AYAR.korumali` (`[]`): asla tozlaşmayacak oyuncular (küçük harf). Şaklıtan kişi her zaman korunur
- `AYAR.taslarEsya` (`{}`): (isteğe bağlı) taş eşyaları: { zihin: "mod:mind_stone", zaman: "..." }; boş = eşya gerekmez
- `AYAR.dongu` (`2`): döngü aralığı (tick)
- `AYAR.maxMob` (`150`): tek şaklatmada en fazla toplanacak mob
- `AYAR.mobMenzil` (`48`): her oyuncunun çevresinde mob aranır (blok)

## Dikkat
- Bütün sunucuyu etkiler; önce ayarlardaki PROVA seçeneğiyle deneyin (sinematik yalnız sizde oynar, kimse etkilenmez).

## İlgili rehberler
- [İsim, kimlik ve seçiciyle bulma](../../rehberler/hedefleme/secici-ile-bulma.md)
- [JSON ile yapılı veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
