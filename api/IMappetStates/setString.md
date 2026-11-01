# IMappetStates.setString

[← IMappetStates](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](setString-2.md)

setString(java.lang.String id, java.lang.String value)

void Set string value to existing state by ID.

Method Detail
add

double add(java.lang.String id,
 double value)

Add some value to existing state by ID.

 var states = c.getServer().getStates();

 states.add("total_spending", 20);
 c.send("Total spending is now " + states.getNumber("total_spending"));


Returns:
original value plus the provided value

setNumber

void setNumber(java.lang.String id,
 double value)

Set numeric value to existing state by ID.

 var states = c.getServer().getStates();

 states.setNumber("total_spending", 1000000001);
 c.send("Total spending is now " + states.getNumber("total_spending"));


setString

void setString(java.lang.String id,
 java.lang.String value)

Set string value to existing state by ID.

 var states = c.getSubject().getStates();

 states.setString("name", "Jeff");
 c.getSubject().send("Your name is " + states.getString("name"));


getNumber

double getNumber(java.lang.String id)

Get a numeric value of a state by given ID.

 var states = c.getServer().getStates();

 c.send("Total spending is " + states.getNumber("total_spending"));


Returns:
state value, or 0 if no state found

isNumber

boolean isNumber(java.lang.String id)

Check if a state instance of number.

 var states = c.getServer().getStates();

 c.send("State is number: " + states.isNumber("state_number"));


getString



java.lang.String getString(java.lang.String id)

Get a string value of a state by given ID.

 var states = c.getSubject().getStates();

 c.send("Your RPG class is: " + states.getString("class"));


Returns:
state value, or empty string if no state found

isString

