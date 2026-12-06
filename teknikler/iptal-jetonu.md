# State ile kilit ve jetonla iptal

[← Teknikler](index.md) · [← Master](../wiki.md)

Uzun süren bir sahneyi dışarıdan durdurabilmek ve aynı oyuncuya ikinci kez başlatılmasını engellemek için.

## Nasıl
- Başlarken rastgele bir jeton üret ve ilgili her oyuncunun state'ine yaz: kilit 1, jeton sayı.
- Döngü her tick oyuncuların state'indeki jetonu kendi jetonuyla karşılaştırır; farklıysa toparlayıp çıkar.
- İptal fonksiyonu yalnızca state'teki jetonu sıfırlar; döngüye doğrudan erişmesi gerekmez.
- Başlatma, kilit 1 ise reddeder.

```javascript
var tok = Math.floor(Math.random() * 900000) + 100000;
st.setNumber("dv_aktif", 1); st.setNumber("dv_tok", tok);
// döngüde
if (Number(pl.getStates().getNumber("dv_tok")) !== S.tok) { bitir(ctx, S); return; }
// iptal(c)
p.getStates().setNumber("dv_tok", 0); p.getStates().setNumber("dv_aktif", 0);
```

## Dikkat
- Toparlama fonksiyonu kilidi her çıkış yolunda 0'a çekmeli; yoksa oyuncu kilitli kalır.
- Aynı oyuncuya yeni bir sahne yeni jeton yazarsa eski döngü bunu iptal sanar ve toparlarken yeni sahnenin kilidini ve iksirlerini de siler. Eski döngü sürerken yeniden başlatmayı engelle ya da toparlamadan önce jetonun hâlâ kendine ait olduğunu denetle.

Örnek: dovus.js [dovusBaslat()](../root-scripts/dovus/dovusBaslat.md), [iptal()](../root-scripts/dovus/iptal.md), [main()](../root-scripts/dovus/main.md). API: [`IMappetStates.setNumber`](../api/IMappetStates/setNumber.md), [`IMappetStates.getNumber`](../api/IMappetStates/getNumber.md).
