# Çalışma B9: İlk giriş: karşılama ve hediye

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ilk-giris-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md), [eşya oluşturma](../../rehberler/envanter/esya-olusturma.md)

## Görev

Oyuncu sunucuya girince çalışan bir script yaz:

- İlk kez giren oyuncuyu bütün sunucuya duyursun: "Sunucumuzun 57. oyuncusu".
- İlk girişte bir kerelik hediye versin: adı ve açıklaması olan bir ekmek yığını.
- Daha önce girmiş oyuncuyu yalnızca kendisine görünen kısa bir mesajla karşılasın ve kaçıncı girişi olduğunu söylesin.

## İpuçları

- "İlk kez mi" sorusunun cevabı `st.has("anahtar")` ile alınır.
- Kaçıncı oyuncu olduğu herkesi ilgilendirir; o sayı sunucunun state'inde durur.
- Eşyanın adı `setDisplayName`, açıklama satırı `addLore` ile yazılır.

## Çözüm

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var ilk = !st.has("giris_sayi");
    var kez = Math.floor(st.add("giris_sayi", 1));

    if (!ilk)
    {
        p.send("§7Tekrar hoş geldin §f" + p.getName() + "§7. Bu " + kez + ". girişin.");
        return;
    }

    var sira = Math.floor(c.getServer().getStates().add("giris_oyuncu", 1));

    c.send("§6" + p.getName() + " §eilk kez aramızda! Sunucumuzun §6" + sira + ". §eoyuncusu.");
    hediyeVer(p);
}

function hediyeVer(p)
{
    var ekmek = mappet.createItem("minecraft:bread", 16);

    ekmek.setDisplayName("§6Yolluk");
    ekmek.addLore("§7Sunucudan ilk gün hediyesi");

    p.giveItem(ekmek);
    p.sendTitle("§6Hoş geldin!");
}
```
