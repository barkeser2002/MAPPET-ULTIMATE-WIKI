# Script kilidi ve yaratıcı kipte eşya koruması

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](script-kilidi.md)

## Neyi korumaz

- Sunucu dosyalarına erişen kişi kodu yine okuyabilir. Kilit, panelden bakanlar içindir; dosya erişimini güvendiğin kişilerle sınırla.
- Ekran, tetikleyici ve diyalog içine doğrudan yazılan kod kilitlenmez. Gizli kalacak kodu bir script'e taşı, oradan çağır.
- Kilitli script'in ayrı bir kopyasını sen sakla: içerik paketi onu taşımaz.

Deneme durumu: kilit düğmesi oyunda denenmedi, yalnız kod testlerinde sınandı. Aşağıdaki eşya koruması için de kayıtlı bir oyun içi deneme notu yok.

## Yaratıcı kipte eşya koruması

İzni olmayan oyuncu yaratıcı kipte olsa bile:

- Script ya da komut taşıyan eşyayı envantere alamaz. "Script ya da komut taşıyan bir eşyayı buradan alamazsın" yazısı çıkar.
- İçi dolu bir tetikleyici bloğunu Ctrl + orta tıkla kopyalayamaz.

Korumadan iki grup etkilenmez: operatörler ve güvenlik panelinde hem **Scriptli eşyalar** hem **Tetikleyici ve blok düzenleyicileri** izni olanlar. İzinler nasıl verilir: [güvenlik paneli](guvenlik-paneli.md).

Harita ekibinden biri scriptli eşyayı alamıyorsa bu iki izinden biri eksiktir. Oyunculara dağıtacağın eşyayı yaratıcı kipten aldırma, [script'le ver](../../rehberler/envanter/index.md).

Tek başına kilit ya da eşya koruması sunucuyu korumaz. Diğer ayarlar: [güvenlik sertleştirme](sertlestirme.md).
