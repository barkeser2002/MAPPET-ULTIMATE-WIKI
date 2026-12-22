# Çalışma O14: Işınlanma isteği (tpa)

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](isinlanma-istegi-2.md)

**Düzey:** orta · **Süre:** 40 dk · **Önce oku:** [sohbet komutu](../../rehberler/sohbet-ve-komut/sohbet-komutu.md), [ışınlanma](../../rehberler/hareket/isinlanma.md) · **Önceki:** [O4](ev-komutu.md)

## Görev

Sohbetten çalışan üç komut yaz:

- `!git <ad>`: o oyuncuya yanına gelme isteği yollar.
- `!kabul`: gelen isteği kabul eder; isteyen 3 saniye sonra ışınlanır. Bu sürede yerinden kıpırdarsa iptal olur.
- `!ret`: isteği siler. İstek 30 saniye sonra kendiliğinden geçersiz olur.

## İpuçları

- İstek **alıcının** state'inde dursun: "kim istedi, ne zaman". Kabul eden kişi kendi kaydına bakar.
- Süre dolumu için zamanlayıcı gerekmez; kabul anında kaydın yaşına bak.
- Kabulden ışınlanmaya kadar üç saniye geçer. O arada iki oyuncudan biri çıkmış olabilir.
