// Night Signal · the people on the last tram
// Scenes 0–3 take place on a late run. Scene 4 is the following day.
// Each choice contains the words Kai says, the reply and the picture to show.
// The three positions always represent riders, written proof and the tram crew.
window.STORY=[
{
 place:'Western Market',zh:'西港城',clock:'11:36 pm',title:'Twelve egg tarts',art:'west0',
 scenes:[
 ['n10','Kai Lau · Driver of tram 37','“Can you take twelve more?”','It’s nearly midnight. You open the doors. Mr Fong, the tailor, is the only man at the stop.|“Twelve more what?”|He lifts the lid of a pink box.'],
 ['n11','Western Market · Back door','“One for each of the cleaners.”','“They get on at Bank. I had a good day at the shop. Give them these for me.”|You work alone. People ask you to deliver all sorts of things. Once, a set of false teeth.|“I could eat one of those,” you say to yourself. The cab radio crackles.'],
 ['n12','Bank stop · 11:58 pm','Nobody’s here.','The depot puts a call through to your radio.|“Kai, it’s May. Can you wait for us? We’re still upstairs.”|May runs the cleaning crew at the bank. You used to take them home. You thought they’d moved to another building.|The driver behind you rings his bell. “Sorry, May. I have to move. There’s another tram behind me.”'],
 ['n13','Six minutes later','There they are.','You’re still at the next light when you see blue shirts in the mirror. May and the others have reached the crossing behind you.|You can’t back up. You ask the depot to check when you’re meant to leave Bank.'],
 ['day1','Next day · Back on tram 37','“We walk home now.”','May climbs aboard on her way to work. You’ve kept the box in the depot fridge. You hand it over. She counts the tarts.|“All twelve? You drove around with these for an hour and didn’t eat one?”|You tell her to thank Fong. At the next stop someone asks where the cleaners have been.']
 ],
 case:['The missed ride','Which two times show how late the cleaners were for the last tram at Bank?',[
 ['Bakery receipt','Fong bought twelve tarts at 11:30 pm.','That tells you when he bought them.'],
 ['Tram log','The last tram left Bank at 11:58 pm.','That’s when the doors shut.'],
 ['Work hours','The cleaners finish at midnight. It takes time to get downstairs.','They still have to walk to the stop.'],
 ['Street camera','The cleaners reached the tram stop at 12:04 am.','That’s when May got to the rails.']
 ],[1,3],'The cleaners got there six minutes after the last tram left.'],
 choice:'Who do you tell about the missed ride?',
 options:[
 ['Tell the baker','“Twelve customers walk past your shop after midnight.”','The baker starts keeping a tray warm until a quarter past twelve. May persuades him to put a couple of chairs outside.','tea'],
 ['Tell the stop clerk','“Can you write down when they got there?”','He keeps a copy of the camera times for you. He slips it inside the little book where you keep your tram hours.','note'],
 ['Tell the drivers','“Keep an eye out for the blue shirts.”','One of the drivers knows May. “She used to wake me at my stop when I was a passenger. I owe her a few lifts.”','staff']
 ]},
{
 place:'Sheung Wan',zh:'上環',clock:'10:40 pm',title:'Three grooms',art:'west1',
 scenes:[
 ['n20','A few nights later · Sheung Wan','Mr Fong’s getting married.','So the woman at the fruit stall tells you. Fong gets on in a white suit with a red flower. The young man next to him is dressed exactly the same.|“Who’s the lucky lady?” you ask.|“Depends which one turns up.”'],
 ['n21','Outside the arcade','They get off at the wrong stop.','They sit down on the kerb. A third man in white comes running up.|“Ask the driver,” he says. “He’ll know where they want us.”|You don’t. But Kit, the local radio host, has just said something about a missing groom.'],
 ['n22','Kit’s late show · On the radio','“We’ve got the brides.”','“Could the three gentlemen in white please get off at the banquet hall? The camera crew is charging by the hour.”|You take all three to the hall. They film the same walk down the aisle twice. On the second try Fong remembers to smile.'],
 ['n23','Last trip past the shop','A second job.','On your way back you see Fong changing out of the suit. He makes clothes for film crews. Now he finds them extras, too.|He waves you over. “You know that wedding? The boys reckon I owe them for two jobs. Have a look.”'],
 ['day2','Next day · At the tailor’s stop','“I’d have told you if I was getting married.”','“You’d be a guest,” Fong says. “I’d even lend you a suit.”|The fruit seller is outside with a bag of oranges. She wants to know whether she’s missed the wedding.']
 ],
 case:['Two weddings?','The men get paid once per job. Which two slips show they filmed the same job twice?',[
 ['First slip','Job 81. Banquet hall. Take one.','The job number is 81.'],
 ['Suit hire','Three white suits, all the same size.','A suit can be used on more than one job.'],
 ['Second slip','Job 81. Banquet hall. Take two.','The second take has the same job number.'],
 ['Driver’s note','Fong asked for a lift home at eleven.','A lift home tells you nothing about the booking.']
 ],[0,2],'Two takes of the same advert. Fong owes each man one fee.'],
 choice:'What do you say at the stop?',
 options:[
 ['Put the rumour to rest','“Keep the oranges. It was a wedding advert.”','The fruit seller laughs. “Good. I was about to give him back the toaster he gave me.” By lunch, everyone knows where to find work as an extra.','tea'],
 ['Ask for a spare slip','“Show me how you keep track of the extras.”','Fong tears out a blank page. One column for names, one for hours and one for pay. You use the back for a list of things you’ve left at the depot.','note'],
 ['Send him some recruits','“The mechanics fancy a bit of film work.”','By tea time two mechanics have signed up. One hopes to play a doctor. The other wants to be a body so he can lie down.','staff']
 ]},
{
 place:'Central',zh:'中環',clock:'10:15 pm',title:'The yellow daisy',art:'west2',
 scenes:[
 ['n30','Central · Upstairs, front row','The same umbrella. Again.','Kit brings a black umbrella down from the top deck. That’s the third time this week you’ve found it in the front seat.|“I can put a message out on the radio,” she says.|You know who owns it. You want to know why he keeps leaving it there.'],
 ['n31','Outside the cinema','Mr Ho’s hiding flowers.','The man in the flat cap is your most reliable passenger. He always has the exact fare. He once chased you two stops to give you ten cents.|Tonight he waves you on. Kit is back at the studio. She puts a private call through to your cab.'],
 ['n32','Off the air · A caller','“Please leave it on the seat.”','A woman says, “If there’s a yellow flower tied to the handle, I’ve got a date. If it’s just the umbrella, he’s working late.”|You look. A little yellow daisy is tied on with blue ribbon.|You put it back upstairs. A woman gets on at the next stop.'],
 ['n33','Cinema stop · After the show','One umbrella, two tickets.','On the return trip you spot Mr Ho and a woman sharing it outside the cinema. She’s the woman who got on earlier. She sells tickets at the cinema.|She waves to you. He pretends he hasn’t seen you.|At the depot you find a note from Kit. “Can we tell this story without giving them away?”'],
 ['day3','Next day · The front seat','“You could just phone him.”','“We do,” says the lady from the cinema. “Every day. This is more fun.”|She lets you tell the story as long as nobody can work out who they are. Your whole top deck is dying to know.']
 ],
 case:['Keep it private','Kit wants two details for her show. Pick the two that tell the joke without naming either person or the meeting place.',[
 ['The owner','His full name and the shop where he works.','That gives him away.'],
 ['The umbrella','Someone keeps leaving a black umbrella on purpose.','That’s the running joke.'],
 ['The date','The name of the cinema and the cashier on duty.','That identifies the woman and the place.'],
 ['The flower','A yellow daisy means the date is on.','That explains the trick without saying who uses it.']
 ],[1,3],'You can tell people about the umbrella and the flower. Leave out the names and the cinema.'],
 choice:'What do you do with the story?',
 options:[
 ['Give Kit the funny bit','“A man leaves an umbrella on purpose. A daisy means he’s free tonight.”','Kit gets six calls that night about things people leave behind on purpose. One is about a live crab. She saves that one for Friday.','studio'],
 ['Fix the lost property book','“It’s a message. Nobody lost anything.”','The clerk crosses out three entries. He asks what he’s meant to do with the other forty-seven black umbrellas.','note'],
 ['Tell the other drivers','“Leave the one with the flower upstairs.”','For a week the drivers check every umbrella for flowers. The man who does the morning run starts bringing a little water for the daisy.','staff']
 ]},
{
 place:'Admiralty',zh:'金鐘',clock:'11:12 pm',title:'The front seat',art:'west3',
 scenes:[
 ['n40','Admiralty · Under the footbridge','“Can you get me to Wan Chai by half past?”','A woman in a navy jacket has missed her car. The road is packed. The tram tracks are clear.|“I can if you get on,” you tell her.|Her phone is dead. She borrows the cab phone and sits right behind you. You can hear every word.'],
 ['n41','Eleven minutes to go','“How many after eleven?”','“Five? You can’t run a tram for five people.” She pauses. “Start counting on Monday. I’ll decide on Friday.”|A red work tram rolls across your path. You turn up the radio to hear which track it’s taking.'],
 ['n42','Control room · Traffic update','“Red car’s turning left. Let it pass.”','Then the woman says, “Yes, the last trip on 37. It costs us twenty fares just to run it.”|She hands you the phone. You see the name on her staff pass. Lan Cheng. She runs the tram company.|She’s talking about your trip.'],
 ['n43','Wan Chai · 11:28 pm','“Two minutes to spare.”','Two men in suits hurry over. Before Lan steps down, you tell her about May and the cleaners.|“Then why aren’t they on your tram?” she asks.|“They’re six minutes late,” you say. One of the men opens a restaurant door. She’s gone.'],
 ['day4','Next day · The lunch crowd','“Are we losing our tram?”','A passenger wants to know if the whole line is closing. Another swears they’re pulling up the tracks.|Kit is in the front seat with her microphone switched off. “Tell me exactly what you know.”']
 ],
 case:['What did she say?','Which two things did you hear Lan say about your tram?',[
 ['Trip','“The last trip on 37.”','She named one trip.'],
 ['Street talk','“I hear they’ve sold the tracks.”','A passenger said that.'],
 ['Cost','“It costs us twenty fares just to run it.”','That’s her reason for asking for a count.'],
 ['Decision','“The whole line closes on Friday.”','She said she’d decide on Friday.']
 ],[0,2],'Only the last trip is at risk. Lan needs to see twenty paying passengers a night.'],
 choice:'Who hears it from you first?',
 options:[
 ['Tell the people on board','“Only the last trip. We need twenty fares.”','A cook puts his hand up. “Does it have to be the same twenty people?” By the next stop he’s organising his entire kitchen.','tea'],
 ['Ask for the count in writing','“Can I see which nights they checked?”','The clerk shows you the sheets. Four on Monday. Six on Tuesday. Five on Wednesday. You copy all three figures.','note'],
 ['Warn the night crew','“Lan’s counting heads from Monday.”','A mechanic looks up from his tea. “Does she know how many we carry back to the depot in the staff van?” You didn’t know they were giving lifts.','staff']
 ]}
,{
 place:'Wan Chai',zh:'灣仔',clock:'11:34 pm',title:'A full house',art:'east0',
 scenes:[
 ['n50','Monday night · The official count','For once, there’s a queue.','Last Monday you could have put all four passengers in a taxi. Tonight the queue runs round the corner. A man in a burgundy jacket waves at you.|He’s carrying a white suit. You recognise the red flower. He’s one of Fong’s grooms.'],
 ['n51','On the lower deck','“What are we meant to do?”','“Sit here. Look tired. Get off at the end.”|“What if I really am tired?”|“Then you’re very good at this.”|The men laugh. The depot calls for your passenger count. You turn the dial until you can hear the clerk.'],
 ['n52','At the last stop','“Twenty-three fares, Kai. Well done.”','The clerk hangs up. Through the window you see Fong. He hands the man in burgundy a yellow envelope. The man opens it, counts the cash and gives Fong a thumbs-up.|You park the tram and go back on foot.'],
 ['n53','Fong’s tailor shop','“I hired a few people.”','“How many?”|“Eighteen.”|You sit down on a pile of trousers. He moves you off it. “Those are finished.”|Fong shows you his pay book. “I heard they might cancel it. If the tram goes, the cleaners will be walking home for good. I thought one good night might buy us a week.”'],
 ['day5','Tuesday · Over breakfast','“Can I get paid for the trip home?”','The man in burgundy has come back to ask for his return fare. Fong tells him the job ended when he got off.|You’ve already phoned Lan to correct the count. “They used to catch it,” she said. “Find out what changed. Tell me by Friday.”']
 ],
 case:['How many regular fares?','Which two figures tell you how many passengers paid their own way on Monday’s last trip?',[
 ['Box of tarts','Twelve cleaners usually finish together.','They missed this trip.'],
 ['Fare total','Twenty-three people paid when they got off.','That includes everyone Fong hired.'],
 ['Fong’s pay book','Eighteen people rode that trip for cash. Fong paid their fares too.','Take out the eighteen paid passengers.'],
 ['Shop receipt','Fong hired three men for a wedding advert last week.','Different job, different night.']
 ],[1,2],'Only five people paid their own way. The other eighteen were working for Fong.'],
 choice:'Who else should know?',
 options:[
 ['Tell May why he did it','“He paid for those seats to keep your ride home.”','May gets the cleaners to sign a card for Fong. Inside it says, “Next time, spend it on taxis.”','tea'],
 ['Give the clerk the figures','“Keep both counts. Mark which one is real.”','The clerk draws a line through the total and writes five underneath. He has Fong sign it before anyone can say you made it up.','note'],
 ['Tell the mechanics','“The extra fares were paid for. We need another idea.”','They remember a change to the night shift a few months ago. They’ll go through their old work orders before you come in.','staff']
 ]},
{
 place:'Happy Valley',zh:'跑馬地',clock:'11:20 pm',title:'Ten minutes',art:'east1',
 scenes:[
 ['n60','Tuesday night · Racecourse loop','You used to like this stretch.','The stands are empty. No one asks for directions. You can drive the whole bend without hearing your own name.|Then the radio comes on. “Kai, it’s Bo at the garage. When did you last have a look at the timetable you gave us?”'],
 ['n61','Happy Valley · The old workshop','“Which timetable?”','You used to work under tram 37. You fixed the doors, checked the brakes and filled in when the night driver was off.|Bo says he’s found the work order for the night the last tram started coming in early. His voice breaks up.'],
 ['n62','Bo · On the garage radio','“You asked for ten minutes.”','You remember now. Two trams had to share one wash bay. Every night your crew had to stay late. You asked the office for ten more minutes to get the work done.|Bo has found the reply. He’ll leave it in the drawer by your old bench.'],
 ['n63','After work · The bottom drawer','That’s your signature.','The office moved the last trip ten minutes earlier. You signed the new sheet. You checked the time the tram got back to the garage. You never checked the other side of the page.|There’s a list of stops on the back. Halfway down is Bank.'],
 ['day6','Wednesday · Your repair shop','“Nice work, Kai.”','You say it to a broken radio. Between shifts you fix radios for the neighbours. You’re good at finding out what went wrong after someone else has had a go.|May is coming by to collect a little blue set. You owe her an explanation.']
 ],
 case:['Before and after','May gets to Bank at 12:04 am. Which two entries prove your change cost her the ride home?',[
 ['Old timetable','Last tram at Bank, 12:08 am.','It used to arrive four minutes after May did.'],
 ['Your request','The garage needs ten more minutes.','This doesn’t say how the office found them.'],
 ['Current timetable','Last tram at Bank, 11:58 pm.','It now leaves six minutes before she gets there.'],
 ['Bo’s timesheet','Bo finished work at 1:00 am on Friday.','Bo works at the garage, away from Bank.']
 ],[0,2],'The old tram came four minutes after May. The new one leaves six minutes before she gets there.'],
 choice:'Who gets the full story first?',
 options:[
 ['Tell May yourself','“I signed it. I didn’t check your stop.”','May turns on the blue radio. It works. “Good. Now fix the other thing.” She leaves the radio on your counter so you’ll have to see her again.','day6'],
 ['Give Lan the old sheet','“Look at Bank on the back. That was my mistake.”','You send her both sides. She calls back. “I’ve got the original here. I signed it too.”','note'],
 ['Go back to your old bench','“We saved ten minutes. Who lost them?”','Bo puts the wash schedule on the wall. Three people grab pencils. For once, everyone agrees to leave the timetable alone until you’ve talked to the passengers.','staff']
 ]},
{
 place:'North Point',zh:'北角',clock:'10:55 pm',title:'The second hose',art:'east2',
 scenes:[
 ['n70','Wednesday night · Market break','May has a question.','Before her crew goes back to Bank for the last job of the night, you find them eating noodles under an awning.|“You know how long it takes to wash a tram,” she says. “How long does it take to wash two?”|You know better than to answer straight away.'],
 ['n71','Aboard 37 · A practice run','“Depends how many hoses you’ve got.”','May says her crew cleans two floors at once. You tell her the garage only has one wash bay.|“I know,” she says. “We clean the garage on Sundays. Have a look behind the old paint shop.”|You get Bo on the radio.'],
 ['n72','Bo · Behind the paint shop','“Well, I’ll be.”','There’s an old wash bay behind the shutter. They’ve been storing spare seats in it. Bo moves them and tests the hose. “Good pressure. Drain’s a bit slow.”|“If we wash both trams at once, you can come in ten minutes later. We should still finish on time.”'],
 ['n73','Bank · Just after midnight','You get off and walk it.','Bo meets you at Bank to drive the last stretch. You wait for May. The crossing light turns red just as she gets there. She misses a whole minute.|She reaches the stop at 12:04. “Give us two minutes to get everyone on,” she says. “Some of us have bad knees.”'],
 ['day7','Thursday · The morning run','One chance to try it.','Lan agrees to a test tonight. You can leave Bank later if you still get back in time to wash the trams.|“I’m coming too,” she says. “And Kai? Tell the tailor he can come for free. On his own.”']
 ],
 case:['Pick a time','You can leave Bank at 12:06 or 12:08 am. Which two facts show that both times work?',[
 ['Old booking','The last tram used to stop at Bank at 12:08.','That tells you what used to happen, not what works now.'],
 ['Boarding time','The last cleaner reaches the stop at 12:04 am. Everyone can be aboard two minutes later.','The doors can close at 12:06 or later.'],
 ['Street lights','The road lights get dimmer after 12:15 am.','The tram has its own lights.'],
 ['Garage limit','Two wash bays let you leave up to ten minutes after 11:58 pm. The drive takes the same time.','The latest departure is 12:08 am.']
 ],[1,3],'Both times work. Lan picks 12:08 am, the old time. That gives May two minutes to spare.'],
 choice:'Who do you ask to spread the word?',
 options:[
 ['Ask the lunch crowd','“Tell anyone who works late. Bank at 12:08.”','By the time you finish lunch the news has gone round the wet market twice. Someone’s added free beer. You make a second trip round the tables to correct that.','tea'],
 ['Get the test on paper','“Put the new time up at every stop.”','The clerk prints the change on yellow paper. At the bottom he adds a line for anyone who’d take the tram regularly to leave a number.','note'],
 ['Ask the crew to try both bays','“Can you show Lan how the wash will work?”','Bo marks two parking spaces in chalk. He borrows another pair of boots. “She can have the left hose.”','staff']
 ]},
{
 place:'East Depot',zh:'東車廠',clock:'12:08 am',title:'Who’s counting?',art:'east3',
 scenes:[
 ['n80','Bank · Friday, 12:08 am','All twelve.','May counts her crew twice. Your five regulars are already on board. Lan joins the queue and reaches for her purse.|“Staff ride free,” you say.|“Pity. I was hoping to help with the count.”'],
 ['n81','On the way to East Depot','“What would you do without this tram?”','“Walk,” says May. “It’s forty minutes. Or you can pay for four taxis.”|Lan offers May a seat. May stays on her feet. For the rest of the ride the two of them talk about shoes.|Kit’s late show is on. A caller wants to know where to buy a ticket.'],
 ['n82','Kit’s late show · A question','“What if we bought the whole month?”','It’s the baker. Three of his staff start work at half past twelve near the depot. They could use your tram going to work while the cleaners are going home.|“I’ll buy three passes. But show me when you got in, and get someone from the garage to promise you can do it by 12:25 every night.”'],
 ['n83','East Depot · After the test','Fong’s waiting in the office.','“I walked,” he says before anyone asks. You check the clock. It’s 12:21.|Lan puts the fare sheet on the table. “We need twenty people a night. Your new time gets us close. Can you show me how we’ll get the rest?”|You take out the little book you keep in the cab.'],
 ['day8','Friday morning · The meeting','“You’re the one who knows them.”','Lan wants your advice. Fong has put his wallet away. “I’ve got half an hour,” Lan says. “If we can’t get the baker in here with the papers he needs, what else can we do?”']
 ],
 case:['The fare sheet','Lan needs twenty fares. Which two entries tell you how many paying riders you were short on the test run?',[
 ['Five regulars','Five full fares before Bank.','Count all five.'],
 ['Lan','One staff pass at Bank.','Lan didn’t pay a fare.'],
 ['The bakery','Three people want to start next week.','They weren’t aboard the test run.'],
 ['Cleaning crew','Twelve full fares at Bank.','All twelve paid their own way.']
 ],[0,3],'Seventeen people paid. You need three more each night to keep the last tram running.']
 }];

