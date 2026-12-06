# Çalışma O7: Şarjlı hasar kalkanı

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](hasar-kalkani-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önce oku:** [hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md), [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md) · **Önceki:** [B3](../baslangic/ac-kapa-bayragi.md)

## Görev

Üç vuruşu emen bir kalkan yaz. İki giriş noktası olacak:

- `ac`: eşyadan çağrılır; kalkanı 3 şarjla ve 20 saniyelik süreyle kurar.
- `main`: `entity_damaged` tetikleyicisine bağlanır; kalkanı olan oyuncuya gelen vuruşu iptal eder ve bir şarj düşer.

Kurallar: kalkan yalnızca bir canlının verdiği hasarı emer (düşme, ateş, boğulma geçer); süre dolduysa ya da şarj bittiyse hiçbir şey yapmaz.

## İpuçları

- Bu tetikleyici sunucudaki her canlının her hasarında çalışır. İlgisiz durumları ilk üç satırda ele.
- Saldıran `c.getValue("attacker")` ile gelir; çevre hasarında `null` olur.
- Süreyi zamanlayıcıyla bitirme. Bitiş anını yaz, her vuruşta "geçti mi" diye bak.
