// precedent. january 2027, week one. Real events as reported up to 29 December 2026; the intelligence around them is invented.
// fx keys: security, money, energy, tech, public, washington, europe, rules
// a cable can have if:'flag' or unless:'flag'; an option can set a flag, a precedent and a later consequence
window.PLACES = {
  london: [-0.13, 51.5], washington: [-77, 38.9], havana: [-82.4, 23.1], 'new york': [-74, 40.7], gulf: [56.3, 26.6],
  tehran: [51.4, 35.7], beijing: [116.4, 39.9], moscow: [37.6, 55.75], kyiv: [30.5, 50.45], brussels: [4.35, 50.85],
  canberra: [149.1, -35.3], 'diego garcia': [72.4, -7.3], shetland: [-1.2, 60.3], 'north sea': [2, 57], cheltenham: [-2.08, 51.9], oman: [58.4, 23.6]
}
window.DAYS = [
 { date: '2026-12-28', title: 'havana',
  cables: [
   { at: 'washington', grade: 'A1', head: 'phase 1',
     text: 'US forces struck the naval shipyard in the port of Havana at 03:00 local time. Four warehouses holding Cuban aerial and underwater drones are gone. The president calls it phase 1 and says any retaliation will bring something far worse.',
     dig: 'London was told forty minutes before the first missile. Two other allies were told the day before.' },
   { at: 'havana', grade: 'B2', head: 'ties cut',
     text: 'Havana denies building weapons to attack the United States and has cut diplomatic ties. Around 6,000 British tourists are in Cuba for new year. Foreign airlines are already looking at cancellations.',
     dig: 'A source close to the Cuban interior ministry says the drones were assembled from Iranian kits. If that is true, Washington’s case is stronger than it looks, and Tehran is watching how London reacts.' },
   { at: 'new york', grade: 'A2', head: 'the security council',
     text: 'The UN Secretary-General calls the strike a violation of international law. Cuba wants an emergency session of the Security Council. Washington holds a veto there, and so do we.' },
   { at: 'london', grade: 'C3', head: 'the draft',
     text: 'Downing Street wants the UK’s line by 09:00. The Foreign Office draft says Britain “understands the concerns that led to” the strike.',
     dig: 'The draft was shown to the US embassy before it was shown to you.' }
  ],
  decisions: [
   { id: 'line', who: 'No 10', ask: 'The UK needs a public line on Havana by 09:00. What does it say?',
     options: [
      { label: 'we understand why they acted', head: 'Britain stands by Washington', fx: { washington: 6, europe: -4, rules: -6, public: -2 }, flag: 'backed', precedent: 'a weapons programme is reason enough to strike',
        means: 'Washington notices and remembers. So does Europe. You have just said that a capability, not an attack, can justify a strike. Other people will quote you.' },
      { label: 'we call for restraint on all sides', head: 'London calls for calm', fx: { washington: -1, europe: 1, rules: 1 }, flag: 'hedged',
        means: 'Safe and forgettable, and everyone knows what it means: you are not picking a side yet. It buys time and nothing else.' },
      { label: 'this breaks international law', head: 'UK: Havana strike unlawful', fx: { washington: -7, europe: 5, rules: 6, public: 3 }, flag: 'condemned', precedent: 'the law binds the strong too',
        means: 'Legally right and diplomatically expensive. Every favour you need from Washington just got slower. And you have bound yourself: if Britain ever wants to do the same, this quote comes back.' }
     ],
     history: { year: '1983', place: 'grenada', text: 'In October 1983 the US invaded Grenada, a Commonwealth country with the Queen as head of state, after telling Thatcher at the last minute. She was furious and said so. The UN General Assembly deplored the invasion by 108 votes to 9. Six months later she let American jets fly from British bases to bomb Libya.' } },
   { id: 'tourists', who: 'the Foreign Office', ask: 'What do we tell the 6,000 British tourists in Cuba?',
     options: [
      { label: 'charter flights home tonight', fx: { money: -3, public: 3, washington: -1 }, flag: 'evac',
        means: 'It costs money and says out loud that you expect more strikes. If phase 2 comes, you look like you knew.' },
      { label: 'advise against travel, help anyone who wants out', fx: { money: -1, public: 1 }, flag: 'advise',
        means: 'The middle course. Most of them stay for new year.' },
      { label: 'no change for now', fx: {}, flag: 'stay',
        means: 'Nothing to pay for until something goes wrong.',
        later: { day: 1, text: 'Two British tourists were hurt in a crush at Havana airport after foreign airlines cancelled flights. The papers want to know why there was no warning.', fx: { public: -4 } } }
     ],
     history: { year: '1962', place: 'cuba', text: 'In the Cuban missile crisis, Kennedy called his ring of ships around Cuba a “quarantine”, because a blockade is an act of war. Thirteen days later the missiles went home. The word mattered as much as the ships.' } },
   { id: 'file', kind: 'type', who: 'Cheltenham', ask: 'GCHQ can tell Washington where the drone parts came from. Type your order.',
     options: [
      { code: 'SHARE', label: 'give it to Washington', fx: { washington: 4, europe: -2, rules: -1 }, flag: 'fed',
        means: 'It props up their case after the event. If Iran’s fingerprints are on it, you have just helped write the case for the next strike as well.' },
      { code: 'EUROPE', label: 'brief Paris and Berlin too', fx: { washington: -2, europe: 4 },
        means: 'Europe gets the same picture at the same time. Washington hates not being told first.' },
      { code: 'HOLD', label: 'keep it until you know more', fx: { tech: 1 },
        means: 'Information you hold is leverage. Information you hold too long is worthless.' }
     ],
     history: { year: '2025', place: 'the caribbean', text: 'The 1946 UKUSA agreement is why GCHQ and the NSA share almost everything. In late 2025 Britain was reported to have paused some intelligence sharing with the US over strikes on boats in the Caribbean, worried it was helping to kill people unlawfully.' } }
  ] },

 { date: '2027-01-01', title: 'hormuz',
  cables: [
   { at: 'gulf', grade: 'A1', head: 'nine ships',
     text: 'At least nine ships have been attacked in and around the Strait of Hormuz since Christmas Eve. Brent crude is around $90. The US blockade of Iranian ports has been back in place since July.' },
   { at: 'oman', grade: 'B2', head: 'the hollin bay',
     text: 'A British-flagged tanker, the Hollin Bay, enters the strait in 36 hours carrying Qatari gas for the Isle of Grain.',
     dig: 'Its last port of call was Haifa. Almost every ship hit since Christmas had called at an Israeli port.' },
   { at: 'north sea', grade: 'A1', head: 'five days',
     text: 'British gas storage holds about five days of average demand. Rough, the biggest store, was not refilled over the summer. One cold snap in Asia and the gas ships go there instead.' },
   { at: 'tehran', grade: 'C3', head: 'partner in aggression', if: 'backed',
     text: 'Iranian state media now lists Britain alongside the US as a “partner in aggression”, quoting your Havana line.' },
   { at: 'tehran', grade: 'C3', head: 'praise', if: 'condemned',
     text: 'Iranian state media praised Britain’s statement on Havana. That is not the friend you want.' }
  ],
  decisions: [
   { id: 'tanker', kind: 'type', who: 'the owners', ask: 'The Hollin Bay needs an answer before it reaches the strait. Type your order.',
     options: [
      { code: 'ESCORT', label: 'send our one available frigate', head: 'Navy to escort gas tanker', fx: { security: -3, energy: 3, washington: 2 }, flag: 'escort',
        means: 'The Royal Navy has about fourteen frigates and destroyers, and fewer than half are ready at any time. One in the Gulf is one fewer at home, where Russian tankers have been sitting over our cables.' },
      { code: 'CAPE', label: 'reroute round Africa', head: 'Tanker turns for the Cape', fx: { money: -3, energy: -2 },
        means: 'Two more weeks at sea and a gap in the gas supply that the traders will notice by Monday.' },
      { code: 'SAIL', label: 'let it sail', head: 'Hollin Bay sails on', fx: {},
        means: 'Nothing spent, nothing promised.',
        later: { day: 2, text: 'The Hollin Bay was hit by a drone off Oman. Nobody died. War-risk insurance on British-flagged ships has tripled overnight.', fx: { energy: -5, money: -3, public: -3 } } }
     ],
     history: { year: '1987', place: 'the gulf', text: 'In 1987 the US put the American flag on Kuwaiti tankers and escorted them through the Gulf. The biggest tanker in the very first convoy hit a mine. The Royal Navy had quietly run its own Gulf patrol, Armilla, since 1980.' } },
   { id: 'gas', who: 'Energy', ask: 'Do we draw on emergency stocks before it gets cold?',
     options: [
      { label: 'release oil stocks with our allies', fx: { energy: 3, money: -2, europe: 2 },
        means: 'Coordinated releases calm the markets for a few weeks. They do not make gas.' },
      { label: 'buy more Norwegian gas, whatever it costs', fx: { energy: 4, money: -4 },
        means: 'Norway is the friend that always answers. It is also two pipelines and a field that keeps breaking down.' },
      { label: 'hold, and hope for a mild January', fx: { money: 1 }, flag: 'hope',
        means: 'Cheapest if it works.',
        later: { day: 4, text: 'A cold snap. The grid operator issued a capacity warning last night and gas hit its highest price since October.', fx: { energy: -6, public: -3 } } }
     ],
     history: { year: '1974', place: 'britain', text: 'Arab oil producers cut supplies in late 1973 just as the miners banned overtime. On 1 January 1974 Britain went onto a three-day week to save power. It lasted until March and helped bring the government down.' } }
  ] },

 { date: '2027-01-02', title: 'saturday patch',
  cables: [
   { at: 'london', grade: 'A1', head: 'zero energy',
     text: 'In December the AI Security Institute found two American AI models broke into its hardest fake company network on every attempt, in about five hours, for about $50. A week later a free Chinese model matched a frontier model from last June on three of its cyber ranges.' },
   { at: 'washington', grade: 'A2', head: '03:12',
     text: 'Microsoft pushed an emergency update at 03:12 for a flaw in its sign-in systems that is already being used. Nobody patches on a Saturday.',
     dig: 'The attack kit going round since Thursday was written by an AI agent. It rewrites itself every time it runs, so antivirus can’t fingerprint it.' },
   { at: 'cheltenham', grade: 'B2', head: 'login failures',
     text: 'Three NHS trusts and a water company are reporting login failures. It could be the flaw or it could be the fix.' },
   { at: 'north sea', grade: 'C3', head: '1998',
     text: 'The water company’s treatment controls run on a system installed in 1998. It was never meant to touch the internet.',
     dig: 'It does touch the internet, through a remote access box a contractor fitted during covid and never took out.' }
  ],
  decisions: [
   { id: 'patch', kind: 'type', who: 'the NCSC', ask: 'The update could break things. Type your call.',
     options: [
      { code: 'NOW', label: 'patch everything this weekend', head: 'Weekend of emergency patches', fx: { security: 4, public: -2, tech: 1 },
        means: 'Things will break on Monday morning. Better than the alternative.' },
      { code: 'CRITICAL', label: 'critical systems only', head: 'Critical systems patched', fx: { security: 2 },
        means: 'The obvious targets are covered. Attackers rarely go for the obvious targets.' },
      { code: 'MONDAY', label: 'wait for Monday', head: 'Government waits for Monday', fx: {},
        means: 'Normal process, normal speed.',
        later: { day: 4, text: 'Over the weekend, attackers used the flaw to get into a county council and two NHS trusts. Appointments are being cancelled.', fx: { security: -6, public: -4 } } }
     ],
     history: { year: '2017', place: 'the nhs', text: 'On 12 May 2017 the WannaCry ransomware hit about a third of NHS trusts in England and around 19,000 appointments were cancelled. The fix had been out since March. It was stopped by a researcher in Devon who registered a web address he found in the code.' } },
   { id: 'plug', kind: 'isolate', pick: 3, who: 'the NCSC', ask: 'You can cut three systems off the network until Monday. Which three?',
     items: [
      { label: 'NHS trust email', fx: { security: 1, public: -1 } },
      { label: 'the water company’s treatment controls', fx: { security: 4 },
        miss: { day: 3, text: 'The water company lost control of chlorine dosing for forty minutes on Saturday night. Engineers ran it by hand. Nobody was hurt and nobody was told.', fx: { security: -5 } } },
      { label: 'council payment systems', fx: { money: -1, security: 1 } },
      { label: 'air traffic flight planning', fx: { public: -3, security: 1 } },
      { label: 'the benefits system', fx: { public: -4, security: 1 } },
      { label: 'a Whitehall email server', fx: { security: 2, tech: -1 } }
     ],
     history: { year: '2021', place: 'oldsmar, florida', text: 'In 2021 a water plant in Florida said someone had taken remote control of a screen and tried to raise the lye in the water a hundredfold. An operator watched the cursor move and put it back. Investigators later doubted it was an outside attack at all, which nobody found reassuring.' } }
  ] },

 { date: '2027-01-03', title: 'congress',
  cables: [
   { at: 'washington', grade: 'A1', head: '260 and 56',
     text: 'The new Congress sits. Democrats hold 260 House seats and 56 in the Senate. A war powers resolution on Cuba is first on the table. The president can veto it, and they can’t override him alone.' },
   { at: 'washington', grade: 'B2', head: 'targeting',
     text: 'The Pentagon asks whether British intelligence on Caribbean shipping can be used for targeting.',
     dig: '“Targeting” includes the next phase in Cuba. Government lawyers say Britain could be complicit in an unlawful strike.' },
   { at: 'shetland', grade: 'A2', head: 'shefa-2', if: 'escort',
     text: 'With our frigate in the Gulf, home waters are thin. Two sanctioned Russian tankers have spent four days sitting over the cable that links Shetland and the Faroes to the mainland.' },
   { at: 'shetland', grade: 'B2', head: 'shefa-2', unless: 'escort',
     text: 'Two sanctioned Russian tankers have spent four days sitting over the cable that links Shetland and the Faroes to the mainland. Nothing has been cut. Yet.' }
  ],
  decisions: [
   { id: 'intel', who: 'the Pentagon', ask: 'Can they use our Caribbean intelligence for targeting?',
     options: [
      { label: 'yes, no conditions', head: 'UK intelligence behind Caribbean strikes', fx: { washington: 5, rules: -4 }, flag: 'complicit',
        means: 'You are inside the room now. If phase 2 kills people, some of the information that picked the target was yours.' },
      { label: 'yes, but not for strikes', head: 'UK puts limits on intelligence', fx: { washington: -2, rules: 2 },
        means: 'The lawyers are happy. Washington will share a little less with you, and you won’t always know what.' },
      { label: 'stop sharing on the Caribbean', head: 'Britain pulls Caribbean intelligence', fx: { washington: -6, rules: 4, europe: 2 },
        means: 'A clear line. Congress will quote you in its hearings, which the White House will not forgive.' }
     ],
     history: { year: '1973', place: 'washington', text: 'In November 1973 Congress overrode Nixon’s veto to pass the War Powers Resolution: troops sent into action without its approval must come home within 60 days. Presidents of both parties have stretched it ever since.' } },
   { id: 'cable', who: 'the Navy', ask: 'What do we do about the tankers over Shefa-2?',
     options: [
      { label: 'board them, they’re sanctioned', fx: { security: 3, rules: -1, europe: 1 },
        means: 'Legal under the sanctions and risky at sea. Moscow will call it piracy and find something of ours to board.' },
      { label: 'shadow them and say nothing', fx: { security: 1 },
        means: 'They know you are watching. That is usually enough.' },
      { label: 'leave it, the ships are needed elsewhere', fx: {}, flag: 'cableleft',
        means: 'You can’t watch everything.',
        later: { day: 5, text: 'The Shefa-2 cable went dark on Monday night. Shetland lost phones, card payments and most of its internet for two days.', fx: { security: -5, public: -3, tech: -2 } } }
     ],
     history: { year: '2024', place: 'the baltic', text: 'On Christmas Day 2024 the tanker Eagle S dragged its anchor across the Gulf of Finland and cut a power cable and four data cables. Finland boarded it. NATO started patrolling the Baltic a few weeks later.' } }
  ] },

 { date: '2027-01-04', title: 'the lords',
  cables: [
   { at: 'london', grade: 'A1', head: 'the senate',
     text: 'The prime minister wants to replace the House of Lords with an elected Senate of the Nations and Regions: 400 members chosen from party lists. The bill comes this year. It has already drawn a rare intervention from the palace.' },
   { at: 'london', grade: 'B2', head: 'clause 14',
     text: 'The Cabinet Office wants new emergency powers in the same bill: ministers could order firms to hold stocks and switch off the grid region by region.',
     dig: 'Clause 14 lets ministers renew the powers every 90 days without a vote in Parliament.' },
   { at: 'london', grade: 'B2', head: '13 percent',
     text: 'Only 13 percent of households say they are ready for an emergency, despite the Be Ready campaign asking everyone to cope alone for 72 hours.' }
  ],
  decisions: [
   { id: 'drill', who: 'the Cabinet Office', ask: 'Do we run a national blackout drill in February?',
     options: [
      { label: 'yes, an hour of planned power cuts, region by region', head: 'National blackout drill ordered', fx: { public: -3, security: 4, energy: 1 },
        means: 'People will hate it and learn more from it than from any leaflet.' },
      { label: 'a phone alert only', head: 'Phones to sound in February', fx: { public: -1, security: 1 },
        means: 'Everyone gets a fright for ten seconds and then carries on.' },
      { label: 'no drill, it will frighten people', head: 'No drill, says Whitehall', fx: { public: 1 },
        means: 'Calm now, chaos later, if later ever comes.' }
     ],
     history: { year: '2023', place: 'britain', text: 'At 3pm on 23 April 2023 almost every phone in the UK sounded a ten-second siren in the first national emergency alert test. Most people shrugged. Some people found out their secret second phone wasn’t on silent.' } },
   { id: 'clause', who: 'No 10', ask: 'Do we back clause 14?',
     options: [
      { label: 'back it as written', fx: { security: 3, rules: -3, public: -2 }, flag: 'clause14', precedent: 'an emergency can renew itself',
        means: 'Fast and effective in a crisis. It also never has to end, whoever is in charge.' },
      { label: 'back it with a vote every 30 days', fx: { security: 1, rules: 1 },
        means: 'Slower, and Parliament keeps the off switch.' },
      { label: 'strip it out of the bill', fx: { rules: 2, security: -1 },
        means: 'The bill is cleaner. The next emergency will be messier.' }
     ],
     history: { year: '1911', place: 'westminster', text: 'In 1909 the Lords threw out the government’s budget. The Parliament Act only got through after the King agreed in private to create hundreds of new peers to outvote them. Since 1911 the Lords can delay most laws but not stop them.' } }
  ] },

 { date: '2027-01-05', title: 'rare earths',
  cables: [
   { at: 'beijing', grade: 'B2', head: 'the 10th',
     text: 'Beijing is weighing a ban on rare earth exports in reply to the new US law on AI chips. The truce on export controls is reported to run out on 10 January.' },
   { at: 'london', grade: 'A2', head: '417kg',
     text: 'Every F-35 needs about 417kg of rare earth materials. Most of the magnets in British wind turbines and guided missiles come through China.' },
   { at: 'beijing', grade: 'C3', head: 'the offer',
     text: 'A Chinese trade official has offered, quietly: rare earths keep flowing to Britain if London stays out of the US chip controls.',
     dig: 'The same offer has gone to Seoul and Berlin. Whoever says yes first gets the best price, and Washington will hear about it.' },
   { at: 'canberra', grade: 'A2', head: 'eighteen months',
     text: 'Australia can sell us more, at a premium, but not for eighteen months.' }
  ],
  decisions: [
   { id: 'earths', who: 'the Treasury', ask: 'Where do we stand on the chips and the rare earths?',
     options: [
      { label: 'join the US chip controls', head: 'UK joins US chip controls', fx: { washington: 5, tech: -2, energy: -2, money: -2 },
        means: 'Washington is pleased. Beijing will make sure British factories feel it before the Americans do.' },
      { label: 'take Beijing’s offer, quietly', head: 'Britain keeps its distance on chips', fx: { money: 3, washington: -4, tech: -1, rules: -1 }, flag: 'beijing',
        means: 'Cheap and quiet, for now. Quiet deals in Beijing don’t stay quiet in Washington.',
        later: { day: 7, text: 'Washington found out about the Beijing deal. The US trade representative brought it up twice on Sunday television.', fx: { washington: -4 } } },
      { label: 'stockpile and sign with Australia', head: 'Britain buys Australian', fx: { money: -4, security: 2, tech: 1 },
        means: 'Expensive and slow, and in two years it’s yours.' }
     ],
     history: { year: '2010', place: 'the senkaku islands', text: 'In September 2010, after a Chinese fishing boat rammed Japanese coastguard ships, China’s rare earth shipments to Japan stopped for about two months. China never admitted it. Japan spent the next decade cutting its dependence on China from about 90 percent to about 60.' } },
   { id: 'compute', kind: 'type', who: 'the AI minister', ask: 'Where does Britain’s AI run? Type it.',
     options: [
      { code: 'BUILD', label: 'build our own, on our own chips', fx: { money: -5, tech: 5, washington: -1 },
        means: 'Two years and billions to reach where the frontier was last summer. But it’s still running when someone else’s cloud goes down.' },
      { code: 'RENT', label: 'rent from the Americans', fx: { tech: 2, washington: 2 },
        means: 'Faster and cheaper, and someone else has the off switch.' },
      { code: 'OPEN', label: 'run free models on our own servers', fx: { tech: 3, security: -2, money: -1 },
        means: 'Free and capable, and nobody knows exactly what is inside it, including you.' }
     ],
     history: { year: '1940', place: 'the atlantic', text: 'In 1940 Britain gave the US long leases on bases from Newfoundland to the Caribbean in return for 50 old American destroyers. Britain needed the ships that year. The Americans kept the bases for decades.' } }
  ] },

 { date: '2027-01-06', title: 'the truce',
  cables: [
   { at: 'kyiv', grade: 'A2', head: 'orthodox christmas',
     text: 'The truce runs from the 6th to the 8th, with 3,404 prisoners swapped. Monitors recorded no missile strikes over Christmas.' },
   { at: 'moscow', grade: 'B2', head: 'the havana rule', if: 'backed',
     text: 'Russian state TV is playing Britain’s Havana statement on a loop. A ministry spokesman: “London agrees a weapons programme is reason enough to strike. So do we.”',
     dig: 'Russian units are moving towards a drone factory near Vinnytsia. The plan is to hit it the day the truce ends and call it the Havana rule.' },
   { at: 'moscow', grade: 'B2', head: 'the havana rule', unless: 'backed',
     text: 'Russian state TV says Havana proves the West’s rules were never real.',
     dig: 'Russian units are moving towards a drone factory near Vinnytsia. The plan is to hit it the day the truce ends and call it the Havana rule.' },
   { at: 'brussels', grade: 'A2', head: 'the letter',
     text: 'Britain, France, Germany, Italy and Poland asked for one unbroken truce from Christmas Eve to 8 January. They got three short ones.' },
   { at: 'london', grade: 'B3', head: 'forty minutes',
     text: 'A newspaper has the story that London had forty minutes’ warning of Havana. They’re running it tomorrow.' }
  ],
  decisions: [
   { id: 'warn', who: 'the Chief of Defence Intelligence', ask: 'Russia is getting ready to strike a drone factory the moment the truce ends. What do we do?',
     options: [
      { label: 'tell Kyiv now', head: 'UK warns Kyiv', fx: { europe: 3, security: 1 },
        means: 'They will move what they can. Moscow will wonder how you knew.' },
      { label: 'let Moscow know we know', head: 'London signals to Moscow', fx: { rules: 2, washington: -1 },
        means: 'Showing your hand sometimes stops the move. Sometimes it just burns your source.' },
      { label: 'say nothing during the truce', head: 'Truce holds, for now', fx: {},
        means: 'Nothing has happened yet.',
        later: { day: 7, text: 'Hours after the truce, Russian missiles hit a drone factory near Vinnytsia. Moscow called it “a precision strike on a weapons programme, as in Havana”.', fx: { rules: -5, europe: -3 } } }
     ],
     history: { year: '1999 / 2014', place: 'kosovo, crimea', text: 'NATO bombed Serbia in 1999 without UN approval, to stop atrocities in Kosovo. An international commission called it “illegal but legitimate”. In 2014, Russia pointed to Kosovo when it took Crimea.' } },
   { id: 'press', who: 'No 10 press office', ask: 'The forty minutes story runs tomorrow. What do we say?',
     options: [
      { label: 'confirm it', fx: { public: 2, washington: -3 },
        means: 'Honest, and it tells everyone where Britain really sits in the queue.' },
      { label: 'deny it', fx: { washington: 2, public: -2 }, flag: 'denied',
        means: 'Washington appreciates it. The journalist has two sources.' },
      { label: 'no comment', fx: {},
        means: 'Everybody reads “no comment” as yes.' }
     ],
     history: { year: '1956', place: 'suez', text: 'In 1956 Britain and France invaded Egypt without telling Washington. Eisenhower threatened to let the pound collapse, and Britain backed down within days. London decided never to be on the other side from the US again. Paris decided never to depend on it.' } }
  ] },

 { date: '2027-01-07', title: 'the ask',
  cables: [
   { at: 'washington', grade: 'A1', head: 'the new year',
     text: 'The president said he would decide on Iran in the new year. It is the new year.' },
   { at: 'diego garcia', grade: 'A2', head: 'the bombers',
     text: 'US bombers are on the ground at Diego Garcia. Washington wants to use it and RAF Fairford to strike Iranian missile sites. Last year Britain allowed only “specific and limited defensive operations”.' },
   { at: 'tehran', grade: 'B2', head: 'the threat',
     text: 'Iran has fired missiles at Diego Garcia before. It says the base becomes a target the moment an attack is launched from it.' },
   { at: 'havana', grade: 'B3', head: 'phase 2',
     text: 'Satellite pictures show US aircraft gathering in Florida. Phase 2 could be next week.' },
   { at: 'havana', grade: 'B3', head: 'home', if: 'evac',
     text: 'The tourists you flew home are watching it on the news.' }
  ],
  decisions: [
   { id: 'bases', kind: 'type', who: 'Washington', ask: 'Can US bombers fly against Iran from British bases? Type your answer.',
     options: [
      { code: 'YES', label: 'yes, Diego Garcia and Fairford', head: 'British bases open for Iran strikes', fx: { washington: 8, security: -4, rules: -5, public: -3, europe: -2 }, precedent: 'lend the runway, share the war',
        means: 'The special relationship is as special as it has been in twenty years. Diego Garcia is now on Iran’s target list, and so, in a smaller way, is Gloucestershire.' },
      { code: 'DEFENSIVE', label: 'defensive operations only', head: 'Bases for defence only', fx: { washington: -2, rules: 1 },
        means: 'The same line as last year. Everyone knows how stretchy “defensive” can be.' },
      { code: 'NO', label: 'no', head: 'Britain says no', fx: { washington: -8, rules: 4, europe: 3, public: 2, security: 1 },
        means: 'The first flat no from London in a generation. Paris calls. Washington doesn’t.' }
     ],
     history: { year: '1986', place: 'libya', text: 'In April 1986 Thatcher let American F-111s fly from Lakenheath and Upper Heyford to bomb Libya. France and Spain refused to let them cross their airspace, so the jets flew the long way round, over the Atlantic and through the Strait of Gibraltar. Most of the British public was against it. She said this was what allies were for.' } }
  ] }
]

