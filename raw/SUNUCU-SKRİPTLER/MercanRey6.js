var RANGE = 44;
var KNOWLEDGE_KEY = "rey_knowledge_v2";
var OLD_KNOWLEDGE_KEY = "rey_knowledge_v1";
var LAST_KEY_PREFIX = "rey_juez_fuera_trono_last_";

function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function getKnowledgeDb()
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        db = mappet.get(OLD_KNOWLEDGE_KEY);
    }

    if (db == null || db.people == null)
    {
        return {
            people: {}
        };
    }

    return db;
}

function getTarget(c, player)
{
    var object = c.getObject();

    if (object != null && object.isLivingBase() && !object.isSame(player))
    {
        return object;
    }

    var result = player.rayTrace(RANGE);

    if (result != null && result.isEntity())
    {
        var entity = result.getEntity();

        if (entity != null && entity.isLivingBase() && !entity.isSame(player))
        {
            return entity;
        }
    }

    return null;
}

function listSize(list)
{
    if (list == null) return 0;
    if (typeof list.length === "number") return list.length;

    try { return list.size(); } catch (e) {}

    return 0;
}

function listGet(list, index)
{
    if (typeof list.length === "number") return list[index];

    return list.get(index);
}

function hasTag(profile, tag)
{
    if (profile == null || profile.tags == null)
    {
        return false;
    }

    var size = listSize(profile.tags);

    for (var i = 0; i < size; i++)
    {
        if (String(listGet(profile.tags, i)) === tag)
        {
            return true;
        }
    }

    return false;
}

function listToText(list, fallback)
{
    var size = listSize(list);

    if (size === 0)
    {
        return fallback;
    }

    var out = [];

    for (var i = 0; i < size; i++)
    {
        out.push(String(listGet(list, i)));
    }

    return out.join(", ");
}

function splitContact(entry)
{
    var text = String(entry == null ? "" : entry);
    var index = text.lastIndexOf("#");

    if (index < 0)
    {
        return {
            name: text,
            uuid: ""
        };
    }

    return {
        name: text.substring(0, index),
        uuid: text.substring(index + 1)
    };
}

function findKnownConnections(profile, db, server)
{
    var result = [];
    var contacts = profile.contacts || [];
    var length = listSize(contacts);

    for (var i = 0; i < length; i++)
    {
        var contact = splitContact(listGet(contacts, i));

        if (contact.uuid !== "" && db.people[contact.uuid] != null)
        {
            var online = server.getEntity(contact.uuid) != null;

            result.push({
                name: contact.name,
                uuid: contact.uuid,
                online: online,
                className: String(db.people[contact.uuid].className || "bilinmeyen")
            });
        }
    }

    return result;
}

function getGameMode(entity)
{
    if (entity == null || !entity.isPlayer())
    {
        return -1;
    }

    try { return Number(entity.getGameMode()); } catch (e) {}

    return -1;
}

function isFlying(entity)
{
    if (entity == null || !entity.isPlayer())
    {
        return false;
    }

    try { return entity.isFlying(); } catch (e) {}

    return false;
}

function classifyCurrentAction(entity, profile)
{
    if (entity == null)
    {
        return "son bilinen karar: " + String(profile.decision || "belirsiz");
    }

    var hpRatio = entity.getMaxHp() <= 0 ? 1 : entity.getHp() / entity.getMaxHp();
    var motion = entity.getMotion();
    var speed = Math.sqrt(motion.x * motion.x + motion.z * motion.z);

    if (getGameMode(entity) === 3 || hasTag(profile, "gm3"))
    {
        return "gm3/yok olma penceresi acik veya acilmaya hazir";
    }

    if (hasTag(profile, "spine"))
    {
        return "spine/baglama acisi ariyor";
    }

    if (hasTag(profile, "dimension"))
    {
        return "boyut/evren kapisi ihtimali yuksek";
    }

    if (hasTag(profile, "digital"))
    {
        return "data/glitch temelli hamle hazirliyor";
    }

    if (hasTag(profile, "mind"))
    {
        return "zihin/irade baskisi kurmaya yakin";
    }

    if (hpRatio < 0.35)
    {
        return "su an kacis/korunma ihtimali yuksek";
    }

    if (entity.isSprinting() || speed > 0.18)
    {
        return "su an agresif yer degistirme yapiyor";
    }

    if (isFlying(entity))
    {
        return "dikey aci ve ucusla pozisyon aliyor";
    }

    if (entity.isSneaking())
    {
        return "su an gizlenme veya pusu ritmine girdi";
    }

    return "su an tepki okuyup karar bekliyor";
}

