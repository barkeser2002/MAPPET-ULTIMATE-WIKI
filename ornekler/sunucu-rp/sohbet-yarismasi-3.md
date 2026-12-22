# Örnek: Sohbet yarışması

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sohbet-yarismasi-2.md) · [sonraki](sohbet-yarismasi-4.md)

## Kod (devam)

```javascript
function cevap(c)
{
    var p = c.getSubject(), soru = acikSoru();

    if (!p || !p.isPlayer() || !soru || Date.now() > soru.bitis) return;

    var m = sade(c.getValue("message") || "");

    // Yanlış cevap normal sohbette kalır
    if (!soru.cevap.some(function (s) { return sade(s) === m; })) return;

    mappet.set("yarisma.soru", null);                       // önce kapat: ikinci doğru ödül almasın
    c.cancel();

    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + ODUL);
    duyur(c, "§6[Yarışma] §a" + p.getName() + " §f" + ((Date.now() - soru.bas) / 1000).toFixed(1) + " saniyede bildi: §e" + soru.cevap[0]);
}
```

## Ayarlar

- `ARA_DK`, `SURE_SN`: iki soru arasındaki dakika ve cevap süresi.
- `EN_AZ_OYUNCU`: bundan az oyuncu varken soru sorulmaz.
- `ODUL`: kazanana verilen para.
- `SORULAR`: `cevap` listesine kabul edilen bütün yazımları koy. Süre dolunca ilk sıradaki gösterilir.

## Nasıl çalışır

- `sade` hem oyuncunun yazısını hem listedeki cevabı küçük harfe çevirir ve ı ile i farkını kaldırır. Bu olmadan "OBSİDYEN" doğru sayılmazdı.
- Soru önce kapatılır, para sonra verilir; ikinci doğru cevap ödül almaz.
- Yanlış cevap normal sohbet mesajı olarak görünür.

## Geliştirme fikirleri

- Harfleri karışık verilen kelimeyi buldurma türü ekle.
- Kazanma sayısını state'te tut, haftanın birincisini duyur.

## İlgili sayfalar

- [Geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [Otomatik duyuru](otomatik-duyuru.md)
