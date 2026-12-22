# zumrutpazariv2amasyali.js — payout() (satır 262)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Satici cevrimiciyse zumrut aninda gider, degilse bekleyen kazanca yazilir.
function payout(c, sellerId, sellerName, amount)
{
    var seller = onlinePlayer(c, sellerId, sellerName);

    if (seller)
    {
        giveCurrency(seller, amount);

        return seller;
    }

    var st = c.getServer().getStates();

    st.setNumber("market.e." + sellerId, st.getNumber("market.e." + sellerId) + amount);
    st.setNumber("market.pc." + sellerId, st.getNumber("market.pc." + sellerId) + 1);

    return null;
}
```
