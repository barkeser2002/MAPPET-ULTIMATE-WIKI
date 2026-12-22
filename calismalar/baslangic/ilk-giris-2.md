# Çalışma B9: İlk giriş: karşılama ve hediye

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ilk-giris.md)

## Neden böyle

- `ilk` değişkeni sayaç artırılmadan **önce** hesaplanıyor. Sonra sorsaydık anahtar her zaman var olurdu ve kimse ilk kez giremezdi.
- İki ayrı sayaç var: `giris_sayi` oyuncunun, `giris_oyuncu` sunucunun. İkincisi yalnızca ilk girişte artar, yani giriş sayısını değil oyuncu sayısını verir.
- Hediye ayrı fonksiyonda. Yarın hediyeyi değiştirmek isteyen, giriş mantığına dokunmaz.
- `giveItem` envanter doluysa eşyayı yere bırakır; yeni oyuncunun envanteri zaten boştur.

## Bağlama

Sunucu ayarlarında `player_login` tetikleyicisine script bloğu olarak eklenir. Denemek için çıkıp girmene gerek yok: `/mp script exec @s ad`. İlk girişi yeniden denemek için `/mp state clear @s giris_sayi`.

## Kendini sına

1. Her 50. girişte küçük bir ödül ver.
2. En son ne zaman girdiğini sakla ve "3 gündür yoktun" de. İpucu: `Date.now()` farkını 86400000'e böl.
3. Giriş anında oyuncu henüz dünyayı yükleniyor olabilir ve başlığı kaçırabilir. Başlığı iki saniye geciktir ([B5](geri-sayim.md)).
