# Kod okuma K7: Kaybolma (spectator-auto20s.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kaybolma-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Script:** [spectator-auto20s.js](../../scripts/spectator-auto20s/index.md) (yaklaşık 260 satır) · **Önce yap:** [B5](../baslangic/geri-sayim.md), [H5](../hata-avi/cift-dongu.md)

Oyuncuyu ayarladığı süre boyunca izleyici kipine alan, sonra hayatta kalmaya döndüren bir yetenek. Efektleri güzel, menüsü çalışıyor. Bu okumada görünen işe değil, **kenar durumlara** bakacağız: iki kez basılırsa, oyuncu çıkarsa, başka kipteyse.

## Sorular

1. Dosyanın başındaki açıklama "Sağ tık: ayar menüsünü aç" diyor. Kod gerçekte ne yapıyor?
2. `spec_timer_active` kaç yerde yazılıyor, kaç yerde okunuyor?
3. Script 20 saniyeyle başlasa, 5 saniye sonra komutla (`/mp script exec`) yeniden başlasa ne görürsün? `remaining` değişkeninden kaç tane var?
4. Yaratıcı kipteki bir yetkili yeteneği kullanırsa süre dolunca hangi kipte olur?
5. Oyuncu izleyici kipindeyken çıkarsa ne olur? `if (!pp) return;` bunu çözer mi?
6. `pp.sendStatusMessage(barText, true)` neden `try` içinde? Sayaç ekranda nasıl görünüyor?
7. İzleyici kipi duvarların içinden geçer. Süre bir dağın içindeyken dolarsa ne olur?
8. Kaydedilen süre 5'in altındaysa neden 20 dönüyor? Bu, 5'e yuvarlamaktan farklı mı?
