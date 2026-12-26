// Night Signal · The people on the last tram
// Each reply earns Locals, Proof or Crew. follow ties the reply to the next shift.
// legacyOrder is the previous card index at each new position, for older saves.
window.STORY = [
  {
    "place": "Western Market",
    "zh": "西港城",
    "clock": "11:36 pm",
    "title": "Twelve egg tarts",
    "art": "west0",
    "scenes": [
      [
        "n10",
        "Kai Lau · Route 37",
        "“Can you take twelve more?”",
        "It’s nearly midnight. Mr Fong, the tailor, is the only person at the stop.|“Twelve more what?” you ask.|He lifts the lid of a pink box."
      ],
      [
        "n11",
        "Western Market · Back door",
        "“One for each of the cleaners.”",
        "“They get on at Bank. Give them these for me. I had a good day at the shop.”|You work alone. People ask you to deliver all sorts of things. Once, a set of false teeth.|“I could eat one of those tarts,” you mutter as Fong steps away. The radio crackles."
      ],
      [
        "n12",
        "Bank stop · 11:58 pm",
        "Nobody’s here.",
        "The depot puts a call through. “Kai, it’s May. Can you wait? We’re still upstairs.”|May runs the bank’s cleaning crew. You used to take them home. You thought they’d moved to a different building.|A bell rings behind you.|“Sorry, May. That tram’s going back to the depot empty. It can’t take passengers, and I’m blocking the track.”"
      ],
      [
        "n13",
        "Six minutes later",
        "There they are.",
        "Traffic has barely moved. You catch a glimpse of May and four others waving at the stop. The rest are just behind them.|Rain blurs the mirror. You can’t back up, but you can check who made it to the stop. You ask the clerk at Bank for the times."
      ],
      [
        "day1",
        "Next day · The afternoon shift",
        "“We walk home now.”",
        "May gets on for work. You’ve kept the box in the depot fridge. She lifts the lid and counts.|“All twelve? You had these in the cab for an hour and didn’t eat one?”|“I thought about it,” you say. “Twelve times.”"
      ]
    ],
    "case": [
      "The missed ride",
      "Which two times show how late the cleaners were for the last tram at Bank?",
      [
        [
          "Bakery receipt",
          "Fong bought twelve tarts at 11:30 pm.",
          "That tells you when he bought them."
        ],
        [
          "Tram log",
          "The last tram left Bank at 11:58 pm.",
          "That’s when the doors shut."
        ],
        [
          "Work hours",
          "The cleaners finish at midnight. It takes time to get downstairs.",
          "They still have to walk to the stop."
        ],
        [
          "Street camera",
          "The cleaners reached the tram stop at 12:04 am.",
          "That’s when May got to the rails."
        ]
      ],
      [
        1,
        3
      ],
      "The cleaners got there six minutes after the last tram left."
    ],
    "choice": "Who do you tell about the missed ride?",
    "options": [
      [
        "Tell the baker",
        "“Twelve customers walk past your shop after midnight.”",
        "“Then I’ll stay open till a quarter past twelve,” the baker says. By the time you leave, May’s talked him into putting two chairs outside.",
        "tea"
      ],
      [
        "Tell the stop clerk",
        "“Can you write down when they got there?”",
        "You copy the camera time next to your departure time. The clerk taps the page. “Keep those together. You’ll need both if you make a complaint.”",
        "note"
      ],
      [
        "Tell the drivers",
        "“Keep an eye out for the blue shirts.”",
        "A driver looks up from his tea. “May used to wake me at my stop when I rode home after work. I owe her a lift.”",
        "staff"
      ]
    ],
    "legacyOrder": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "place": "Sheung Wan",
    "zh": "上環",
    "clock": "10:40 pm",
    "title": "Three grooms",
    "art": "west1",
    "scenes": [
      [
        "n20",
        "A few nights later · Sheung Wan",
        "Mr Fong’s getting married.",
        "So the woman at the fruit stall tells you. Fong gets on in a white suit with a red flower. The young man next to him is dressed exactly the same.|“Who’s the lucky lady?” you ask.|“Depends which one turns up.”|Fong drops five parcels of suits at your feet. “Mind if we put these somewhere?”"
      ],
      [
        "n21",
        "Outside the arcade",
        "They get off one stop too soon.",
        "The light turns red. The two men sit on the kerb. A third man in white comes running up.|“It’s the next stop!”|All three pile back on. Fong looks at the fare box. “You’re not charging me again, are you?”|On the radio, Kit, the local presenter, is asking where the grooms have gone."
      ],
      [
        "n22",
        "Kit’s late show · On the radio",
        "“We’ve got the brides.”",
        "“Could the three gentlemen in white please get off at the banquet hall? The camera crew is charging by the hour.”|You drop them there. Through the open doors you see all three walking down the aisle. Then somebody shouts, “Again! And smile this time, Mr Fong.”|A man with a camera shows you both takes. “Spot anything different?”"
      ],
      [
        "n23",
        "Last trip past the shop",
        "“You know anyone who can play a waiter?”",
        "Fong is back at his shop when you pass on the return trip. He makes suits for film crews. Now he finds them extras too.|“That wedding advert,” he says. “The boys reckon I owe them for two jobs. Have a look.”"
      ],
      [
        "day2",
        "Next day · At the tailor’s stop",
        "“I’d have told you if I was getting married.”",
        "“You’d be a guest,” Fong says. “I’d even lend you a suit.”|The fruit seller is outside with a bag of oranges. She wants to know whether she’s missed the wedding."
      ]
    ],
    "case": [
      "Two weddings?",
      "The men get paid once per job. Which two slips show they filmed the same job twice?",
      [
        [
          "First slip",
          "Job 81. Banquet hall. Take one.",
          "The job number is 81."
        ],
        [
          "Suit hire",
          "Three white suits, all the same size.",
          "A suit can be used on more than one job."
        ],
        [
          "Second slip",
          "Job 81. Banquet hall. Take two.",
          "The second take has the same job number."
        ],
        [
          "Driver’s note",
          "Fong asked for a lift home at eleven.",
          "A lift home tells you nothing about the booking."
        ]
      ],
      [
        0,
        2
      ],
      "Two takes of the same advert. Fong owes each man one fee."
    ],
    "choice": "What do you say at the stop?",
    "options": [
      [
        "Put the rumour to rest",
        "“Keep the oranges. It was a wedding advert.”",
        "“Good,” says the fruit seller. “I was going to wrap up the toaster he gave me and give it straight back.” By lunch, half the market wants a job in the movies.",
        "oranges"
      ],
      [
        "Ask for a spare slip",
        "“Show me how you keep track of the extras.”",
        "Fong hands you a blank page from his book. One column for names, one for hours and one for pay. You fold it into your notebook.",
        "ledger"
      ],
      [
        "Send him some recruits",
        "“The mechanics fancy a bit of film work.”",
        "Two mechanics try out after lunch. One wants to be a doctor. The other asks if he can play a dead man so he can lie down.",
        "audition"
      ]
    ],
    "follow": [
      4,
      [
        "A paper bag changes hands. “From the baker,” Fong says. “He sold out before May could even sit down.”",
        "The clerk who checked the camera for you leans out of her booth. “Did anybody get the wedding on film?”",
        "A driver leans out of his cab. “Took four of May’s lot home in the van last night.”"
      ]
    ],
    "legacyOrder": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "place": "Central",
    "zh": "中環",
    "clock": "10:15 pm",
    "title": "The yellow daisy",
    "art": "west2",
    "scenes": [
      [
        "n30",
        "Central · Upstairs, front row",
        "The same umbrella. Again.",
        "Kit brings a black umbrella down from the top deck. That’s the third time this week you’ve found it in the front seat.|“Want me to mention it on the show?” she asks.|“Just the umbrella and the route number. Let’s see who calls.”|You pull out the tags for everything left upstairs this week."
      ],
      [
        "n31",
        "Outside the cinema",
        "Mr Ho has flowers behind his back.",
        "There’s your umbrella man in his flat cap. He once chased you two stops to pay the ten cents he owed you. How does a man like that keep losing things?|Tonight he waves you on. Kit calls from the studio. “A lady heard me mention the umbrella. She wants a quiet word. Ring me back on the private line.”"
      ],
      [
        "n32",
        "Off the air · A private call",
        "“Please leave it on the seat.”",
        "“A yellow flower on the handle means we’re going out tonight,” the caller says. “Just the umbrella means he’s working late.”|You look. A small yellow daisy, tied on with blue ribbon.|You put it back upstairs. A woman gets on at the next stop."
      ],
      [
        "n33",
        "Cinema stop · After the show",
        "One umbrella, two tickets.",
        "On the return trip you spot Mr Ho and a woman sharing it outside the cinema. She’s the woman who got on earlier. She sells tickets at the cinema.|She waves to you. He pretends he hasn’t seen you.|At the depot you find a little tape and a note from Kit. “Got a question for you. Sorry about the tape. My recorder ate it.”"
      ],
      [
        "day3",
        "Next day · The front seat",
        "“You could just phone him.”",
        "“We do,” says the lady from the cinema. “Every day. This is more fun.”|She lets you tell the story as long as nobody can work out who they are. Your whole top deck is dying to know."
      ]
    ],
    "case": [
      "Keep it private",
      "Kit wants to tell the story on air. Which two details explain the trick without giving the couple or the meeting place away?",
      [
        [
          "The umbrella",
          "Someone keeps leaving a black umbrella on purpose.",
          "That’s the running joke."
        ],
        [
          "The flower",
          "A yellow daisy means the date is on.",
          "That explains the trick without saying who uses it."
        ],
        [
          "The date",
          "The cinema where they meet and which cashier is on duty.",
          "That identifies the woman and the place."
        ],
        [
          "The owner",
          "A man in a flat cap who works alone at the corner shop on this street.",
          "That gives him away."
        ]
      ],
      [
        0,
        1
      ],
      "You can tell people about the umbrella and the flower. Leave out the names and the cinema."
    ],
    "choice": "What do you do with the story?",
    "options": [
      [
        "Give Kit the funny bit",
        "“A man leaves an umbrella on purpose. A daisy means he’s free tonight.”",
        "Kit gets six calls that night about things people leave behind on purpose. One is about a live crab. She saves that one for Friday.",
        "studio"
      ],
      [
        "Fix the lost property book",
        "“It’s a message. Nobody lost anything.”",
        "The clerk crosses out three entries. “Right,” she says. “What shall I do with the other forty-seven black umbrellas?”",
        "lost"
      ],
      [
        "Tell the other drivers",
        "“Leave the one with the flower upstairs.”",
        "For a week the drivers check every umbrella for flowers. The man who does the morning run starts bringing a little water for the daisy.",
        "daisy"
      ]
    ],
    "follow": [
      0,
      [
        "Kit’s still looking for a story. “Your fruit seller promised me a wedding. Look how that turned out.”",
        "You turn over the spare slip Fong gave you and write “black umbrella” on the back. Then you underline it twice.",
        "Kit says the mechanic who wanted to play a corpse got the job. “They had to wake him up between takes.”"
      ]
    ],
    "legacyOrder": [
      1,
      3,
      2,
      0
    ]
  },
  {
    "place": "Admiralty",
    "zh": "金鐘",
    "clock": "11:12 pm",
    "title": "The front seat",
    "art": "west3",
    "scenes": [
      [
        "n40",
        "Admiralty · Under the footbridge",
        "“Can you get me to Wan Chai by half past?”",
        "A woman in a navy jacket has given up waiting for her car. The street is jammed. The tracks are clear.|“I can if you get on.”|Her phone’s dead. She borrows the cab phone and sits right behind you."
      ],
      [
        "n41",
        "Eleven minutes to go",
        "“How many after eleven?”",
        "“Five? We can’t keep running a tram for five people.” She listens. “Start counting on Monday. I’ll take one proposal to the board on Friday morning.”|A red work tram rolls across your path. The lights on your signal panel flicker. You need to know which track it’s taking."
      ],
      [
        "n42",
        "Control room · Traffic update",
        "“Red car’s turning left. Let it pass.”",
        "Behind you, the woman says, “Yes, the last trip on 37. Twenty fares a night just to cover the cost. We need people who’ll come back tomorrow.”|She hands back the phone. You see her staff pass. Lan Cheng, head of the tram company.|That’s your trip she’s talking about."
      ],
      [
        "n43",
        "Wan Chai · 11:28 pm",
        "“Two minutes to spare.”",
        "Two men in suits hurry over. You tell Lan about the cleaners.|“Then why aren’t they on your tram?”|“They get there six minutes after I leave.”|One of the men holds a restaurant door open for her. “Find out why,” she says.|On the way back, you’ve got that red work tram to watch for again."
      ],
      [
        "day4",
        "Next day · The lunch crowd",
        "“Are we losing our tram?”",
        "A passenger wants to know if the whole line is closing. Another swears they’re pulling up the tracks.|Kit is in the front seat with her microphone switched off. “Tell me exactly what you know.”"
      ]
    ],
    "case": [
      "What did she say?",
      "Kit wants to get tonight’s news right. Which two claims can she back up with what you actually heard?",
      [
        [
          "Street talk",
          "Workers are about to pull up the tracks.",
          "A passenger said that. Lan never mentioned the tracks."
        ],
        [
          "Decision",
          "Friday is the last day trams will run on this line.",
          "The board meets on Friday. It hasn’t made a decision yet."
        ],
        [
          "Trip",
          "The company is considering cutting one late departure.",
          "She named one trip."
        ],
        [
          "Cost",
          "Nineteen paying passengers would still leave the trip short.",
          "It costs the equivalent of twenty fares to run."
        ]
      ],
      [
        2,
        3
      ],
      "Only the last trip is at risk. Lan needs to see twenty paying passengers a night."
    ],
    "choice": "Who hears it from you first?",
    "options": [
      [
        "Tell the people on board",
        "“Only the last trip. We need twenty fares.”",
        "A cook puts his hand up. “I’ve got three people in the kitchen who’d take it on Fridays and Saturdays. Will that help?”",
        "cook"
      ],
      [
        "Ask for the count in writing",
        "“Can I see which nights they checked?”",
        "You copy the figures from the clerk’s sheets. Four on Monday. Six on Tuesday. Five on Wednesday.",
        "note"
      ],
      [
        "Warn the night crew",
        "“Lan’s counting heads from Monday.”",
        "A mechanic points to the staff van. “I can take four of May’s lot when I’m going their way. What do we do about the other eight?”",
        "van"
      ]
    ],
    "follow": [
      4,
      [
        "“No names,” she adds. “Same deal as the umbrella.”",
        "You turn to the page after “umbrella, returned”. You wrote down every word Lan said.",
        "A driver leans in through your window. “Found another one. Does a red rose mean anything?”"
      ]
    ],
    "legacyOrder": [
      1,
      3,
      0,
      2
    ]
  },
  {
    "place": "Wan Chai",
    "zh": "灣仔",
    "clock": "11:34 pm",
    "title": "A full house",
    "art": "east0",
    "scenes": [
      [
        "n50",
        "Monday night · The official count",
        "For once, there’s a queue.",
        "Last Monday you could have put all four passengers in a taxi. Tonight the queue runs round the corner. A man in a burgundy jacket waves at you.|He’s carrying a white suit. You recognise the red flower. He’s one of Fong’s grooms.|He waves you over. “Someone’s mixed up our things at the back. Can you help?”"
      ],
      [
        "n51",
        "On the lower deck",
        "“What are we meant to do?”",
        "“Sit here. Look tired. Get off at the end.”|“What if I really am tired?”|“Then you’re very good at this.”|The men laugh. The depot calls for your passenger count. You turn the dial until you can hear the clerk."
      ],
      [
        "n52",
        "At the last stop",
        "“Twenty-three fares, Kai. Well done.”",
        "The clerk hangs up. Through the window you see Fong. He hands the man in burgundy a yellow envelope. The man opens it, counts the cash and gives Fong a thumbs-up.|You park the tram and walk back to Fong’s. He’s sorting through a drawer full of tags. “Give me a hand. Then I’ll show you where the money went.”"
      ],
      [
        "n53",
        "Fong’s tailor shop",
        "“I hired a few people.”",
        "“How many?”|“Eighteen.”|You sit down on a pile of trousers. He moves you off it. “Those are finished.”|Fong shows you his pay book. “I heard they might cancel it. If the tram goes, the cleaners will be walking home for good. I thought one good night might buy us a week.”"
      ],
      [
        "day5",
        "Tuesday · Over breakfast",
        "“Can I get paid for the trip home?”",
        "The man in burgundy wants his return fare. Fong tells him the job ended when he got off.|You’ve just told Lan about the actors. “The money’s real,” she said. “How many will be back tomorrow?”|“Five. Unless we get the cleaners back.”|“They used to catch it, Kai. What changed?”"
      ]
    ],
    "case": [
      "How many regular fares?",
      "Which two records let you work out how many riders were there for a lift, not a job?",
      [
        [
          "Box of tarts",
          "Twelve cleaners usually finish together.",
          "They missed this trip."
        ],
        [
          "Fare total",
          "Twenty-three people paid when they got off.",
          "That includes everyone Fong hired."
        ],
        [
          "Fong’s pay book",
          "Eighteen people rode that trip for cash. Fong paid their fares too.",
          "These eighteen were only there for the job."
        ],
        [
          "Shop receipt",
          "Fong hired three men for a wedding advert last week.",
          "Different job, different night."
        ]
      ],
      [
        1,
        2
      ],
      "Only five people paid their own way. The other eighteen were working for Fong."
    ],
    "choice": "Who else should know?",
    "options": [
      [
        "Tell May why he did it",
        "“He paid for those seats to keep your ride home.”",
        "May gets the cleaners to sign a card for Fong. Inside it says, “Next time, spend it on taxis.”",
        "card"
      ],
      [
        "Give the clerk the figures",
        "“All twenty-three paid. Can we show how many were working for Fong?”",
        "The clerk keeps the total. Beside it she writes “18 hired, 5 regulars”. Fong signs at the bottom. “Most expensive autograph I’ve ever given.”",
        "signed"
      ],
      [
        "Tell the mechanics",
        "“We’re still down to five tomorrow. What changed for the cleaners?”",
        "They remember a change to the night shift a few months ago. They’ll go through their old work orders before you come in.",
        "files"
      ]
    ],
    "follow": [
      0,
      [
        "You look for the cook, then remember. His lot only need a lift on Fridays and Saturdays.",
        "You check the figures you copied. Last Monday, four. Tonight you’ve already counted twice that.",
        "The staff van goes by. The driver points at the queue and gives you a thumbs-up."
      ]
    ],
    "legacyOrder": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "place": "Happy Valley",
    "zh": "跑馬地",
    "clock": "11:20 pm",
    "title": "Ten minutes",
    "art": "east1",
    "scenes": [
      [
        "n60",
        "Tuesday night · Racecourse loop",
        "You used to like this stretch.",
        "The stands are empty. No one asks for directions. You can drive the whole bend without hearing your own name.|Then the radio comes on. “Kai, it’s Bo at the garage. When did you last have a look at the timetable you gave us?”"
      ],
      [
        "n61",
        "Happy Valley · The old workshop",
        "“Which timetable?”",
        "Before you drove 37, you worked underneath it. You fixed the doors, checked the brakes and filled in when the driver was off.|Bo has found the work order from the week the last tram started coming in early. Just as he starts to read it, the line cuts out."
      ],
      [
        "n62",
        "Bo · On the garage radio",
        "“You asked for ten minutes.”",
        "You remember now. Two trams had to share one wash bay. Every night your crew stayed late. You asked the office for ten more minutes to get the work done.|“I’ve put their reply in the bottom drawer of your old bench,” Bo says."
      ],
      [
        "n63",
        "After work · The bottom drawer",
        "That’s your signature.",
        "The office moved the last trip ten minutes earlier. You signed the new sheet. You checked the time the tram got back to the garage. You never checked the other side of the page.|There’s a list of stops on the back. Halfway down is Bank."
      ],
      [
        "day6",
        "Wednesday · Your repair shop",
        "“Nice work, Kai.”",
        "You say it to a broken radio. Between shifts you fix radios for the neighbours. You’re good at finding out what went wrong after someone else has had a go.|May is coming by to collect a little blue set. You owe her an explanation."
      ]
    ],
    "case": [
      "Before and after",
      "May gets to Bank at 12:04 am. Which two entries prove your change cost her the ride home?",
      [
        [
          "Current timetable",
          "Last tram at Bank, 11:58 pm.",
          "It now leaves six minutes before she gets there."
        ],
        [
          "Bo’s timesheet",
          "Bo finished work at 1:00 am on Friday.",
          "Bo works at the garage, away from Bank."
        ],
        [
          "Your request",
          "The garage needs ten more minutes.",
          "This doesn’t say how the office found them."
        ],
        [
          "Old timetable",
          "Last tram at Bank, 12:08 am.",
          "The old tram left four minutes after May arrived."
        ]
      ],
      [
        0,
        3
      ],
      "May used to have four minutes to get on. Now she misses the tram by six."
    ],
    "choice": "Who gets the full story first?",
    "options": [
      [
        "Tell May yourself",
        "“I signed it. I didn’t check your stop.”",
        "May turns on the blue radio. It works. “Good. Now fix the other thing.” She leaves the radio on your counter so you’ll have to see her again.",
        "workshop"
      ],
      [
        "Give Lan the old sheet",
        "“Look at Bank on the back. That was my mistake.”",
        "You send her both sides. She calls back. “I’ve got the original here. I signed it too.”",
        "note"
      ],
      [
        "Go back to your old bench",
        "“We saved ten minutes. Who lost them?”",
        "Bo puts the wash schedule on the wall. Three people grab pencils. For once, everyone agrees to leave the timetable alone until you’ve talked to the passengers.",
        "roster"
      ]
    ],
    "follow": [
      1,
      [
        "“By the way,” Bo says, “did May really send the tailor a thank-you card asking for taxis?”",
        "“Saw the count Fong signed,” Bo says. “Eighteen extras. What was he making, a war film?”",
        "“You asked us to go through the old files,” Bo says. “Guess whose name turned up.”"
      ]
    ],
    "legacyOrder": [
      2,
      3,
      1,
      0
    ]
  },
  {
    "place": "North Point",
    "zh": "北角",
    "clock": "10:55 pm",
    "title": "The second hose",
    "art": "east2",
    "scenes": [
      [
        "n70",
        "Wednesday night · Market break",
        "May has a question.",
        "May and her crew are eating noodles before their last job at Bank. You tell them how you got 37 back to the garage ten minutes earlier just to wash it.|May puts down her chopsticks. “You know how long it takes to wash one tram. How long does it take to wash two?”"
      ],
      [
        "n71",
        "Back in the cab",
        "“How many hoses have you got?”",
        "You’re on the phone with May. “We clean two floors at once,” she says.|“We’ve only got one wash bay.”|“Kai, we clean your garage on Sundays. Have a look behind the old paint shop.”|You reach for the cab phone. You still know the garage number by heart."
      ],
      [
        "n72",
        "Bo · Behind the paint shop",
        "“Well, I’ll be.”",
        "There’s a second wash bay behind the shutter. Bo moves a stack of spare seats. “The tap works. Drain’s a bit slow. I need a hand putting the hose back on.”|“Wash both at once and you can leave Bank ten minutes later. I can borrow two people for a test. For every night? I’d need a second team.”"
      ],
      [
        "n73",
        "Bank · Just after midnight",
        "You time the walk.",
        "You leave 37 with the relief driver and meet May outside the bank. You start your watch. A full minute goes by before the light changes.|“We usually reach the stop at 12:04,” she says. “Allow two minutes to get everyone on. Some of us have bad knees.”"
      ],
      [
        "day7",
        "Thursday · The morning run",
        "One chance to try it.",
        "Lan agrees to a test tonight. “Leave Bank at 12:08. Let’s see if you can get both trams washed in time.”|“I’m coming too,” she adds. “And Kai? Tell the tailor he can come for free. On his own.”"
      ]
    ],
    "case": [
      "Will they make it?",
      "Suppose May arrives a minute later than usual, at 12:05 am. Which two facts tell you if everyone can catch the latest tram Bo can allow?",
      [
        [
          "Garage limit",
          "With two wash bays you can leave up to ten minutes after 11:58 pm.",
          "Ten minutes after 11:58 pm is 12:08 am."
        ],
        [
          "Street lights",
          "The road lights get dimmer after 12:15 am.",
          "The tram has its own lights."
        ],
        [
          "Boarding time",
          "The whole crew needs two minutes to board once May gets there.",
          "If May arrives at 12:05, the doors can close at 12:07."
        ],
        [
          "Old booking",
          "The last tram used to stop at Bank at 12:08.",
          "That was the old timetable. Bo has to fit in two washes now."
        ]
      ],
      [
        0,
        2
      ],
      "Yes. Even at 12:05, they’ll all be on by 12:07. Bo can give you until 12:08."
    ],
    "choice": "How do you get ready for tonight?",
    "options": [
      [
        "Ask the lunch crowd",
        "“Tell anyone who works late. Bank at 12:08.”",
        "By the time you finish lunch the news has gone round the wet market twice. Someone’s added free beer. You make a second trip round the tables to correct that.",
        "tea"
      ],
      [
        "Get the test on paper",
        "“Put the new time up at every stop.”",
        "The clerk puts a yellow notice up at Bank. There’s a space at the bottom for anyone who works late to leave a phone number.",
        "notice"
      ],
      [
        "Ask the crew to try both bays",
        "“Can you show Lan how the wash will work?”",
        "Bo marks two parking spots in chalk. You find a spare pair of boots for Lan. “Tell her she’s on the left hose,” he says.",
        "boots"
      ]
    ],
    "follow": [
      0,
      [
        "“Picked up my radio on the way here,” she says. “How’s the other job going?”",
        "“Lan phoned me,” May says. “She told me about the two signatures.”",
        "You get the wash schedule out of your pocket. Bo’s crew have covered it in pencil marks."
      ]
    ],
    "legacyOrder": [
      3,
      2,
      1,
      0
    ]
  },
  {
    "place": "East Depot",
    "zh": "東車廠",
    "clock": "12:08 am",
    "title": "Who’s counting?",
    "art": "east3",
    "scenes": [
      [
        "n80",
        "Bank · Friday, 12:08 am",
        "All twelve.",
        "May counts her crew twice. Your five regulars are on board. Lan reaches for her purse.|“Staff ride free,” you tell her.|“Pity. I was hoping to help with the count.”|Your regulars move up to make room. They’ve left their things on the back seat."
      ],
      [
        "n81",
        "On the way to East Depot",
        "“What would you do without this tram?”",
        "“Walk,” says May. “Forty minutes. Or split the cost of four taxis.”|Lan offers her a seat. May stays on her feet. By the next stop they’re comparing shoes.|Kit’s late show is on. Someone wants to buy tickets for three people."
      ],
      [
        "n82",
        "Kit’s late show · A call from the bakery",
        "“What if we bought the whole month?”",
        "“Three of my lot start at half past twelve, just round the corner from the depot. They could get on at Bank.”|“I’ll buy three monthly passes if you get there by 12:25. I need a signed arrival time and Bo’s word you can do it every night.”"
      ],
      [
        "n83",
        "East Depot · After the test",
        "Fong’s waiting in the office.",
        "“Didn’t fancy the free ride?” you ask.|“Last time I tried to help you, it cost me eighteen fares.”|You got in at 12:21. Bo needs a hand hooking up both hoses before the crew can start. Lan lays out the fare sheet. “Leave the baker out for a minute. How many did we have tonight?”"
      ],
      [
        "day8",
        "Friday morning · 8:30 am",
        "“I can take one idea to the board.”",
        "“We meet at nine,” Lan says. “If we want the passes, the baker has to sign here before then.”|You’ve called him. He’s alone at the shop. If he can’t sign, he’ll book a van for the year. He’ll only wait if the board guarantees a month of trams.|“Your call, Kai.”"
      ]
    ],
    "case": [
      "The fare sheet",
      "Lan needs twenty fares. Which two entries tell you how many paying riders you were short on the test run?",
      [
        [
          "The bakery",
          "Three people could start riding next week.",
          "They weren’t aboard the test run."
        ],
        [
          "Lan",
          "One staff pass at Bank.",
          "Lan didn’t pay a fare."
        ],
        [
          "Five regulars",
          "Five full fares before Bank.",
          "Count all five."
        ],
        [
          "Cleaning crew",
          "Twelve full fares at Bank.",
          "All twelve paid their own way."
        ]
      ],
      [
        2,
        3
      ],
      "Five regulars and twelve cleaners. Seventeen paid. You’re three short of twenty."
    ],
    "follow": [
      0,
      [
        "One of the five asks about the free beer. You point him towards the pub.",
        "May hands you the yellow sheet. All twelve of them have left a number.",
        "Lan has a pair of rubber boots in a bag. “Bo says I’m on the left.”"
      ]
    ],
    "legacyOrder": [
      2,
      1,
      0,
      3
    ]
  }
];