window.FINALS=[
 ['Give Lan your notes','“Here’s who rode last night. See what we can afford.”'],
 ['Go on Kit’s show','“Give me one night to find three more people.”'],
 ['Ask for a month','“Let the garage crew try it for a month. We’ll keep track of the cost.”'],
 ['Sell three monthly passes','“I can get the baker here before you finish your tea.”']
];
window.ENDINGS=[
 ['The long walk','note','“I’ve got one night here, Kai.”','You read out the names of all seventeen. Lan asks, “How many of them work Mondays?” You don’t have their hours. You ask for a day to check.|“I gave you the week,” she says. She takes the last trip off the timetable. The earlier trams still run.',
  'empty','A month later · Bank','You try it on foot.','It takes you forty minutes to walk home with May. Twice you have to stop to empty the rain out of your shoes.|“Has it always been this far?” you ask.|“No,” she says. “It was much shorter when we sat down.”'],
 ['Seventeen seats','day8','“What else have we got with wheels?”','You’ve kept a list of who works late each night. Seventeen names on every page. Lan phones a minibus firm and asks for a price. Seventeen fares will cover it.|She cancels the last tram and hires a nineteen-seat minibus. It stops at Bank at 12:08.',
  'bus','Monday night · Bank','Two seats to spare.','The baker needs three. On the first night, he buys the last two seats for his staff. The third worker turns up on a bicycle.|On Tuesday she beats the bus to the bakery by four minutes. On Wednesday they race for money.'],
 ['The man on the radio','studio','“Who’s on line two?”','You leave the baker out of it and ask Kit to find three people who will buy tickets tonight. All the callers want to know is whether the tailor really hired a tram full of actors.|By the end of the show you’ve had forty calls and sold one ticket. Lan cuts the last trip.',
  'day6','Six weeks later · Your workbench','You get the late shift back.','Kit gives you ten minutes on the radio every Friday. You fix things live on air while she reads out questions.|Tonight’s caller has a toaster that only works upside down. You know that voice. “Is that you at the fruit stall? Give it back to Mr Fong.”'],
 ['Standing room only','mike','“Don’t ring us. Come down to Bank.”','Kit takes her microphone to the stop. Your regulars bring their workmates. A cook buys three tickets for his weekend staff. Before you can count the rest, Lan phones.|“Do you need a second tram?”',
  'full','Three months later · The weekend run','Thirty on Friday. Seventeen on Monday.','The crowds keep coming on Fridays and Saturdays. Lan keeps the late trip on those nights. The rest of the week May still walks.|Kit starts doing her Friday show upstairs. You get to pick the guests. Your first guest brings a live crab in a biscuit tin. Kit can pick the next one.'],
 ['A month of overtime','staff','“We’ll take turns.”','Bo and the others offer to come in early to get the second wash bay ready. Lan gives you a month. After a week of getting to the depot by 12:25, you sell three passes to the baker.|You get twenty fares. For a while, you think you’ve done it.',
  'tired','The last night of the trial','Bo hands you his time sheet.','The drain keeps blocking. Every night someone has to come in early to clear it. You wrote down when the crew went home. You never checked when they came in.|The extra pay costs more than the fares bring in. Lan ends the trial. You stay behind to help Bo dig up the drain.'],
 ['Back in the garage','note','You start a second book.','Lan gives you a month. You write down the fares, then when each mechanic clocks in and out. On day three you spot a problem. Bo spends half an hour clearing the same drain every night.|You lift the grate together. There’s a torn seat cover down there. The crew finish on time after that. A week of early arrivals convinces the baker to buy three passes.',
  'two','One year later · The 12:08','“Aren’t you supposed to be driving?”','The passes brought the count to twenty. The last tram still runs every night. You’ve gone back to fixing trams, but you drive on Sundays.|Fong has two boxes for you. “Egg tarts?” you ask.|“Seat covers. I hear you’re one short.”'],
 ['One for the driver','full','Twenty, paid in full.','May brings the baker. You show him the time sheet. Bo promises to keep both bays open. “We even fixed the drain. Found a seat cover in it.” The baker pays for three passes before Lan finishes her tea.|On Monday night the three bakers get on at Bank, flour still on their shoes. Lan puts 12:08 back on the timetable for good.',
  'tart','A few nights later · Western Market','“Can you take thirteen more?”','You pass a box of twelve down to May. There’s a smaller one on your seat.|“How did Fong know I wanted one?”|May laughs. “Kai, when you talk to yourself, the rest of us can hear you too.”']
];

