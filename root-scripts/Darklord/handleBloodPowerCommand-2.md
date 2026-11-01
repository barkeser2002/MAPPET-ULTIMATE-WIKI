# Darklord.js — handleBloodPowerCommand() (satır 797)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handleBloodPowerCommand.md)

```javascript
        placeBloodMark(c, p);
        return true;
    }

    if (key === "kan_iz" || key === "kaniz" || key === "iz")
    {
        traceBloodMark(c, p);
        return true;
    }

    if (key === "muhur_gecis" || key === "muhurgecis" || key === "kan_cikis" || key === "kancikis" || key === "cikis")
    {
        emergeFromBloodMark(c, p);
        return true;
    }

    if (key === "kara_kan" || key === "karakan" || key === "kaplama" || key === "zirh")
    {
        toggleBloodArmor(c, p);
        return true;
    }

    if (key === "alan")
    {
        openDomain(c, p);
        return true;
    }

    if (key === "alan_kapan" || key === "alankapan")
    {
        closeDomain(c, p);
        return true;
    }

    if (key === "alan_ekle" || key === "alanekle")
    {
        updateDomainParticipant(c, p, msg, true);
        return true;
    }

    if (key === "alan_cikar" || key === "alancikar")
    {
        updateDomainParticipant(c, p, msg, false);
        return true;
    }

    return true;
}
```
