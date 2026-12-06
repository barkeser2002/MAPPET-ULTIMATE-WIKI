# yedekenvanterwhitegoku.js — transferBag() (satır 216)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](transferBag.md)

```javascript
        bag.root.setCompound("PlayerPersisted", persisted);
    } catch (error) {
        inv.setStack(invIndex, old);
        if (bag.present) bag.root.setCompound("PlayerPersisted", bag.persisted);
        else bag.root.remove("PlayerPersisted");
        throw error;
    }

    return moved + " adet " + (intoBag ? "çantaya koyuldu." : "envantere alındı.");
}
```