function confidenceFor(profile, connections, online)
{
    var base = Math.min(90, 30 + Number(profile.knowledge || 0) * 0.55);

    if (online) base += 7;
    if (connections.length > 0) base += Math.min(18, connections.length * 9);
    if (listSize(profile.tags) >= 4) base += 4;
    if (listSize(profile.itemWarnings) > 0) base += 3;

    return Math.max(0, Math.min(99, Math.round(base)));
}

function possibleMoves(profile)
{
    var moves = [];

    if (hasTag(profile, "gm3")) moves.push("gm3/yok olma spam");
    if (hasTag(profile, "spine")) moves.push("spine baglama");
    if (hasTag(profile, "circle") || hasTag(profile, "red_circle")) moves.push("daire kilidi");
    if (hasTag(profile, "dimension")) moves.push("boyut/evren cekisi");
    if (hasTag(profile, "digital")) moves.push("data/glitch bozma");
    if (hasTag(profile, "mind")) moves.push("zihin/irade baskisi");
    if (hasTag(profile, "inventory_access")) moves.push("envanter/item erisimi");
    if (hasTag(profile, "telekinesis")) moves.push("telekinezi");
    if (hasTag(profile, "dismember")) moves.push("parcalama");
    if (hasTag(profile, "knockout")) moves.push("bayiltma");

    if (moves.length === 0)
    {
        moves.push(String(profile.decision || "bilgi az, tepki okuma"));
    }

    return moves.join(", ");
}

function estimateProfile(c, profile, db)
{
    var entity = c.getServer().getEntity(String(profile.uuid));
    var online = entity != null;
    var connections = findKnownConnections(profile, db, c.getServer());
    var confidence = confidenceFor(profile, connections, online);
    var action = classifyCurrentAction(entity, profile);
    var place = "son konum " + profile.lastX + ", " + profile.lastY + ", " + profile.lastZ + " / dim " + profile.lastDimension;

    if (online)
    {
        var pos = entity.getPosition();

        place = "canli konum " + Math.round(pos.x) + ", " + Math.round(pos.y) + ", " + Math.round(pos.z) + " / dim " + entity.getDimension();
    }

    return {
        name: String(profile.name),
        uuid: String(profile.uuid),
        className: String(profile.className || "bilinmeyen"),
        group: String(profile.group || "bilinmeyen"),
        online: online,
        action: action,
        place: place,
        confidence: confidence,
        connections: connections,
        possible: possibleMoves(profile),
        enemies: listToText(profile.enemies, "belirsiz"),
        access: listToText(profile.access, "belirsiz"),
        itemWarnings: listToText(profile.itemWarnings, "yok")
    };
}

function connectionText(connections)
{
    if (connections.length === 0)
    {
        return "bag yok";
    }

    var names = [];

    for (var i = 0; i < connections.length; i++)
    {
        names.push(connections[i].name + "/" + connections[i].className + (connections[i].online ? "(online)" : "(son bilgi)"));
    }

    return names.join(", ");
}

function sendEstimate(player, estimate)
{
    player.send(estimate.name + " [" + estimate.className + "] -> " + estimate.action + " | " + estimate.confidence + "% | " + estimate.place);
    player.send("Yapabilecegi hamleler: " + estimate.possible);
    player.send("Bagli olasiliklar: " + connectionText(estimate.connections));
    player.send("Dusman/gerilim: " + estimate.enemies + " | Erisim: " + estimate.access);

    if (estimate.itemWarnings !== "yok")
    {
        player.send("Item kural penceresi: " + estimate.itemWarnings);
    }
}

function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var db = getKnowledgeDb();
    var target = getTarget(c, player);
    var estimates = [];

    if (target != null && db.people[String(target.getUniqueId())] != null)
    {
        estimates.push(estimateProfile(c, db.people[String(target.getUniqueId())], db));
    }
    else
    {
        for (var uuid in db.people)
        {
            if (Object.prototype.hasOwnProperty.call(db.people, uuid))
            {
                estimates.push(estimateProfile(c, db.people[uuid], db));
            }
        }

        estimates.sort(function (a, b)
        {
            return b.confidence - a.confidence;
        });
    }

    if (estimates.length === 0)
    {
        player.send("El sigue siendo el Juez: hesaplayacak bilgi yok. Once Ladron de Informacion ile profil topla.");
        return;
    }

    mappet.set(LAST_KEY_PREFIX + player.getUniqueId(), estimates);
    player.send("El sigue siendo el Juez incluso fuera del trono:");

    var limit = Math.min(5, estimates.length);

    for (var i = 0; i < limit; i++)
    {
        sendEstimate(player, estimates[i]);
    }
}