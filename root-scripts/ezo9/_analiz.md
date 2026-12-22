# ezo9.js — analiz

[← ezo9.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef kilitlenir, kullanan önüne geçer, sağ elle iskelet çıkarılır ve sol elle hedef fırlatılır. Hedef oyuncuysa süre dolunca eski oyun moduna döner.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `CONFIG.enerjiSure` (`26`): 1. el havada enerji toplama (tick)
- `CONFIG.saplamaSure` (`9`): 2. elini gövdeye sokma (tick)
- `CONFIG.cikarmaSure` (`16`): 3. sağa çekip iskeleti çıkarma (tick)
- `CONFIG.solTutGoturSure` (`14`): 4a. hedefi sol ele alıp sola götürme (tick)
- `CONFIG.solFirlatSure` (`8`): 4b. hedefi sola fırlatma & gamemode 3 (tick)
- `CONFIG.iskeletFirlatSure` (`15`): 5. sağ elle iskeleti karşıya fırlatma (tick)
- `CONFIG.bayginSure` (`90`): 6. hedefin yerde baygın kalma süresi (tick)
- `CONFIG.solFirlatGucu` (`2.4`): hedefi sola fırlatma yatay gücü
- `CONFIG.solFirlatYuk` (`0.45`): sola fırlatmada hafif yukarı ivme
- `CONFIG.iskeletMesafe` (`7.5`): iskeletin karşıya fırlatılma mesafesi

## Dikkat
- Oyun modu değiştirdiği için hedef bu sırada sunucudan çıkarsa modunu denetleyin.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [Dondurma: konum ve bakış kilidi](../../rehberler/hareket/dondurma.md)
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
