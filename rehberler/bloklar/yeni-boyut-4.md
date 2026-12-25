# Rehber: Yeni boyut oluştur

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yeni-boyut-3.md)

Giriş ve çıkışta script çalıştırmak için boyutun paneldeki **Boyut olayları** bölümünü ya da bütün boyutlar için [boyut değiştirme tetikleyicisini](../../yenilikler/script/player-dimension-change.md) kullan.

## Panelden

Mappet panelindeki **Boyutlar** sekmesi komutla kurduğun boyutu da gösterir. Doğma noktası, sabit zaman, hava, PVP, blok kırma ve koyma, zorunlu HUD buradan ayarlanır.

| Düğme | İş |
| --- | --- |
| **Bu boyuta ışınlan** | Kaydeder ve seni oraya götürür |
| **Bu boyutu şimdi kaydet ve başlat** | Kaydeder ve boyutu yükler |
| **Bulunduğunuz konumu ve baktığınız yönü doğma noktası yap** | Durduğun yeri doğma noktası yapar |
| **Boyut ışınlanmasından önce kaydedilen son konuma dön** | Geldiğin yere döner |
| **Ana dünyanın doğma noktasına dön** | Ana dünyaya döner |

`create` yazarken seçemediğin Nether ve End üreteçleri de paneldedir.

## Dikkat edilecekler

- `void`, `overworld` ve `layered` boyutlarda doğma platformu her ışınlanmada yeniden kurulur, üstündeki iki blok da boşaltılır. Tam doğma noktasına yapı kuracaksan panelde **Doğma platformu oluştur** kutusunu kapat ya da doğma noktasını taşı.
- `overworld` türünde doğma noktası Y 100'dedir; havada ya da bir dağın içinde kalabilir. Platformu kapatmadan önce doğma noktasını yerin hemen üstüne taşı.
- `init`, `tp`, `overworld` ve `back` komutlarının cevapları İngilizcedir.

Deneme durumu: komutlar ve sınırlar mod kaynağından doğrulandı. `create` komutu ve bu sayfadaki örnek script için kayıtlı bir oyun içi deneme notu yok.
