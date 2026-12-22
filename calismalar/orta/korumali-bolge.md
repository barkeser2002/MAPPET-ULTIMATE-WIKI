# Çalışma O10: Korumalı bölge

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](korumali-bolge-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önce oku:** [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md), [yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md) · **Önceki:** [B8](../baslangic/yakindakileri-say.md)

## Görev

Haritanın belirli yerlerinde blok kırmayı ve koymayı yasakla:

- Bölgeler bir tabloda dursun: ad, iki köşe, izinli oyuncular.
- Köşeler hangi sırayla yazılırsa yazılsın çalışsın.
- Yasak bir blokta işlem iptal edilsin ve oyuncuya bölgenin adı söylensin. Uyarı en çok 2 saniyede bir çıksın.

## İpuçları

- Hem `block_break` hem `block_place` olayında konum `c.getValue("x")`, `"y"`, `"z"` ile gelir; aynı fonksiyonu ikisine de bağlayabilirsin.
- `c.cancel()` olayı iptal eder: blok kırılmaz ya da konmaz.
- "Arasında mı" sorusu için önce küçük ve büyük köşeyi bul: `Math.min(a, b)`, `Math.max(a, b)`.
