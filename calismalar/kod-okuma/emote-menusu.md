# Kod okuma K1: Emote menüsü (codemanemote.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](emote-menusu-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Script:** [codemanemote.js](../../root-scripts/codemanemote/index.md) (72 satır) · **Önce yap:** [B7](../baslangic/ilk-menu.md)

Önce scriptin tamamını oku, sonra soruları cevaplamaya çalış. Cevaplar aşağıda.

## Sorular

1. Listeye yedinci bir satır eklemek için kaç satır kod değişir? Panelin yüksekliği ne olur?
2. `konum(comp, x, y, w, h)` ne işe yarıyor? Neden `rx(0.5, x - W / 2)` yazılmış?
3. Bir butona basıldığında hangi emote olduğu nasıl bulunuyor?
4. "Boş Slot" butonuna basılınca ne olur? Bunu sağlayan iki ayrı yer var; ikisini de bul.
5. Emote nasıl oynatılıyor? Script animasyonu kendisi mi yapıyor?
6. `ui.transition(...)` çağrısı `try` içinde, `b.hover("pulse").click("pulse")` değil. Bu fark ne zaman sorun çıkarır?
7. `handler` içinde `em_kapat` denetimi, `em_` ile başlama denetiminden önce geliyor. Sırayı değiştirseydik script bozulur muydu?

## Cevaplar

1. Tek satır: `EMOTELAR` dizisine `{ ad: ..., olay: ... }` eklemek. Butonlar bu diziden döngüyle üretilir ve yükseklik ondan hesaplanır: `H = UST + EMOTELAR.length * (BTN_H + ARA) + 6`. Altı satırla 188, yedi satırla 213 piksel.
2. Panel içi koordinatı ekran ortasına göre kaymaya çevirir. Bileşenler "panelin sol üst köşesinden x, y" diye düşünülerek yerleştirilir; fonksiyon panelin yarı genişliğini çıkarıp `rx(0.5, ...)` ile ortalar. Panel her çözünürlükte ortada kalır, bkz. [yerleşim](../../rehberler/arayuz/yerlesim.md).
3. Butonun kimliği sıra numarasını taşır: `"em_" + i`. `handler` kimliğin başındaki üç harfi atıp sayıya çevirir (`Number(last.substring(3))`) ve aynı diziden kaydı alır.
