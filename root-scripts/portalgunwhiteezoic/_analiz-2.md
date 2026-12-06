# portalgunwhiteezoic.js — analiz

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

## Nasıl çalışır
1. [main()](main.md) aynı tick'te iki kez çalışmayı engeller: boyut ile dünya zamanını `click` alanına yazar, aynıysa çıkar.
2. `player.rayTraceBlock(32)` bakılan bloğu verir; nokta o bloğun üstünün ortasıdır. [portalReady()](portalReady.md) zeminin katı, üstündeki iki bloğun boş olmasını ister.
3. B seçilince iki noktanın aynı boyutta ve en az 4 blok uzakta olduğu denetlenir, rastgele jeton üretilir ve [runPortalPair()](runPortalPair.md) döngüyü başlatır.
4. Döngü her 3 tick'te iki uca parçacık halkası çizer ([drawPortalRing()](drawPortalRing.md)), dört turda bir portal yüzeyini morph olarak gösterir ([drawPortalSurface()](drawPortalSurface.md), `world.displayMorph`).
5. [transferPortal()](transferPortal.md) uçtaki kutuda duran oyuncuları tarar, yarıçap içindekileri diğer uca taşır, hızlarını ve düşme mesafelerini sıfırlar.

## Dikkat
- `locked` tablosu gidip gelmeyi önler: ışınlanan oyuncu varış portalının içinde durduğu sürece yeniden ışınlanmaz, dışarı çıkınca kilidi kalkar.
- Jeton, bağlantı kesilip yeniden kurulduğunda eski döngüyü durdurur.
- Sahip çıkarsa ya da başka boyuttaysa portal çalışmaz; sahip çıktığında kayıt silinir.
- Döngüde hata olursa bağlantı kapatılır ve sahibine hata yazılır; döngü sessizce ölmez.

## İlgili rehberler
- [Java.type](../../rehberler/java/java-type.md)
