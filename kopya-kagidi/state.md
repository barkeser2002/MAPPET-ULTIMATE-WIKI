# Kopya kâğıdı: State

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](state-2.md)

State, Mappet'in kalıcı anahtar ve değer deposudur ([IMappetStates](../api/IMappetStates/index.md)). Anlatımı: [state temelleri](../rehberler/veri-saklama/state-temelleri.md).

## Kimin state'i

| Nereden alınır | Kime ait | Ne zaman silinir |
| --- | --- | --- |
| `p.getStates()` | O oyuncuya | Silinene kadar kalır; oyuncu çıkıp girse de durur |
| `c.getServer().getStates()` | Bütün sunucuya | Silinene kadar kalır |
| `npc.getStates()` | O NPC'ye | NPC yok olunca |

## Çağrılar

| Çağrı | Davranış |
| --- | --- |
| `st.setNumber("ad", 5)` | Sayı yazar. |
| `st.getNumber("ad")` | Sayıyı okur. Anahtar yoksa ya da değer dizgiyse 0 verir. |
| `st.add("ad", 1)` | Üstüne ekler, yeni değeri döndürür. Anahtar yoksa 0'dan başlar. |
| `st.setString("ad", "metin")` | Dizgi yazar. |
| `st.getString("ad")` | Dizgiyi okur. Anahtar yoksa ya da değer sayıysa boş dizgi verir. |
| `st.has("ad")` | Anahtar var mı. "Hiç yazılmadı" ile "0 yazıldı" ayrımı için. |
| `st.isNumber("ad")`, `st.isString("ad")` | Değerin türü. |
| `st.reset("ad")` | Anahtarı siler. |
| `st.resetMasked("ornek_*")` | Kalıba uyan bütün anahtarları siler. |
| `st.keys()` | Bütün anahtarlar (Java `Set`). |
| `st.clear()` | Hepsini siler. Başka scriptlerin kayıtları da gider; kullanma. |

## Bilinmesi gerekenler

- Sayılar ondalıklıdır: `add` ve `getNumber` 3 yerine 3.0 verir. Göstermeden önce `Math.floor(...)` kullan.
- Boolean yoktur. Bayrak 0 ve 1 yazılır: `st.getNumber("ucus_acik") === 1`.
- Anahtarı script adıyla önekle (`market_bakiye`); `can`, `seviye` gibi adlar başka scriptle çakışır.
- Nesne ve dizi JSON dizgisi olarak saklanır:
