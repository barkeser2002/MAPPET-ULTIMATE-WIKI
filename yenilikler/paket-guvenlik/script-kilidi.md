# Script kilidi ve yaratıcı kipte eşya koruması

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](script-kilidi-2.md)

İki ayrı koruma var. **Script kilidi**, bir script'in kodunu panelde kilit sahibi dışında herkesten gizler. **Eşya koruması**, izni olmayan oyuncunun yaratıcı kipte komutlu ya da scriptli eşya almasını engeller.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## Script kilidi: ne değişir

- Kilitli script çalışmaya devam eder. Tetikleyiciler, eşyalar ve öteki script'ler onu eskisi gibi çağırır.
- Kodunu yalnız kilit sahibi görür ve değiştirir. Başkası panelde kod yerine şu yazıyı görür: "Bu script kilitli. Kodunu yalnızca kilit sahibi görebilir ve değiştirebilir."
- [Sürüm geçmişini](../../rehberler/temeller/surum-gecmisi.md) de yalnız kilit sahibi açabilir.
- Kilitli script silinse de adı kilitli kalır: aynı adla script'i yalnız kilit sahibi açabilir. Bkz. [1.3.41 notları](../surum-notlari.md).
- `/mp pack export` kilitli script'i pakete almaz ve kaç script'in dışarıda kaldığını yazar.

Panelde bu yazıyı görüyorsan script bozuk değildir. Değişiklik için kilit sahibine sor.

## Kilitleme

Kilit, **Scriptler** panelindeki kilit simgesindedir (**Script kilidi...**). Simgeyi yalnız kilit sahibi görür. Komutu yoktur.

| Seçenek | İş |
| --- | --- |
| **Bu scripti kilitle** | Açık olan script'i kilitler. |
| **Kilidi aç** | Kilidi kaldırır. Birbirini kullanan script'lerin kilidi birlikte açılır. |
| **Bütün scriptleri kilitle** | Hepsini kilitler. |

Birbirini kütüphane ya da `require` ile kullanan script'ler birlikte kilitlenir. Onay penceresi hangilerinin kilitleneceğini listeler.

Kilitli bir script'i kütüphane olarak kullanan ekran kodu çalışmaz. O ekranda kütüphaneye eklemek yerine script'i `executeScript` ile çağır.
