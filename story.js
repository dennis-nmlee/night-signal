// Each chapter runs three concurrent dispatches. The receiver opens after
// the first. Evidence IDs are local to the chapter and never randomized.
window.STORY = [
{
place:'Western Market',zh:'西港城',clock:'04:43',title:'The missing tram',art:'west0',
scenes:[
['kai','Kai Lau  /  Night dispatcher', 'The radio rings twice.','“Control, this is Thirty-Seven. I’ve got nine aboard. The street’s gone dark. Where do you want me?”|You drop your tea. You were thirteen the last time you heard your mother’s voice.'],
['radio','Car 37  /  Open line','Twenty-two years missing.','Mum and her tram vanished in the blackout of 2013. They sealed the inquiry before your sister Kit was tall enough to see over the witness stand.|By the window, your old receiver glows. Its aerial was cut off ten years ago. You turn the dial.'],
['lan','Lan Lau  /  Driver 37','“You sound like my boy.”','You ask her what he got for his birthday. “A second-hand camera. His little sister’s got a pinwheel. Why?”|The picture you took that afternoon is still inside your wallet. You tell her your name. For eight seconds you can hear every drop of rain.'],
['west0','Western Market  /  Dispatch','A street lights up.','Across the glass, a second row of track lamps comes alive behind the first. Every time you clear one of tonight’s trams, a block of your mother’s street lights up, too.|There’s one last car to clear out of Western Market. Someone is waiting by the rails.'],
['kit','Kit Lau  /  Field reporter','“Tell her to do it again.”','Your sister Kit is reporting on the all-night anniversary hearing. She holds her phone out over the tracks. The overhead wire is singing.|Your supervisor Fong reaches for the cut-off. You have time to put the signal through to one other line.']
],
case:['A voice on an old line','Which two entries together rule out a fixed recording of the 2013 run?',[
['Archive label','The last known cab tape ends in static.','The label tells you nothing about other copies.'],
['Your outgoing call','You invent a test phrase, “blue ginger, nine”, and say it once.','An unpredictable challenge, created tonight.'],
['Driver file','Lan addresses you by your childhood nickname, Ah Kai.','She already knew that name in 2013.'],
['Cab return','Three seconds later the driver asks, “What on earth is blue ginger, nine?”','A response to the test phrase on another channel.']
], [1,3],'She heard something you just invented. Whatever the signal is, it runs both ways.'],
choice:'Who else hears your mother?',
options:[
['Put Kit on the line','Give your sister the first word.','“Mum, I’m taller than him now.” It’s a lie by half an inch. Lan laughs. Kit writes down every word on her wrist.'],
['Start a witnessed recording','Send the call to the independent inquiry desk.','The night clerk reads back the time and opens a new file. A case once closed on a single page has a second one.'],
['Hand the set to Fong','Let the man who trained her identify the signal.','He calls her Little Tiger. She calls him Fat Head. Fong takes his hand off the switch and wakes the signal crew.']
]
},
{
place:'Sheung Wan',zh:'上環',clock:'04:50',title:'The paper bird',art:'west1',
scenes:[
['west1','Sheung Wan  /  Des Voeux Road','A street that no longer exists.','Your mother turns past a watchmaker demolished in 2016. Kit is standing in the pharmacy that replaced it.|Three westbound cars are unloading in the rain. The points only turn one way here. Clear the first car and see how far the light travels.'],
['wheel','Kit  /  Outside the pharmacy','“It’s in the road.”','A small red paper pinwheel spins between the tracks. Kit bends to pick it up. On its stick, in her seven-year-old handwriting, is a warning to thieves.|SHE BITES.|In your headset, Mum says something has just dropped out of her pocket.'],
['lan','Lan  /  Cab channel','“I haven’t been gone an hour.”','You tell her the year. She asks who brought you up. You say Auntie Jo. She asks if Jo still puts sugar in scrambled eggs.|You tell her Jo died in March. Your mother pulls into the next stop to cry. Nobody on either deck complains.'],
['fong','Fong  /  Operations','Eight circuits. One hour.','Fong pulls a linen drawing from his safe. In 2013, a new flywheel under East Depot was meant to store the energy of braking trams. The night it started, a whole stretch of track vanished for a second. The tram never came back.|At 05:43 this morning, the wheel will finally stop.'],
['wheel','Kit  /  Evidence bag','One small thing got through.','The paper is still dry inside the folds. If a ticket can cross, could a person? The connection is moving east with every district you clear.|Kit wants to try sending something back. The inquiry clerk wants the original. Fong wants to find the point where it crossed.']
],
case:['Which way is out?','Which two tests show that objects can cross from Lan’s street to yours, but probably not back?',[
['Ballast test','Kit leaves a marked coin in the overlap. Lan sees it like a reflection. Her hand passes through.','The coin stays on your side even when the streets align.'],
['Voice link','You and Lan can interrupt each other.','Sound travels both ways. The question is about matter.'],
['Paper test','Lan drops a paper ticket. It disappears from her cab and lands wet in Kit’s palm.','A second solid object makes the journey from her side.'],
['Old photograph','A picture from 2013 shows Kit holding a red pinwheel.','This establishes ownership, not direction.']
], [0,2],'The radio is two-way. So far, solid things only travel towards you.'],
choice:'Where does the pinwheel go?',
options:[
['Let Kit keep it','It was hers before it was evidence.','Kit clips it to her recorder. It spins when Lan speaks. For the first time she can find the tram without asking you.'],
['Seal it for the inquiry','Have the clerk date and sign the bag.','On camera, the clerk finds a fresh ticket stub in the folds. It bears the serial number that the old inquiry said was never issued.'],
['Send it to the track team','Trace the crossing on the ground.','A fitter spots blue grease on the stick, the kind used on an old set of manual points. Her crew spreads out along the line.']
]
},
{
place:'Central',zh:'中環',clock:'04:58',title:'The empty car',art:'west2',
scenes:[
['west2','Central  /  Exchange Square','The inquiry said she was alone.','A copy of the old verdict lands on your desk. EMPTY CAR. UNAUTHORISED RUN. Your mother’s licence was cancelled in her absence.|Aboard Thirty-Seven, a woman is asking if the hospital still lets husbands stay after visiting hours.'],
['tickets','Kit  /  Records room','A fare box counts money.','Kit finds the reason nobody looked for passengers. The till showed zero fares. That night the city had ordered all trams to take stranded workers home for free.|A strip of punched paper starts feeding out of the old dispatch printer.'],
['people','Mrs Yip  /  Seat behind the driver','“Am I still married?”','Nine cleaners from the overnight shift are on the lower deck. Mrs Yip gives you the number of a hospital ward, then the name of her husband.|You find him in a 2034 photograph. He’s at a vigil holding nine little lamps. You describe his new glasses.'],
['fong','Fong  /  Operations','Nine missing-person reports.','“Different subcontractors. Different police stations. We kept counting tickets.” Fong’s hand rests on the signature at the foot of the report. His own.|The printer stops. You have enough to check the count yourself.'],
['people','Mrs Yip  /  Cab channel','“Some of us have new families out there.”','The cleaners pass the handset down the aisle. One asks for his daughter. Another asks you to tell no one until he can stand in front of his wife.|Kit can track down relatives. A union steward can register the names. The crew needs the seating plan.']
],
case:['The uncounted','Which two records let you prove exactly nine passengers remained aboard, excluding Lan?',[
['Cash ledger','No fares were taken at the last three stops.','A free ride leaves no cash trail.'],
['Rear treadle','From an empty start, the boarding-only door registered twelve people. Drivers use a separate door.','Twelve passengers got on.'],
['Cleaning rota','Eleven people were scheduled to clean the bank.','A work rota records neither attendance nor travel.'],
['Front treadle','The exit-only gate logged three departures before the lights failed. Both door counters passed inspection.','Three of the twelve left the tram.']
], [1,3],'Twelve boarded, three got off. Nine passengers and one driver need a way home.'],
choice:'Who gets the passenger list first?',
options:[
['Make private calls with Kit','Only contact families who were requested.','A phone rings by a hospital bed. Mr Yip answers. Kit holds the two receivers together and goes to stand outside.'],
['Register all nine with the union','Give the missing a place in the public record.','The steward reads out the names under the vaulted roof of the exchange. Nine separate files become a single incident.'],
['Send positions to the depot','Have a reception team ready at each door.','The apprentices lay out ten chairs. One of them sticks a paper sign on the last one. DRIVER.']
]
},
{
place:'Admiralty',zh:'金鐘',clock:'05:06',title:'A signal against her',art:'west3',
scenes:[
['west3','Admiralty  /  Signal bridge','There’s another tram on the line.','A red shape rounds the bend on your screen, minute for minute with your commands. Fong recognises the service number. It’s the empty relief car he sent after Lan.|Its route is still running. Meeting it head-on would close the crossing.'],
['radio','Operations  /  Old circuit','The second voice is yours.','A boy calls the depot, in tears. “Can you tell my mum to hurry up? My sister’s been sick.”|You remember making that call. You have spent twenty-two years thinking it put her on the wrong track. This time you can hear what came next.'],
['lan','Lan  /  Switch bridge','“You were a child, Kai.”','“Of course I wanted to go home. Then I saw nine people up to their knees in water. I had my hand on the brake. Someone cleared the signal for me.”|The old verdict shows a red light. You ask Fong for the original switch log.'],
['fong','Fong  /  Operations','“I told her to take them.”','He takes off his glasses. “Then the board turned red. The lawyer showed me a photograph and I let him put it in the report.”|He gives you two clocks with different ideas of what time it was. The relief car is coming back around.'],
['kai','Kai  /  Corrected timeline','For the first time, you let go.','The phone call didn’t send her through a red light. No one ran one.|Fong takes the unsigned back page out of his drawer. “My evidence. My pension. You’re my dispatcher tonight. Tell me where to take it.”']
],
case:['Six seconds','The lamp switched from green to red at 04:43:10 on the master clock. Which two entries establish whether Lan crossed before it changed?',[
['Camera calibration','The bridge camera ran six seconds fast against the master clock throughout this minute.','Subtract six seconds from every bridge frame.'],
['Photograph','At camera time 04:43:20 a red light is visible behind the car.','This shows the signal after the crossing.'],
['Witness','A clerk saw red reflected in an office window just before the blackout.','Which window, which signal and how long before?'],
['Bridge frame','The front wheels cross the signal line at camera time 04:43:13.','The front axle establishes the instant of entry.']
], [0,3],'04:43:13 minus six seconds is 04:43:07. She entered on green, three seconds before the change.'],
choice:'What do you ask Fong to do?',
options:[
['Tell Kit everything, off air','She gets to decide what happens to the tape.','Kit listens to your old phone call twice. “I’d eaten a whole tin of pineapple,” she says. “You sat by the bath with me all night.”'],
['Correct the verdict under oath','Put his signature on the missing page.','He signs with a ballpoint he has carried for twenty-two years. The clerk strikes a line through UNAUTHORISED.'],
['Stay at the desk beside you','Put the man who knows the old circuit back to work.','His first order sends a team to isolate the old relief car. His second is for two very strong cups of tea.']
]
},
{
place:'Wan Chai',zh:'灣仔',clock:'05:14',title:'Table for three',art:'east0',
scenes:[
['east0','Wan Chai  /  Johnston Road','A reservation for 05:45.','Under an awning, Kit finds a noodle shop that has served night drivers since before either of you was born. She gives the owner three names.|“All at once?” he asks, recognising them. Kit nods. He takes a chair down off a table.'],
['engine','East Depot  /  Wheel chamber','The wheel is running backwards.','From here you can see the whole ring of lights. It took a piece of the city with it in 2013. For twenty-two years it has been coasting. Now its last turn is playing out, one district at a time.|A relay clacks. A second set of numbers rolls into view.'],
['people','Mrs Yip  /  Lower deck','“I used to clean that room.”','“The engineers had a model tram. With the wheel under power they could send it across and back. There had to be a hand on a lever the whole time. I once had to stand there until my elbow went numb.”|Fong finds the rig in an old photograph. One lever in his booth. Its twin in a trackside box beside the cab window.'],
['noodles','Kit  /  Private line','“We always said we’d meet here.”','At the empty table Kit records the sounds of breakfast. A spoon in a glass. The slap of dough. A horse tip on the radio. Mum guesses the place before the second clink.|“I think,” Kit says, “we should find out where the other lever is.”'],
['engine','East Depot  /  Service drawing','A price for the crossing.','Someone has to hold one lever until the last wheel clears. Then that lever, and the person holding it, slip into the next turn. Twenty-two years.|Lan can step off and let the nine coast through. Or you can hold the lever in your dispatch room and let her drive.']
],
case:['The missing operator','Which two clauses explain why a single person working the crossing cannot ride through with the tram?',[
['Standing order','The dispatcher normally stays on shift until a relief officer signs in.','A staffing policy doesn’t explain the physical risk.'],
['Release rule','A live lever must stay pressed by hand through the passage of the rear axle. Let go early and the tram stops.','The operator must remain at the lever until the last axle.'],
['Wheel notes','As the rear axle clears, a lone live lever and whoever holds it disappear until the next turn in 2057.','The active station disappears at the very instant of release.'],
['Cab manual','Car 37 can coast the last few metres without a driver.','Coasting explains how riders can get through without Lan driving.']
],[1,2],'In a single-lever crossing, the person who sets the others free will miss the next twenty-two years.'],
choice:'Who do you tell about the price?',
options:[
['Tell Kit before anyone else','Give her the chance to argue with you.','“I don’t want a different missing person at the table every twenty-two years.” She tells you to stay by the radio. She has an idea.'],
['Release the test notes','Let the night clerk call the original engineers.','A retired engineer phones from a wet market. “Look on the back of the drawing,” she says. There’s a sketch of a divided circle.'],
['Ask the fitters for a third option','Authorise a search of the disused yard.','They find the wheel’s cast iron emergency brake. A chalk mark on its casing reads ONE USE.']
]
},
{
place:'Happy Valley',zh:'跑馬地',clock:'05:23',title:'The long way round',art:'east1',
scenes:[
['east1','Happy Valley  /  Racecourse','The same bend, twice.','In the abandoned grandstand a whole block of seats flashes white. Then the next. Then the first again. Lan is going round the loop and burning up the rails behind her.|Fong draws a finger round the edge of his teacup. “One shot at each section now.”'],
['crew','Field team  /  Stand C','An old emergency brake.','The fitters find a way to jam the wheel at the moment the car reaches you. It will tear the machine apart and destroy its memory. Nobody would have to stay at the lever.|It needs three teams prepared to lose their jobs for you. And the inquiry would lose its best witness.'],
['kit','Kit  /  Field recorder','“Two hands, Kai. Two.”','During Mum’s first circuit Kit recorded two clicks. The second came a fraction before the first stopped. In that instant, neither lever glowed.|If two people overlap their grip, perhaps the rear axle can clear without carrying either of them away.'],
['engine','Fong  /  Operations','A matter of fractions.','“Anyone here remember a school relay? You both have the baton for a step. Then the first runner lets go.”|The fitter chalks out four trial timings. Lan leans out. The trackside lever is just within reach of her cab. Two of them belong to the same part of the turn. Find the overlap.'],
['east1','Timing desk  /  Stand C','Three voices to count it in.','Kit can relay the click without delay. The inquiry desk can certify the clock. The fitters can connect both levers. Leave any one out and the timing is guesswork.|Your mother asks if you ever learned to drive. “Sort of,” you say.']
],
case:['A shared second','The rear axle will clear at 6.5 seconds. Which two intervals cover that instant together, one on each side?',[
['Lan · trial A','From 5.3 seconds until 6.7 seconds.','This grip is still active at 6.5.'],
['Kai · trial A','From 4.0 seconds until 6.4 seconds.','A tenth too early.'],
['Lan · trial B','From 6.6 seconds until 7.8 seconds.','A tenth too late.'],
['Kai · trial B','From 6.3 seconds until 7.2 seconds.','This grip starts two tenths before the axle clears.']
],[0,3],'The two grips overlap from 6.3 to 6.7. For four tenths of a second the wheel would have two operators. At the instant of clearance, neither would be alone.'],
choice:'Which part of the rescue do you rehearse?',
options:[
['Practise the count with Kit','Make her the voice you both follow.','Kit times it to three taps on a saucer. Mum knows the rhythm. It used to mean that dinner was ready.'],
['Calibrate the inquiry clock','Get a certified record of the overlap.','The clerk opens the old time service to both radios. For the first time the same second ticks over in two different years.'],
['Drill the emergency brake team','Put more hands at the wheel.','The fitters lean on the iron bar. Rust gives way in a single red flake, thin as a tram ticket.']
]
},
{
place:'North Point',zh:'北角',clock:'05:32',title:'Her side of the glass',art:'east2',
scenes:[
['east2','North Point  /  Market street','Two green trams. Both numbered 37.','At North Point, half the street sees your mother glide between the fish stalls. The rest see her going the other way.|One car carries ten lives. The other is the last lap of an old electrical echo. The echo will happily take the crossing if you give it the chance.'],
['hands','Kit  /  Platform edge','“She put her hand against mine.”','“I couldn’t feel it, Kai. She’s got the scar on her thumb from opening that tin. I thought I’d made that bit up.”|There is a long silence. “She’s younger than I remember.”'],
['lan','Lan  /  Cab channel','“I’ve missed your entire life.”','“Tell me one thing that would bore anyone else.”|You tell her about the washing machine, how you prop one corner up with a folded beer mat. She has a better solution. She spends a whole street explaining it. You listen as if your life depends on it.'],
['tickets','Fong  /  Load desk','A nameplate proves nothing.','The replacement signs all came from one print run. A painted number can lie. A spring under ten human beings is less easily fooled.|The scale is calibrated in marks. The old watchman taught you to read it before they gave you a radio.'],
['kit','Kit  /  Mobile desk','The last call before the gate.','You mark the heavier car. The other one peels away into a street with no name.|“Pick up the phone,” Kit says. “Whoever you ask now will be with you at the end.”']
],
case:['The double','Which two readings identify the occupied car from its load, even if neither radio can be trusted?',[
['Voice return','The western cab repeats the last eight words of your call, complete with background noise.','An echo can do this too.'],
['Scale card','Ten people add 5–9 marks to a car’s empty weight. The two cars weigh the same when empty.','A difference in this band would account for all ten.'],
['Axle scales','The eastbound car reads 103 marks. The westbound car reads 96. Both scales were zeroed together.','The eastbound car is seven marks heavier.'],
['Headlight test','West flashes twice. East is steady. Both lamps draw the same current when lit.','A lamp can tell you a direction, not how much the car weighs.']
],[1,2],'Seven extra marks put the ten people on the eastbound car. The westbound car is an empty reflection.'],
choice:'Who gets your last free channel?',
options:[
['Kit, out on the platform','Ask her to keep calling, whatever happens.','She sets her recorder on the concrete. You can hear her take her shoes off so that she can run.'],
['The inquiry desk','Send a final copy of the evidence to the clerk.','A second recorder starts in a room across town. Someone there opens a window. You hear the same bird twice.'],
['The depot fitters','Invite the foreman to take charge of the crossing.','He whistles into his radio. All down the line, people in orange coats step out of doorways.']
]
},
{
place:'East Depot',zh:'東車廠',clock:'05:39',title:'The last inch',art:'east3',
scenes:[
['east3','East Depot  /  Outer yard','Four minutes of sky.','The depot roof goes from black to blue. A line of people stands outside in slippers and raincoats. A man in thick glasses carries nine lamps in a biscuit tin.|Your three yard crews are still on the rails. Clear them in parallel and the gate is yours.'],
['crew','East Depot  /  Approach','“They can see us.”','Someone aboard starts calling out the names on the other side of the glass. One name gets no reply. Then an old man puts down a tin and raises both hands.|The wheel drops into its final turn. You tune the last channel.'],
['lan','Lan  /  Private channel','“I’m asking you as your mother.”','“Don’t spend your whole life coming to look for me.”|She tells Mrs Yip where the brake is. Then she waits. It occurs to you that in twenty-two years you have never once imagined her afraid.'],
['kai','Kai  /  Dispatch','One empty rail.','The wheels on your board stop turning one by one. Every route you drew tonight leaves a line of light behind it. From above, the city must look like a hand cupped around a flame.|The crossing will only open for the eastbound car. Bring it to Yard.'],
['hands','East Depot  /  05:42:50','You can see her face.','Lan has her hand on one lever. You have your hand on the other. Kit’s voice in your ear is very steady.|“It’s twenty-two years whichever end you stand at. You both understand that?”|You say yes. So does your mother.']
],
case:['The last interlock','The gate counts down from second 10 to zero. It takes the car three seconds to cross. Choose one track plan and one gate contact for release at 4 and clearance at 1.',[
['Track · plan A','Eastbound track clear from countdown 5 through 0.','The full interval from 4 down to 1 is clear.'],
['Test contact','Gate held only from countdown 7 through 2.','It opens its contact before the last axle clears.'],
['Track · plan B','Eastbound track clear from countdown 3 through 0.','The track opens one second too late to start at 4.'],
['Service contact','Gate held from countdown 4 through 0.','It holds through the whole crossing.']
],[0,3],'Track clear at five. Gate live at four. Last axle clear at one. Your decision will reach both levers together.']
}
];

