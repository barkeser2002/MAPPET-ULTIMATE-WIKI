# Kod okuma K4: Zincir kanca (zincirkanca.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](zincir-kanca.md) · [sonraki](zincir-kanca-3.md)

## Cevaplar

1. Altı: bekleme süresi; geçerli hedef (ışın, oyuncu, kendisi değil, canlı); isteğe bağlı hizip; hedef eğilmiyor ve binekte değil; arada blok yok; hedef başka bir zincirde değil. Bekleme süresi ancak hepsi geçildikten sonra, kilitle birlikte yazılır. Boşa basan ya da engele takılan oyuncu 8 saniye cezalandırılmaz.
2. Sunucu yeniden başlayınca ikisi de silinir: kimse sonsuza kadar kilitli kalmaz, bekleme süreleri sıfırlanır. Ve diske hiç yazılmazlar; saniyede 20 kez okunan bir kilit için doğru yer burasıdır, bkz. [geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md).
3. `"<bitiş anı>:<atanın kimliği>"`. Birincisi son kullanma tarihidir: başka bir kanca, kilidin başındaki sayı şimdiden büyükse hedefi "meşgul" sayar; döngü bir nedenle ölse bile kilit 6 saniye sonra kendiliğinden geçersizleşir. İkincisi jetondur: `pull` her turda kilidin hâlâ kendi değeri olduğuna bakar, değilse çıkar. Üçüncüsü sahipliktir: `finish` kilidi yalnızca hâlâ kendisininse siler; başkasının kilidini ezmez.
4. Kapanış için. `frame`, `stalled`, `previous`, `lock`, `casterName` gibi değişkenler o kancaya özeldir ve iç fonksiyonlar onları doğrudan görür. Aynı anda atılan her kancanın kendi kopyası olur; hiçbir şey ortak değişkende ya da state'te tutulmaz.
