# Rehber: State temelleri

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](state-temelleri-2.md)

State, Mappet'in kalıcı anahtar-değer deposudur. Üç sahibi olabilir:

```javascript
var oyuncuSt = p.getStates();              // o oyuncuya özel, oyuncuyla birlikte kaydedilir
var sunucuSt = c.getServer().getStates();  // herkes için ortak
var npcSt = npc.getStates();               // o NPC'ye özel
```

Değer ya sayıdır ya dizgi:

```javascript
st.setNumber("sayac", 5);
st.setString("hedef", "Steve");

var n = st.getNumber("sayac");     // kayıt yoksa 0
var s = st.getString("hedef");     // kayıt yoksa boş

st.add("sayac", 1);                // artır, yeni değeri döndürür
st.has("sayac");                   // var mı
st.reset("sayac");                 // sil
st.resetMasked("glitch_*");        // önekle toplu sil
st.clear();                        // hepsini sil
st.keys();                         // bütün anahtarlar
```

Kullanım kalıpları:

- Sayaç: `PolatKol.js` scriptin kaçıncı kez çalıştığını sayar ve sırayla iki farklı olay tetikler (`sayi % 2`).
- Aç/kapa bayrağı: `st.getNumber("guc_acik") === 1`, bkz. [aç/kapa döngüsü](../zamanlama/ac-kapa.md).
- İki adımlı işlem: `sentry_madde.js` ilk tıklamada bloğun kimliğini ve metasını yazar, ikincide okuyup yere koyar.
- NPC ömrü: `lokiiluzyontick.js` NPC'nin tick scriptinde `s.add("t", 1)` ile sayar, 200 olunca NPC'yi siler.

Dikkat edilecekler:

- Boolean türü yok. Bayraklar 0 ve 1 olarak saklanır.
- `getNumber` ondalık döndürür. Dizi indeksi ya da slot numarası olarak kullanmadan önce `Math.floor` uygula.
- `getString` Java String döndürür; karşılaştırmadan önce `String(...)` ile çevir.
- Anahtarları script adıyla önekle (`envcal_hedef`, `dodge_acik`). Bütün scriptler aynı depoyu paylaşır; `acik` gibi genel bir ad başka scriptle çakışır.
