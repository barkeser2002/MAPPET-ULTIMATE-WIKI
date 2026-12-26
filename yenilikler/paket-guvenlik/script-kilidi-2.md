# Script kilidi ve yaratıcı kipte eşya koruması

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](script-kilidi.md) · [sonraki](script-kilidi-3.md)

## Silinen kilitli script

Silinen kodu yalnız kilit sahibi geri alabilir: aynı adla yeni bir script oluşturur, [Sürüm geçmişi...](../../rehberler/temeller/surum-gecmisi.md) içinden eski sürüme döner. Klasörüyle birlikte silinen scriptten yalnız geçmişe daha önce girmiş sürümler geri gelir.

Adı yeniden herkese açmak için kilit sahibi o adla bir script oluşturur ve **Kilidi aç** der.

## Neyi korumaz

- Sunucu dosyalarına erişen kişi kodu yine okuyabilir. Kilit, panelden bakanlar içindir; dosya erişimini güvendiğin kişilerle sınırla.
- Ekran, tetikleyici ve diyalog içine doğrudan yazılan kod kilitlenmez. Gizli kalacak kodu bir script'e taşı, oradan çağır.
- Kilitli script'in ayrı bir kopyasını sen sakla: içerik paketi onu taşımaz.

Deneme durumu: kilit düğmesi oyunda denenmedi, yalnız kod testlerinde sınandı. Aşağıdaki eşya koruması için de kayıtlı bir oyun içi deneme notu yok.
