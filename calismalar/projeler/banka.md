# Proje P7: Banka ve havale

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](banka-2.md)

**Düzey:** proje · **Süre:** 2,5 saat · **Önce oku:** [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md), [eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md) · **Önceki:** [O5](../orta/ayar-paneli.md), [K3](../kod-okuma/market-satin-alma.md)

## Ne yapacağız

Oyuncuların altın külçe yatırıp çektiği, birbirine para yolladığı ve son işlemlerini gördüğü bir banka. Para kaybolmayacak ve çoğalmayacak; projenin asıl konusu budur.

## Tasarım

- Hesaplar sunucu state'inde: `banka_<uuid>` anahtarında `{ para, gecmis }`. Oyuncunun state'inde dursaydı çevrimdışı oyuncuya havale yapılamazdı.
- Ad yerine kimlik (uuid) kullanılır, çünkü oyuncular ad değiştirir. Addan kimliğe giden küçük bir rehber tablosu gerekir.
- Para yalnızca `isle` fonksiyonunda değişir. Eksiye düşürecek işlemi reddeder ve geçmişe yazar.
- Sayı kutusundan gelen her değer sunucuda yeniden denetlenir: tam sayı mı, sıfırdan büyük mü.

## Adım 1: hesap ve para kapısı

```javascript
var ESYA = "minecraft:gold_ingot", GECMIS = 6;

function depo(c) { return c.getServer().getStates(); }

function hesapOku(c, uuid)
{
    var h = null;

    try { h = JSON.parse(String(depo(c).getString("banka_" + uuid)) || "null"); } catch (e) {}

    if (!h || typeof h.para !== "number") h = { para: 0, gecmis: [] };

    return h;
}

function isle(c, uuid, miktar, not)
{
    var h = hesapOku(c, uuid);

    if (h.para + miktar < 0) return false;

    h.para += miktar;
    h.gecmis.unshift({ m: miktar, n: not, an: Date.now() });
    h.gecmis = h.gecmis.slice(0, GECMIS);
    depo(c).setString("banka_" + uuid, JSON.stringify(h));

    return true;
}

function tamSayi(n) { n = Math.floor(Number(n)); return n > 0 && n <= 100000 ? n : 0; }
```