// Things Kai hears again after each choice on the day shift.
STORY[1].follow=[4,[
 'Fong hands you a paper bag. “The baker sent these. Says his midnight trade has doubled.”',
 'The clerk who saved you the camera times wants to know if you can get the wedding on film.',
 'A driver leans out of his cab. “Took four of May’s lot home in the van last night.”'
]];
STORY[2].follow=[0,[
 'Kit’s still looking for a story. “Your fruit seller promised me a wedding. Look how that turned out.”',
 'You write “umbrella” on the back of Fong’s spare slip. For the third time.',
 'Kit says the mechanic who wanted to play a corpse got the job. “They had to wake him up between takes.”'
]];
STORY[3].follow=[4,[
 '“No names,” she adds. “Same deal as the umbrella.”',
 'You open your notebook. Under “umbrella, returned” you’ve written every word of Lan’s call.',
 'A driver taps on your window. He’s brought you an umbrella. “Wrong flower,” you tell him.'
]];
STORY[4].follow=[0,[
 'You look for the cook who promised to bring his kitchen. Where is he?',
 'You check the figures you copied. Last Monday, four. Tonight you’ve already counted twice that.',
 'The driver of the staff van waves as he goes by. Even his van is empty tonight.'
]];
STORY[5].follow=[1,[
 'Before the line goes dead Bo asks, “Is it true May told Fong to get her a taxi?”',
 '“I saw Monday’s corrected count,” he adds. Five passengers. It still bothers you.',
 'So that’s what the mechanics found when you asked them to dig through their old paperwork.'
]];
STORY[6].follow=[0,[
 'The little blue radio is beside her bowl. “I picked it up,” she says. “How’s the other job going?”',
 '“Lan phoned me,” May says. “She told me about the two signatures.”',
 'You get the wash schedule out of your pocket. Bo’s crew have covered it in pencil marks.'
]];
STORY[7].follow=[0,[
 'A man at the back asks about the free beer. You point him towards the pub.',
 'May hands you the yellow sheet. All twelve of them have left a number.',
 'Lan has a pair of rubber boots in a bag. “Bo says I’m on the left.”'
]];
