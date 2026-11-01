# IMappetStates.setString

[← IMappetStates](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](setString.md)

boolean isString(java.lang.String id)

Check if a state instance of string.

 var states = c.getServer().getStates();

 c.send("State is string: " + states.isString("state_string"));


reset

void reset(java.lang.String id)

Removes a state by given ID.

 var states = c.getServer().getStates();

 // The city has been defaulted
 states.reset("total_spendings");


resetMasked

void resetMasked(java.lang.String id)

Removes multiple states by using mask.

 var states = c.getServer().getStates();

 // Remove all states that start with "regions."
 states.resetMasked("regions.*");


clear

void clear()

Remove all states.

 var states = c.getServer().getStates();

 // Game over
 states.clear();


has

boolean has(java.lang.String id)

Check whether state by given ID exists.

 var states = c.getSubject().getStates();
 var name = states.has("name") ? states.getString("name") : "Jeff";

 c.getSubject().send("Your name is " + name);


keys

java.util.Set<java.lang.String> keys()



Get IDs of all states.

 var states = c.getSubject().getStates().keys();

 for each (var key in states)
 {
 c.send("Server has state: " + key);
 }
