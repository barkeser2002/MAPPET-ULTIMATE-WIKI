# Örnek: Anahtarlı kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](anahtarli-kapi-2.md)

Oyuncu bir kapıya bakıp `!kilitle` yazar ve bir anahtar alır. Kapı artık yalnız o anahtar elde tutulurken açılır. Kapının sahibi `!anahtar` ile 50 TL'ye kopya bastırır, `!kilitac` ile kilidi kaldırır. Kapak ve çit kapısı da kilitlenebilir.

## Kurulum

1. [Cüzdan](cuzdan.md) kurulu olsun, kopya ücreti `rp_para` state'inden kesilir.
2. `anahtarli-kapi` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `block_interact` tetikleyicisine script bloğu ekle: script `anahtarli-kapi`, fonksiyon `main`.
4. `block_break` tetikleyicisine aynı scripti `kirma` fonksiyonuyla ekle. [Bölge koruma](bolge-koruma.md) ya da [arsa satışı](arsa-satisi.md) kullanıyorsan onlar üstte dursun.
5. `player_chat` tetikleyicisine aynı scripti `komut` fonksiyonuyla ekle.

Denemek için ahşap bir kapıya bakıp `!kilitle` yaz. Eline başka eşya alıp kapıya tıkla, sonra anahtarla tıkla.

## Kod

İndir: [anahtarli-kapi.js](../../raw/ornekler/sunucu-rp/anahtarli-kapi.js)

```javascript
// anahtarli-kapi.js: kapıyı kilitleme, anahtar basma ve kopyalama
// Tetikleyiciler: block_interact -> main, block_break -> kirma, player_chat -> komut
// Komutlar: !kilitle (kapıya bakarken), !anahtar (kopya, ücretli), !kilitac

var KAYIT = "rp_kilitler", PARA = "rp_para";
var KOPYA_UCRETI = 50;
var KAPI = /_door$|trapdoor$|fence_gate$/;

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}
```