window.FINALS = [
  [
    "Find a ride for seventeen",
    "“Forget the passes. What can we run for seventeen fares?”"
  ],
  [
    "Go on Kit’s show",
    "“Give me one night to find three other regulars.”"
  ],
  [
    "Ask for a month",
    "“Give Bo a month to show what it costs.”"
  ],
  [
    "Sell three monthly passes",
    "“I can get the baker here before you finish your tea.”"
  ]
];

window.ENDINGS = [
  [
    "The long walk",
    "note",
    "“I’ve got one night here, Kai.”",
    "You turn down the passes. The baker books the van. You read Lan the seventeen names from the test.|“How many of them work Mondays?”|You ask for a day to check. By the time you get back, the new timetable is up. The last trip is gone.",
    "empty",
    "A month later · Bank",
    "You try it on foot.",
    "It takes you forty minutes to walk home with May. Twice you have to stop to empty the rain out of your shoes.|“Has it always been this far?” you ask.|“No,” she says. “It was much shorter when we sat down.”"
  ],
  [
    "Seventeen seats",
    "day8",
    "“What else have we got with wheels?”",
    "You let the baker book the van. You’ve got the five regulars’ usual times and a copy of May’s work schedule. Twelve cleaners finish at midnight, seven nights a week.|Lan calls a minibus firm. Seventeen fares will pay for a nineteen-seat bus. She books it for 12:08 every night in place of the tram.",
    "bus",
    "Monday night · Bank",
    "Two seats to spare.",
    "Fong sends three of his apprentices to catch the bus. Two get seats. The third borrows his bicycle.|On Tuesday she beats the bus to the depot by four minutes. On Wednesday they race for money."
  ],
  [
    "The man on the radio",
    "studio",
    "“Who’s on line two?”",
    "The board gives you Friday night to find three regulars. The baker books his van. Kit opens the phone lines.|Everybody wants to know if it’s true a tailor hired a tram full of actors. Forty calls, one new ticket. Lan cuts the last trip.|As you leave, Kit asks if you know how to fix a radio.",
    "day6",
    "Six weeks later · Friday lunchtime",
    "“Try it now.”",
    "Kit gives you ten minutes on her show every Friday. People phone in with broken radios. You talk them through the repairs.|“It’s working!” says today’s caller. You hear yourself twice.|“Good,” you tell him. “Turn me down.”"
  ],
  [
    "Standing room only",
    "mike",
    "“Don’t ring us. Come down to Bank.”",
    "The board gives you one more night. The baker books the van. Kit takes her microphone to Bank. People you’ve been talking to all week bring their workmates.|A cook buys three tickets for the kitchen staff he needs on Fridays and Saturdays. Before you finish counting, Lan calls. “Do you need a second tram?”",
    "crowd",
    "Three months later · The weekend run",
    "Thirty on Fridays. Only seventeen names for Monday.",
    "Bo can staff both bays twice a week. Lan keeps the 12:08 on Fridays and Saturdays. The bakery’s tied to the van for a year. The rest of the week May still walks.|Kit does her Friday show upstairs. She lets you pick the first guest. He brings a live crab in a biscuit tin.|Kit can pick the next one."
  ],
  [
    "A month of overtime",
    "staff",
    "“We’ll take turns.”",
    "Bo’s crew offer to come in early to set up the second wash bay. Lan gets you a month. The baker holds off on the van.|Bo signs a week’s worth of arrivals before 12:25 and promises to keep both teams on. The baker buys the passes. Twenty fares a night. For a while you think you’ve done it.",
    "tired",
    "The last night of the trial",
    "Bo hands you his time sheet.",
    "Every night somebody comes in early to clear the drain. You wrote down when they went home. You never checked when they got in.|Twenty fares cover a normal shift. They don’t cover the overtime. Lan ends the trial.|You stay to dig out the drain. May calls. “We’re walking home. Want to come?”"
  ],
  [
    "Back in the garage",
    "note",
    "You start a second book.",
    "Lan gets you a month. The baker agrees to wait a week. You write down when everyone clocks in and out. Three days running, Bo comes in half an hour early to clear the drain.|You lift the grate together. A torn seat cover. Once it’s out, both teams finish on time. On Friday Bo hands the baker a week of signed arrival times and a schedule for both teams. The baker buys all three passes.",
    "two",
    "A year later · Sunday morning",
    "“Aren’t you supposed to be driving?”",
    "Twenty fares kept the 12:08 running. You’re back in the garage full time, but you still drive on Sundays.|Fong’s at the stop with two boxes. “Egg tarts?” you ask.|“Seat covers. I hear you’re one short.”"
  ],
  [
    "One for the driver",
    "full",
    "Twenty, paid in full.",
    "May sends someone to mind the shop. The baker checks the clerk’s signed slip. 12:21. Bo shows him two names beside the second wash bay. “Every night. We even pulled an old seat cover out of the drain.”|The baker pays before Lan finishes her tea. The board puts 12:08 back on the timetable. On the morning run half the street comes out to see you.",
    "tart",
    "A few mornings later · Western Market",
    "“Can you take thirteen more?”",
    "Fong leaves a box of twelve for May’s crew and a small one on your seat. One warm egg tart.|You phone May. “How did he know I wanted one?”|“Kai, you said it right in front of him.”"
  ]
];
