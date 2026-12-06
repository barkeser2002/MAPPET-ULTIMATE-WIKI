# Rehber: Mappet olayı ve durum komutları

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](olay-tetikleme-2.md)

Mappet panosunda kurulan olaylar (düğüm grafikleri) scriptten komutla başlatılır:

```
/mp event trigger <hedef> <olay> [veri]
```

`PolatKol.js` her çalıştırıldığında sırayla iki olaydan birini tetikler; hangisinde kaldığını oyuncunun state'inde sayar:

```javascript
var OLAYLAR = ["KolAc", "KolKapat"];

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var sayi = st.getNumber("kol_sayac");
    var olay = OLAYLAR[sayi % OLAYLAR.length];

    if (c.executeCommand("/mp event trigger " + p.getName() + " " + olay) === 0)
    {
        p.send("§c[HATA] Olay çalışmadı: " + olay);
        return;                          // sayaç ilerlemesin, aynı olay yeniden denensin
    }

    st.setNumber("kol_sayac", sayi + 1);
}
```

Sayaç yalnızca komut başarılıysa artar. Bu sıra önemli: önce artırıp sonra çalıştırırsan başarısız bir denemede sıra kayar ve kol açılmadan "kapat" olayına geçilir.

Seçici yerine oyuncunun adını yazmak (`p.getName()`) olayın tam olarak scripti çalıştıran kişide başlamasını sağlar; `@p` en yakın oyuncuyu seçer ve kalabalıkta başkasına denk gelebilir.

Menüden olay tetikleme (`codemanemote.js`): emote listesi bir tabloda durur, her satır bir düğme olur, düğmeye basılınca o satırın olayı tetiklenir ve menü kapanır.

```javascript
var EMOTELAR = [{ ad: "Selam", olay: "emote_selam" }, { ad: "Otur", olay: "emote_otur" }];

function handler(c)
{
    var p = c.getSubject();
    var son = String(p.getUIContext().getLast() || "");

    if (son.indexOf("em_") !== 0) return;

    var e = EMOTELAR[Number(son.substring(3))];

    if (!e || !e.olay) return;

    c.executeCommand("mp event trigger " + p.getName() + " " + e.olay);
    p.closeUI();
}
```