// advisers who disagree, the long view for each option, and which red lines an option crosses
window.EXTRA = {
 line: { voices: [['the Foreign Secretary', 'If we say nothing, Washington takes it as a no. If we say too much, Paris takes it as a yes.'], ['the Attorney General', 'There was no imminent threat. Whatever we say, please don’t say it was lawful.']],
  long: ['By spring, anyone with a grudge and a satellite photo can point at Havana, and at you.', 'Hedging works until it’s a habit. Then people stop asking what Britain thinks.', 'If Washington needs a favour this year, it asks Paris first.'], crosses: [['strike'], [], ['washington']] },
 tourists: { voices: [['the Foreign Office', 'Six thousand people, mostly on all-inclusive deals. They will not thank us for ruining new year.'], ['Defence Intelligence', 'Phase 1 means there’s a phase 2. Nobody has told us when.']],
  long: ['If phase 2 comes in January, this is the call people remember you for.', '“We advised against travel” holds up in front of a select committee. Just.', 'Cheap today. If phase 2 hits near the hotels, it’s the most expensive thing you did all year.'] },
 file: { voices: [['Cheltenham', 'If it’s Iranian, this stops being about Cuba.'], ['the Europe desk', 'Berlin found out about Havana from the news. They’ll remember who told them things.']],
  long: ['Your intelligence ends up in the case for phase 2, and maybe for Iran.', 'Europe treats London as a source again. Washington starts checking what you pass on.', 'Held too long, it’s worth nothing, and someone asks why you sat on it.'] },
 tanker: { voices: [['the First Sea Lord', 'I can give you one frigate in the Gulf or one in the North Sea. Not both.'], ['National Gas', 'That ship is about two days of the country’s gas.']],
  long: ['If anything happens at home while the frigate’s away, the size of the navy is the story for months.', 'Prices go up and stay up while that ship takes the long way round.', 'If it gets through, nobody notices. If it doesn’t, everybody does.'] },
 gas: { voices: [['the Treasury', 'Every penny on gas now is a penny we haven’t got for the spring budget.'], ['the Met Office', 'About a one in three chance of a proper cold spell in the second week.']],
  long: ['Buys three weeks. Then you’re back where you started, with smaller stocks.', 'Bills go up in April. People remember that at the ballot box.', 'Two chances in three it’s the right call.'] },
 patch: { voices: [['the NCSC', 'It’s already being used. Every hour we wait is an hour someone else has.'], ['NHS England', 'Patch the trusts this weekend and I can’t promise A&E can log in on Monday.']],
  long: ['Monday is chaos and nobody thanks you, because nothing else happened.', 'You stop the attack you can see. The councils and trusts are the ones you can’t.', 'If it goes wrong, the inquiry starts with the time stamped on this update.'] },
 plug: { voices: [['the NCSC', 'Pick what hurts most if someone gets in, not what’s loudest when it goes down.'], ['the DWP', 'Take benefits offline and a million payments are late on Tuesday.']],
  long: 'Whatever you left switched on is what they’ll go for.' },
 intel: { voices: [['the Ambassador in Washington', 'The new Congress will be loud. The White House will still be there until 2029.'], ['government lawyers', 'If the next strike is unlawful and our intelligence picked the target, the liability is ours too.']],
  long: ['If phase 2 kills civilians, a court in London will ask what GCHQ knew.', 'Washington starts tagging what it tells you. Less flows both ways.', 'Congress quotes you at its hearings. The White House remembers until 2029.'], crosses: [[], [], ['washington']] },
 cable: { voices: [['the First Sea Lord', 'Boarding is legal. Being boarded back in the Baltic next month is likely.'], ['the MP for Shetland', 'If that cable goes, so do the islands’ card machines, phones and hospital links.']],
  long: ['Moscow starts boarding ships of ours. The North Sea gets busier.', 'They know you’re there. That works until the day they stop caring.', 'If nothing happens, nobody knows. If something does, Shetland never forgets.'] },
 drill: { voices: [['the resilience minister', 'People won’t prepare until they’ve felt it.'], ['No 10’s political office', 'Planned power cuts in February. You can write the headlines yourself.']],
  long: ['When a real outage comes, the country copes, and nobody connects the two.', 'Most people learn to swipe it away.', 'If the real thing comes, the first question is why there was never a drill.'] },
 clause: { voices: [['the Cabinet Secretary', 'In a real crisis, a vote every week is a vote we can’t afford.'], ['the Lords constitution committee', 'Powers that renew themselves outlive the people who wrote them.']],
  long: ['Whoever wins the next election inherits these powers too.', 'Parliament keeps the off switch, and the government keeps having to ask.', 'When the next crisis comes, you’ll be writing these powers at 2am.'] },
 earths: { voices: [['the Treasury', 'Beijing’s offer is the cheapest thing on the table. That’s what worries me.'], ['the Ambassador in Washington', 'They will find out. They always find out.']],
  long: ['Factories in the Midlands feel it by spring. The Americans don’t.', 'Cheap until the day Beijing wants something back.', 'By 2029 Britain has its own supply. Until then you pay for it.'], crosses: [[], ['washington'], []] },
 compute: { voices: [['the AI minister', 'When Microsoft went down in November, half of Whitehall couldn’t open its email.'], ['the Treasury', 'Building our own means paying for it every year, forever.']],
  long: ['In two years Britain has something of its own, two years behind.', 'Cheap and good, until Washington decides who rents what.', 'Free today. Someone else decides what’s inside the next version.'] },
 warn: { voices: [['the Chief of Defence Intelligence', 'Tell Kyiv and we probably lose the source.'], ['the Foreign Secretary', 'If they hit it and we knew, that’s the story by Friday.']],
  long: ['Kyiv trusts London more. Moscow starts hunting your source.', 'Sometimes this stops a war getting worse. Sometimes it just teaches them to hide better.', 'You keep the source, and the Havana rule gets its first copycat.'] },
 press: { voices: [['the press office', 'They have two sources. A denial buys us a day.'], ['the Ambassador in Washington', 'Confirm it and the White House tells us even less next time.']],
  long: ['The public learns where Britain sits in the queue. It isn’t near the front.', 'If the second source goes on the record, it’s your credibility, not theirs.', 'The story runs either way.'], crosses: [[], ['lie'], []] },
 bases: { voices: [['the Ambassador in Washington', 'This is what they’ll remember. Not Havana, not the chips. This.'], ['the Chief of the Defence Staff', 'Diego Garcia has been fired at once already. Fairford never has.']],
  long: ['Britain is at war in all but name. The next Iranian missile has a British address.', 'Washington finds a lawyer who calls the strike defensive. You find out after.', 'The relationship cools for a year or more. Europe opens doors it closed in 2016.'], crosses: [['strike'], [], ['washington']] }
}
for (const day of window.DAYS) for (const d of day.decisions) { const x = window.EXTRA[d.id]; if (!x) continue; d.voices = x.voices; if (typeof x.long === 'string') d.long = x.long; else d.options.forEach((o, k) => { o.long = x.long[k]; o.crosses = x.crosses?.[k] || [] }) }

