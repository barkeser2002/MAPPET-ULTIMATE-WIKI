# Proje P5: Sohbette bilgi yarışması

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](bilgi-yarismasi-2.md)

**Düzey:** proje · **Süre:** 1,5 saat · **Önce oku:** [sohbeti değiştirme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md) · **Önceki:** [B12](../baslangic/sohbete-cevap.md), [H5](../hata-avi/cift-dongu.md)

## Ne yapacağız

Yetkili bir oyuncu yarışmayı başlatır. Sunucuya sırayla beş soru sorulur, her soru için 20 saniye vardır. Sohbete doğru cevabı ilk yazan puanı alır. Sonunda ilk üç duyurulur ve birinciye ödül verilir.

## Tasarım

- Durum tek nesne: `{ no, sorular, puan, jeton, acik }`. Yarışma sunucu kapanınca bitsin; bu yüzden `mappet.set` ile bellekte.
- İki giriş var: `main` (başlatma) ve `sohbet` (`player_chat` tetikleyicisi).
- Soru iki yoldan kapanır: biri bilir ya da süre dolar. İkisi de aynı `kapat` fonksiyonuna gider.
- Süre dolumu zamanlanmış çağrıdır ve iptal edilemez. Bilinen sorunun süresi sonradan dolunca bir şey yapmamalı: jeton.
