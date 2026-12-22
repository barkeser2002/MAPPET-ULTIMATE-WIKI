# Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](diyalog-ekrani-2.md)

Oyuncunun NPC ile konuşurken gördüğü diyalog ekranıdır. Harita yapımcısı diyalog metnini ve yanıtları yazar, oyuncu bu ekranda okuyup yanıt seçer. Sunucu sahibi yalnızca istemci ayarından yazı efektini açıp kapatabilir.

## Nasıl kullanılır

Oyuncu tarafı:
- Diyalog açılınca metin (yeni görünümde) harf harf belirir: saniyede yaklaşık 40 karakter.
- Metin bitince yanıtlar görünür. Yanıtlar belirene kadar yanıt alanının yeri ayrılmış durur, metin yukarı kaymaz.
- Metin yazılırken tıklama, Boşluk, Enter (normal ve numpad) veya bir yanıt tuşu (1-9) metnin tamamını hemen gösterir. Bu tuş bir yanıt seçmez.
- Metin bitmişken `1`-`9` tuşu (sayı satırı ya da numpad) o sıradaki yanıtı seçer. Yanıt satırına tıklamak da seçer.
- Esc: diyalog kapatılabilirse ekranı kapatır ve sunucuya bitirme paketi gönderir. Kapatılamayan diyalogda Esc hiçbir şey yapmaz, 3 saniye boyunca "Bu diyalog kapatılamaz" ipucu görünür.

Harita yapımcısı tarafı:
- Yanıtların sayısı ve sırası diyalog düzenleyicisindeki yanıt sırasıdır. İlk dokuz yanıtın başında `1.` ... `9.` yazar.
- Diyalog "Kapatılabilir" değilse oyuncu yalnızca bir yanıt seçerek ilerleyebilir. Gösterecek yanıt kalmadığında Esc her durumda ekranı kapatır.

## Yeni görünüm ile eski görünüm

Ekran, açılış anında `GuiMappetDashboard.isNewLookEnabled()` değerine bakar (`new_look`, varsayılan açık). Yazı efekti ve metni tamamlama tuşları yalnızca yeni görünümde vardır. Eski görünümde metin bir anda gösterilir, yanıtlar tıklanabilir düz metin olarak çıkar. İlk dokuz yanıtın numarası (`ReplyKeys.prefix`) ve `1`-`9` tuşları iki görünümde de çalışır.
