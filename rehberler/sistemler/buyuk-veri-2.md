# Rehber: Büyük veriyi saklama

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](buyuk-veri.md) · [sonraki](buyuk-veri-3.md)

```javascript
function yukle(st, k, varsayilan)
{
    try { var ham = getStr(st, k); return ham ? JSON.parse(ham) : varsayilan; }
    catch (e) { return varsayilan; }
}

function kaydet(st, k, nesne) { setStr(st, k, JSON.stringify(nesne)); }
```

Nerede saklanır: oyuncuya ait veri için doğal yer oyuncunun state'idir. `codemanbilgisayar.js` ve [`codemandeath.js`](../../root-scripts/codemandeath/index.md) bunun yerine sunucu state'ini kullanır ve anahtara oyuncunun adını ya da kimliğini (UUID) ekler. Notlarında neden olarak Mohist sunucuda boyut değişiminde ya da ölümde oyuncu state'inin kaybolabildiği yazıyor. Sunucu state'inin bir üstünlüğü daha var: oyuncu çevrimdışıyken de okunup yazılabilir (posta gönderme gibi).

[`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md) orta yolu seçer: veri oyuncunun state'inde durur, her değişiklikte sunucu state'ine kimlikle bir yedek yazılır ve oyuncunun state'i boş bulunursa yedekten geri yüklenir.

```javascript
function yedekYaz(c, p, v)
{
    c.getServer().getStates().setString("yedek_" + p.getUniqueId(), JSON.stringify(v));
}

function yedektenAl(c, p)
{
    var ss = c.getServer().getStates(), k = "yedek_" + p.getUniqueId();

    try { return ss.has(k) ? JSON.parse(String(ss.getString(k))) : null; } catch (e) { return null; }
}
```

```javascript
function anahtar(tur, p) { return "pc_" + tur + "_" + String(p.getName()).toLowerCase(); }

var kutu = yukle(c.getServer().getStates(), anahtar("mail", p), []);
```

Adı küçük harfe çevirmek, aynı oyuncunun adı farklı yazıldığında (komutla, elle) ayrı kayıt oluşmasını önler.

Sürüm geçişi: script güncellenip veri biçimi değişince eski kayıtlar bozulmamalı. İki yol birlikte kullanılır:
