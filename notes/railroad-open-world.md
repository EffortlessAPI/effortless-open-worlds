# The Railroad Open World (a film, and what the platform needs for it)

Designed 2026-12-31, and being built since 2027-01-01. The film's question is where decisions go in an open world.

## What is built, and what is open (2027-01-01)

Built here:

- **The world**, `worlds/railroad-open-world.world.json`, of a type of its own (`Railways`, namespace `ns/railways`). The whole morning of the script is made on
  it, change by change, on the three engines: `testing/app/railroad-open-world.test.mjs`.
- **The Railway** draws engines front and back in their own paint and size, the two bridges, the crack, the sign of what a bridge takes, and a signal beside each
  train. A press on a signal holds a train, and an engine dropped on another train swaps the two: `railway-engines-and-bridges.test.mjs`. The signal's arm is up
  while nobody holds the train and level once somebody does; its lamps say whether the train may go. (A barred train was red before anybody held it, so Hold showed nothing.)
- **The Control room** (`app/public/control-room/`), Imogen's list: a split-flap board with the next train out at the top, the reason a train must not go under its name, a lever
  that holds it, and its bridge to press: `control-room.test.mjs`. It reads through the Railway's `plan.js` and the Manager's `kitchen/desk.js`.
- **The Handbook** (`app/public/handbook/`), Nell's page and a view of any world: each class the world works out as a sentence, what its words turn on (the limit, the pushing,
  the bridge built the same way), and whom it holds of now. It is read from the definitions, axioms and formulas as they stand, and changes nothing: `handbook.test.mjs`. It stands
  where Docs did in this world, because Docs shows the documentation the build wrote, which is of the platform's own world and not of the one that is open.

Built in the videos repository (Effortless Ontologies, series 31, number 12: it is not a small world):

- **The script**, settled, is the `Script` of each scene of the film's rulebook. Draft 4 below is where it came from; people now say their own lines.
- **The voices** are macOS voices for now (owner: "use the robotic voices for right now ... I want to change the voice later, not the script"). A tag in the script
  names the character and a setting of the film names the voice, so a voice is changed without touching a line.
- **The drawn people and places**, `server/railroad/` there: a scene is a function of the time, cued to the words of its take, and each mouth moves with its own voice. The engines are
  drawn by this repository's `app/public/railway/engine.js` at a pinned commit.
- **The app's pages in the film are the real ones.** They are filmed a frame at a time from that pinned commit, with the morning's changes made on the world as the
  script makes them, and stand in the drawn rooms as screens (`morning.mjs`, `plates.mjs` there). The chat of scenes 7 and 19 is drawn, so no key is needed.
- **The sounds** are made, not recorded: `score.mjs` there says what is heard in each scene and on which words, `instruments.mjs` makes it, and `sound.mjs` lays it under the voice. A train
  that turns red or green makes one and the same thunk wherever it is seen. After a new take, run `sound.mjs` and film the scene again: both follow the words.
- **All 21 scenes are drawn and filmed** (12 and a half minutes). The one big table of scenes 15 and 16 is the Postgres page with its table of individuals open, where trains, engines and bridges are rows together.
  The page nobody had opened all morning, in scene 21, is the comparison of two versions.

Settled here for the last scenes:

- From four o'clock what a bridge takes (`takesEnginesUpTo`) is worked out from its last check and the clock, so the sign on the map follows it: 100 tons within the hour
  of a check, 55 after it, and no sign once the new girders are in.
- Comparing two versions says what an axiom says, in words, and shows each line of a change up to eleven: `compare-says-what-changed.test.mjs`.

Open:

- real voices, by changing the film's settings and recording again. The scenes and the sounds are cued to the words, so both are made again after it
- music, if the owner wants any: there is none
- "What each picture needs" below is where the page changes came from; what of it is not in the app is a wish, and the film does not wait for it

## What was decided

- The story leads. Drawn, animated people carry it, and the popups, graphs and tables come in when the story needs them (owner: "I want to ground the
  story with actual animations ... I REALLY want to tell a story").
- Each person named is a character with a voice of their own, apart from the narrator's. A phone call or a text is acted out on screen.
- Wren is a she. The thing she talks to is the Railroad Open World.
- The narration is told the way a person tells a story to a room. A row of short accurate statements was turned down twice.
- The decision belongs to the model. No page, file or language is the original: a change made in one is seen in the others, both ways.
- The difference in what is involved each time a decision changes is the thread, shown on the first morning and not repeated at each step.
- Length does not matter.

## The voices

- The narrator keeps everything that is not somebody speaking. Wherever the script says what a person said, that person says it.
- Speaking parts: Wren, the man in the office, whoever looks out of the window, Imogen, Ansel, Dov, Nell. The kids and the whistle are sound.

## What was tried

On a throwaway copy of the Valley Line, on the three engines, with HermiT vouching for each barring: a train is barred from the bridge when it is moved by a
heavy engine; swapping two trains' engines moved the bar from one to the other; and "is pushed by is a kind of is moved by" barred a pushed train as well.
The model was `Engine` and `HeavyEngine` (a subclass), links `isPulledBy`, `isPushedBy` and `isMovedBy` from a train to an engine (each named in the
world's `uses`), and a defined class: a Train, on `isMovedBy`, some values from `HeavyEngine`. The second line is a row of `PropertyAxioms` of kind `subproperty`.

A formula in a returned workbook is reported and not applied, so in the film a new rule is told to the chat and the workbook changes facts.

## What each picture needs

**Little scenes you can drop into.** Click a place on the map and the camera swoops down into it. They'd be drawn from the open world like everything else, so they'd change with the story.

- **Under the bridge:** Wren with her flashlight and the crack in its beam, longer at 8:56 than it was at 8:41. When a train goes over, the girders shake, dust comes down and the kids' shadows flicker past.
- **Nell's cab:** Linnet out the front window, and a lean out the side to see who's on the back. This is also how we'd get a shock out of Samson the first time.
- **The platform:** kids, buckets and spades, the board, and the signal right behind it saying something different.
- **The control room:** Imogen at her desk with our real map on the wall and the clock over it.
- **The engine shed:** Dov at his spreadsheet, with Samson and Tansy trading places through the window behind him.
- **The office:** four screens, four copies of the rule, and somebody hunting for the last one.

### Things every page should share

- **Faces:** Samson looks like Samson everywhere, on the map, in Imogen's list, in the graph and beside his row in the table. You'd spot him before you read his name.
- **The change itself:** when a rule changes, a ripple runs out from where it was made, and each train it reaches flips to red or green with the same little thunk. The table, Turtle and chat pages have no motion at all today, so this would help them most.

### Page by page

- **Map:** it already has drifting clouds, a flowing river, puffing smoke and moving signal arms. It needs pushing engines, engines you can tell apart by size, a visible crack, and red that glows down the whole train. I'd also have the sky follow the clock, so winding to Friday runs through sunsets.
- **Imogen's list (new):** an old split-flap departure board, with rows that clatter over when something changes and a big Hold lever.
- **HermiT validator:** it already slides you from one thing to the next. I'd make each stop feel like a place, with Samson so big he doesn't fit in his frame, and have HermiT physically stamp each line.
- **Turtle:** Ansel's new line glows, and a thread runs from it to the kids' train as it turns red.
- **Excel:** this is real Excel, so the fun is in the edit. The two names swap cells while the two engines swap tracks beside them.
- **Graph:** the two bridges are little drawings of bridges, and Wren's line snaps tight like a cable, then the red runs down it to Old Bess.
- **Postgres:** the big table ripples row by row, minutes ticking down, then everything dims except Tansy and her fifty-two.
- **Handbook:** the sentence rewrites itself in place, with "or pushed" sliding in.
- **Chat:** as Wren talks, the pieces of what she said lift out and fly to where they belong.
- **Clock:** a big brass one you grab and wind, with the whole railroad running backwards behind it.

## The script, draft 4
*The bridge is cracked. The 9:00 is boarding. (Draft 4)*

### The crack

Imagine that a railroad engineer named Wren is out checking a bridge one morning, and she's just about to pack up and go get some breakfast when her flashlight catches a crack running right through one of the girders. And her stomach drops, because she knows what goes over this bridge. A little engine would probably be fine, but some of the engines on this line weigh ninety tons, and if one of those comes across this morning, she really doesn't want to be standing where she's standing.

She looks at her watch, and it's 8:41. Which means that up the line in Millbrook, there are twenty-seven kids climbing onto the nine o'clock train for a day at the beach, and pretty soon they're going to be right over her head.

So she decides that until this thing gets fixed, nothing pulled by a heavy engine is going over her bridge. And now she's got to get that decision out of her head and into the railroad before nine o'clock. So where does it go?

### The first try

Well, she does what most of us would do, and she calls the office. And the office is good at this! They tell their coding agent what Wren said, and a few minutes later it has put her rule into the departure board, and the big map on the wall, and the signals, and it's even printed new orders for the drivers. It wrote tests, and the tests pass. So far, this is going great.

Then somebody in the office looks out the window and says, "Wait, what about an engine that's pushing?" So they call Wren back, and she says well, of course pushing counts, the bridge doesn't care which end the engine is on. Which makes perfect sense, so now all they have to do is go back and change it. Except that by now her decision is written down in four different places, in whatever language each of them happened to be written in, and somebody has to remember where they all are. They find the board, and they find the map, and they're still looking when it gets to be nine o'clock.

Now, the kids' train has a sweet little engine on the front called Linnet. But it's a long train today, and there's a hill on the way out of Millbrook, so they've put a second engine on the back to give it a push. That one is called Samson, and Samson weighs ninety tons.

The board on the platform has it right. It says this train is being held. But the signal is one of the places they hadn't gotten to yet, so the signal is green, and the driver, whose name is Nell, goes by the signal. So Nell blows the whistle and off they go, with Wren still standing under the bridge.

### Let's not do that

OK, let's not do that. Let's stop it right there, because this railroad has something the office never got around to using. It's called the Railroad Open World, and it's the whole line, with the trains and the engines and the bridges in it, and the rules they all run by. And it has a clock of its own, which we can wind back. As we do, the train rolls back into the station and the countdowns go back up, because anything in this world that cares what time it is looks at this one clock. The database calls it NOW, and other languages have their own names for it, but this is the clock they mean.

So it's 8:41 again, the kids are getting back on the train, and poor Wren has just found her crack. Only this time, she's going to tell the open world herself. She opens up a chat, and she says it just the way she said it on the phone, that nothing pulled by a heavy engine can go over the river bridge. And up in the control room, on that big map on the wall, one of the trains turns red. It's the milk train, which has a great big engine called Goliath on the front.

### Imogen checks the stove

The person looking after that map is Imogen, and she's got a lot of trains to worry about this morning, so she's not going to go hunting around a map for them. She keeps a list on her desk, with the next train out at the top, and how long it's got, and whether there's anything in its way. She can see the milk train is in trouble, and she can see why, so she hits Hold, and up on the wall its signal drops. And the kids' train, at the top of her list, is fine. It's green, and it's got fourteen minutes.

But there are twenty-seven kids on that train, and Imogen is the kind of person who goes back to check the stove. So she opens up the train itself, and it's a bit like walking up to it on the platform. There it is in the middle, with everything the open world knows about it, and all around it are the things it's connected to, like its driver, and its station, and the engine on the front. And each of those comes with everything that's known about it, too. So she wanders over to Linnet, and Linnet's a light engine, so that's good, and she wanders back. And that's when she notices there's another engine on this train. It's on the back, and it's pushing, and it's Samson.

Now, you could write a query that finds that. People do, in GraphQL or SHACL, and the open world could even write it for you. But you'd have to think of the question first, and Imogen didn't have a question. She was just having a look around.

And what really bothers her is that the train still says it's good to go. There's even a second opinion right next to it, from a reasoner called HermiT, built at Oxford by people who've never heard of this railroad, and HermiT says it's fine too. And they're right! Wren said "pulled", and Samson isn't pulling. So Imogen puts the train on hold, right there on the page, and she gets Wren on the phone, and she says, "Hey, does pushing count?"

### One line from Ansel

And Wren tells Imogen what she told the office, that of course it counts, the bridge doesn't care which end it's on. And this is exactly where it all went wrong the last time.

But there's a guy named Ansel who looks after the way this open world describes the railroad. He's an ontologist, and he likes to work in a language called Turtle, so he opens that up and adds one line, which says that pushing a train is a way of moving it, the same as pulling is. And the kids' train turns red. It turns red up on the wall, and on Imogen's list, and on the page she's still got open, where HermiT has come around too. Ansel didn't go looking for the signals. He probably couldn't tell you where the signals are. He just explained about pushing, and the railroad followed along.

### Dov and his spreadsheet

So now the kids are safe, but they're also stuck, and it's 8:52. What they need is another little engine, and the person to ask is Dov, down at the engine shed, who's been keeping track of which engine goes on which train in the same spreadsheet for twenty years and isn't about to stop now. He opens it up and sees that two tracks over there's an old coal train called Old Bess, running empty today, with a little engine called Tansy. So he swaps them. Tansy goes on the back of the kids' train, Samson goes to Old Bess, and he hits save.

And the kids' train turns green! Of course, now Old Bess turns red, since that's the train that's stuck with Samson. But there's another way around, over the old viaduct, so Imogen sends it that way, and it turns green too, and for about a minute there everybody's happy.

The office could have handled that one, by the way. Swapping engines is what their programs were built for. It's the next one that would have hurt.

### Wren draws a line

Because Wren sees that Old Bess is about to take ninety tons over the viaduct, and she gets that feeling in her stomach again. That viaduct was put up by the same company, in the same year, out of the same girders. So she pulls up the open world as a picture, with lines running between the things that are connected, and she finds her two bridges, and she draws a line from one to the other that says "built the same as". And Old Bess turns red before it's even left the yard.

Think about what that would have taken the first time around. The office had never needed a way to say that two bridges were alike. So somebody would have had to make room for it in the database, and then teach the programs about it, and then build a screen so that Wren could fill it in, and they'd have told her, very nicely, that she could have it by Tuesday.

### How heavy is heavy?

It's 8:56 now, and Wren goes back for another look at her crack, and it's a little longer than it was. And that gets her wondering what "heavy" even means. Up to now it's just been a word that somebody at the shed put next to an engine, and she'd feel a whole lot better with a number. So she works it out on the back of her glove, and she gets fifty-five tons.

She calls it in to headquarters, where they like to work right in the database. They've got the whole railroad in one big table, with the trains and the engines and the bridges, and what they weigh, and all the things the open world has figured out about them, like where they can get to from here and how many minutes they've got left. They put in fifty-five, and the whole table works itself out again. The 9:40 turns red, because its engine weighs fifty-seven. And then somebody remembers Tansy, who's on the back of the kids' train by now, and they all lean in to find her on the list. ... Fifty-two.

### Nell reads the rules

Now, Nell is the one who actually has to drive this train over that bridge, so before she goes anywhere, she'd like to know what the rule is. The first time around, all she had was a piece of paper from 8:47 that said "pulled". This time she opens up the open world's handbook, and it tells her in plain English that a train can't cross the river bridge, or a bridge that was built the same way, if it's being moved by an engine over fifty-five tons, whether that engine is pulling or pushing.

That rule is fifteen minutes old, and it's already been changed three times, and she's reading it the way it stands right now. It's also the one page we've been to where you can't change anything, which is fine with Nell. She takes a look at the little engine up front, and then she leans way out of the window to get a good look at the one on the back.

### Nine o'clock

So Imogen takes off the hold, and the signal turns green, and Nell blows the whistle, right on time. And down at the river, Wren is standing under the bridge again, which you'd think she'd have learned by now. She hears them coming, and she holds her breath, and twenty-seven kids go right over the top of her on their way to the beach. ... And then they're across, and Wren finally goes and gets her breakfast.

### Wren has a few more thoughts

By four o'clock they've got both bridges braced, and Wren has had all day to think about it, so she sits back down at that chat and it all comes pouring out. The heavy engines can go across again, she says, but only at walking pace. Oh, and only if somebody's been under there to check it in the last hour, so we'd better start keeping track of who checked, and when. And the new girders go in on Friday at noon, so after that you can forget I said any of this.

If you've ever been on the other end of that conversation, you know what it turns into. There'd be meetings. And somebody would put a note on their calendar for Friday that says "take out the bridge code", and then they'd be out sick on Friday.

But here, Samson turns green. And since we've got the clock, let's see if it was really listening. We let an hour go by and nobody checks the bridge, and sure enough, Samson turns red. Wren goes and takes another look, and Samson's green again. Then we wind it all the way to Friday, to one minute past noon, and the limits are gone, and that whole big map is green from one end to the other.

### So where did it go?

Let's wind it back to nine o'clock one last time, with the kids on the train and Nell's hand on the whistle, and ask where Wren's decision went. She said it in a chat, so let's close the chat. The open world still knows. So let's close Dov's spreadsheet, and Ansel's Turtle, and Wren's picture with the lines, and that big table at headquarters, and even the map on the wall. And now let's open up a page that we haven't looked at all morning, and there it is, with the pushing, and the viaduct, and the fifty-five tons.

The first time, the office had to find four places to put what Wren had decided, and then they had to find them all over again when she thought of something else. This time she just told the Railroad Open World. And every time she thought of something else, it followed along.
