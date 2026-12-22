# teknolojiamasyali.js — hackStep() (satır 466)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hackStep.md)

```javascript
        // başkasının robotunu ele geçir
        for (var o in S) if (o !== owner) releaseRobotFrom(S[o], f.uid);

        e.executeCommand("tag @s add tech_hacked");

        st.robots.push({ e: e, uid: f.uid, name: f.name, mode: "follow", turbo: false, ai: e.isAIEnabled(), n: ++nid });
        st.note = "ERİŞİM SAĞLANDI: " + f.name + " robot ağına katıldı.";
    }

    burst(me, target.x, target.y, target.z, 1.0, 18);
    ps(me, "block.note.chime", target.x, target.y, target.z, 0.8, 1.9);
    title(me, "ERİŞİM SAĞLANDI", f.kind === "device" ? "Sistem kontrolün altında." : "Robot kontrolün altında.", "aqua");

    // listeleri yenile
    if (st.uiOpen && (st.page === "sistem" || st.page === "robot" || st.page === "tara")) openPage(c, me, st);
}
```