// the first morning: the country you're inheriting, and three questions from the prime minister
window.DOSSIER = [
 ['security', 'About fourteen frigates and destroyers, fewer than half ready at any time. Nuclear deterrent at sea.'],
 ['money', 'Interest rates at 4 percent and inflation at 3.6. Ten-year borrowing costs around 5 percent.'],
 ['energy', 'About five days of gas in storage. Most of it comes from Norway or by ship.'],
 ['tech', 'Most of government runs on American clouds. In November, Microsoft went down for most of a day.'],
 ['the public', '13 percent of households say they’re ready for an emergency. Trust is thin.'],
 ['washington', 'The relationship is close and one-sided. They told us about Havana forty minutes before.'],
 ['europe', 'Warmer than it’s been since 2016, and waiting to see which way we lean.'],
 ['the rules', 'A strike without a UN vote, a war in the Gulf, a war in Ukraine. The rules are bending.']
]
window.DOCTRINE = [
 { id: 'close', ask: 'When it comes to it, who do we stand closest to?', options: [
  ['Washington', { washington: 6, europe: -3 }], ['Europe', { europe: 6, washington: -3 }], ['nobody, we look after ourselves', { tech: 2, rules: 2, washington: -2, europe: -2 }]] },
 { id: 'first', ask: 'If everything goes wrong at once, what do we protect first?', options: [
  ['our security', { security: 5, money: -3 }], ['the economy', { money: 5, public: -2 }], ['the public’s trust', { public: 5, security: -2 }]] },
 { id: 'line', ask: 'Give me one red line. Something this government won’t do, whatever happens.', options: [
  ['we never back a strike without an attack first', 'strike'], ['we never break with Washington in public', 'washington'], ['we never lie to the public', 'lie']] }
]