window.FINALS = [
 ['Let Lan hold the gate','Her nine passengers cross. She stays at the trackside lever until 2057.'],
 ['Take her place','Everyone aboard comes home. You give up the next twenty-two years.'],
 ['Break the wheel','Bring everyone through. Lose the original data. The fitters risk dismissal.'],
 ['Share the release','Use the four-tenths overlap. Keep the wheel and try to bring everyone home.']
];
// Each ending contains a crossing shot and an epilogue.
window.ENDINGS=[
 ['The empty chair','alone','“Save me the one by the window.”','She steps out onto the iron platform. Mrs Yip lets the tram roll the last few feet. Nine people walk out into a morning twenty-two years too late.|In the switch box you see your mother lean towards you to say one more thing. The room is empty before her lips move.',
 'noodles','05:45  /  Johnston Road','You pay for three bowls.','The inquiry accepts the nine as survivors. The question of who authorised the journey is left open. Kit puts the last bowl in front of the empty chair.|Every year after that, the owner saves the window table for three. In 2056 you start going there early.'],
 ['The driver’s name','alone','“Tell them I was on time.”','She tells Mrs Yip to mind the step. While nine people blink in the early sun, Lan holds the trackside lever and disappears with it. The inspector takes off his cap.|Kit gets the clerk to play the full tape before anyone can issue a statement.',
 'east0','20 August 2057  /  First service','The announcement uses her name.','The inquiry cleared Lan and made the city keep the little switch house standing. At 05:43 a woman in an old uniform steps out of it. She looks from you to Kit and back again.|“My goodness,” she says. “You’re both older than I am.” She makes you show her how to pay for the tram.'],
 ['The next turn','kai','“I’ll take the watch.”','You press down hard. Lan bangs on the cab glass. All ten make the crossing. Kit runs towards you in her bare feet and hangs in the air like a photograph.|The rain goes up. The light goes white. The second hand takes one step.',
 'future','20 August 2057  /  Unknown street','You are still thirty-five.','There is a park where your booth used to be. You look up at a tram passing through the tops of the trees. Your keys, your pass, the money in your pocket are useless.|A woman at the noodle counter recognizes your surname. She takes out a fat packet of letters. On the top one Mum has written, “Read these in order.”'],
 ['The answering service','hands','“Don’t hang up, Kit.”','You take the lever. The tram comes through. Your sister never lets go of the microphone. As the city dissolves you hear her say, “I’ll find the other end.”|For you, she hardly pauses between words.',
 'future','20 August 2057  /  Live radio','“There you are.”','Kit has opened her radio programme with your name every morning for twenty-two years. Her voice has worn smooth at the edges. Her laugh is exactly the same.|She gives you directions to a new address. Mum has left a beer mat under the corner of the washing machine, to make it feel like home.'],
 ['A debt in iron','crew','The whole depot shudders.','Three teams throw their weight against the old brake. The wheel breaks in its housing. Lan comes through with all nine passengers. Your hand is still in your own time.|Behind you the memory drum turns to powder. The foreman puts his keys on your desk.',
 'umbrella','Six weeks later  /  Inquest','Nobody loses another year.','The families fill the hearing room. Without the drum or enough independent records, the authority calls it deliberate destruction. The fitters lose their posts. Fong goes with them.|You and Mum start a little repair shop with the crew. Above the door you hang the bent bar that brought her home.'],
 ['Ordinary heroes','crew','A terrible sound, then birds.','The brake holds. The iron wheel fractures along its oldest seam. For a moment everything in the yard is red with rust. Then the front door of Thirty-Seven rattles open.|Ten people step down. The crew stands in a line, waiting to be dismissed.',
 'family','Three months later  /  East Depot','The inquiry has a second copy.','The original drum is dust. Your independent records outlast it. The tribunal finds the crew acted to save ten lives. They get their jobs back, plus an argument about overtime.|Lan goes back to driving one morning a week. She has a rule about the front seats upstairs. The fitters get first refusal.'],
 ['Table for three','family','At six point three, both hands are down.','Kit taps a saucer. Once. Twice. The two levers glow together. On the third tap the light goes out of both. The tram rolls on. Your mother lets go of the trackside handle and collapses into the cab.|You reach her just as she reaches you.',
 'noodles','05:45  /  Johnston Road','For a while, nobody knows what to say.','The night clerk has the whole record. All ten names will go on it. The fitters are singing into the radio on the walk home.|Mum looks at her two grown children. She moves Kit’s bowl away from the edge of the table, as if she were seven. Then she does the same to yours.']
];
