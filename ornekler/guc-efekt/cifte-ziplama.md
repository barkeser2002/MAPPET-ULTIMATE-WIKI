# Örnek: Çifte zıplama

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cifte-ziplama-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [cifte-ziplama.js](../../raw/ornekler/guc-efekt/cifte-ziplama.js) (143 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Eşya elindeyken sağ tıklayınca güç açılır, ikinci tıklamada kapanır. Açıkken zıpla, havadayken eğilme tuşuna bas: baktığın yöne doğru ikinci kez zıplarsın. Yere değince hak yenilenir.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `cifte-ziplama.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `hak` | Yere inmeden kaç ek zıplama yapılabilir |
| `yukari` | Ek zıplamanın dikey hızı (normal zıplama yaklaşık 0.42) |
| `ileri` | Bakış yönüne verilen yatay hız |

## Kod

```javascript
var AYAR = { hak: 1, yukari: 0.7, ileri: 0.45 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Çifte zıplama");

    if (no) dongu(c, String(p.getName()), no, { hak: AYAR.hak, egik: false });
}

function dongu(c, ad, no, d)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var egik = p.isSneaking();

    if (p.isOnGround()) d.hak = AYAR.hak;
    else if (egik && !d.egik && d.hak > 0 && !p.isFlying() && !p.isInWater())     // tuşa yeni basıldı
    {
        d.hak--;
        zipla(p.getWorld(), p);
    }

    d.egik = egik;

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, d); });
}
```
