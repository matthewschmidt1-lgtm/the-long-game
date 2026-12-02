/* The Long Game: all words and numbers shown on the site live here.
   Rules: quotations must match the cited source. Never add a quotation without a source line.
   Editorial commentary is ours and is never placed in quotation marks or attributed to either man. */

window.LG = {};

/* ---------- Wisdom Library ---------- */
LG.categories = ["Business", "Value", "Compounding", "Patience", "Psychology", "Learning", "Life"];

LG.quotes = [
  {
    id: "price-value", who: "Warren Buffett", year: 2008,
    text: "Long ago, Ben Graham taught me that “Price is what you pay; value is what you get.”",
    source: "Berkshire Hathaway shareholder letter, 2008",
    cats: ["Value"],
    context: "Written in the depths of the financial crisis, with prices falling everywhere. Buffett credits the line to his teacher, Benjamin Graham.",
    principle: "A price is a fact. A value is an estimate. The two wander apart all the time, and the gap between them is where both bargains and disasters live.",
    today: "Before any large purchase, write down what you think the thing is worth before you look at what it costs.",
    link: { to: "story/teacher", label: "The story: the teacher" }
  },
  {
    id: "wonderful-company", who: "Warren Buffett", year: 1989,
    text: "It’s far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
    source: "Berkshire Hathaway shareholder letter, 1989",
    cats: ["Business", "Value"],
    context: "From a section titled Mistakes of the First Twenty-five Years, where Buffett reviews his early habit of buying poor businesses because they were cheap.",
    principle: "A bargain price fixes one day. A good business keeps working for you every year you own it.",
    today: "When comparing two options, ask which one you would still be glad to own in ten years, then ask what it costs.",
    link: { to: "adventures/sees", label: "The story: a box of chocolates" }
  },
  {
    id: "time-friend", who: "Warren Buffett", year: 1989,
    text: "Time is the friend of the wonderful business, the enemy of the mediocre.",
    source: "Berkshire Hathaway shareholder letter, 1989",
    cats: ["Compounding", "Business"],
    context: "The same 1989 review of mistakes. Buffett had learned that a cheap, mediocre business tends to get worse while you wait.",
    principle: "Waiting only helps if the thing you are waiting on improves with age.",
    today: "Ask of anything you own or do: does another year make this better or worse?",
    link: { to: "adventures/berkshire", label: "The story: the textile mistake" }
  },
  {
    id: "forever", who: "Warren Buffett", year: 1988,
    text: "When we own portions of outstanding businesses with outstanding managements, our favorite holding period is forever.",
    source: "Berkshire Hathaway shareholder letter, 1988",
    cats: ["Patience"],
    context: "Written the year Berkshire began buying Coca-Cola. Note the condition at the front of the sentence: outstanding businesses, outstanding managements.",
    principle: "Forever is a reward reserved for quality. It is not a rule for holding everything.",
    today: "Sort what you own into two piles: things you would happily never sell, and things you are hoping to sell to someone else.",
    link: { to: "adventures/coke", label: "The story: the real thing" }
  },
  {
    id: "lethargy", who: "Warren Buffett", year: 1990,
    text: "Lethargy bordering on sloth remains the cornerstone of our investment style.",
    source: "Berkshire Hathaway shareholder letter, 1990",
    cats: ["Patience"],
    context: "Buffett was reporting a year in which Berkshire neither bought nor sold a share of five of its six largest holdings.",
    principle: "Activity is not the same as progress. In investing it is often the opposite.",
    today: "Count the decisions you made this year that you would have been better off not making.",
    link: { to: "patience", label: "The idea: understanding patience" }
  },
  {
    id: "fearful-greedy", who: "Warren Buffett", year: 1986,
    text: "We simply attempt to be fearful when others are greedy and to be greedy only when others are fearful.",
    source: "Berkshire Hathaway shareholder letter, 1986",
    cats: ["Psychology"],
    context: "Buffett describes fear and greed as recurring epidemics whose timing nobody can predict. He makes no forecast. He only describes a posture.",
    principle: "The crowd's mood is information about price, not about value.",
    today: "When everyone you know agrees something is a sure thing, treat the agreement itself as a warning.",
    link: { to: "story/crisis", label: "The story: Buy American. I Am." }
  },
  {
    id: "tide", who: "Warren Buffett", year: 2001,
    text: "You only find out who is swimming naked when the tide goes out.",
    source: "Berkshire Hathaway shareholder letter, 2001",
    cats: ["Psychology"],
    context: "A line about insurers and others whose risks stay hidden while conditions are kind.",
    principle: "Good times hide bad decisions. Hard times do the auditing.",
    today: "Ask what your finances, or your business, would look like if the easy conditions of today ended on Monday.",
    link: { to: "story/crisis", label: "The story: the crisis of 2008" }
  },
  {
    id: "reputation-business", who: "Warren Buffett", year: 1989,
    text: "When a management with a reputation for brilliance tackles a business with a reputation for bad economics, it is the reputation of the business that remains intact.",
    source: "Berkshire Hathaway shareholder letter, 1989 (first stated in the 1980 letter)",
    cats: ["Business"],
    context: "Buffett learned it firsthand. Years of capable management could not rescue Berkshire's own textile mills.",
    principle: "The economics of a business usually matter more than the talent of the people running it.",
    today: "Before joining or backing a company, study the industry first and the charismatic leader second.",
    link: { to: "adventures/berkshire", label: "The story: the textile mistake" }
  },
  {
    id: "ten-minutes", who: "Warren Buffett", year: 1996,
    text: "If you aren’t willing to own a stock for ten years, don’t even think about owning it for ten minutes.",
    source: "Berkshire Hathaway shareholder letter, 1996",
    cats: ["Patience"],
    context: "From a passage advising ordinary investors to think like part owners of a business.",
    principle: "The holding period you have in mind changes the questions you ask before buying.",
    today: "Apply the ten year test to one decision this week. Notice which details stop mattering and which start.",
    link: { to: "patience", label: "The idea: understanding patience" }
  },
  {
    id: "circle", who: "Warren Buffett", year: 1996,
    text: "You only have to be able to evaluate companies within your circle of competence. The size of that circle is not very important; knowing its boundaries, however, is vital.",
    source: "Berkshire Hathaway shareholder letter, 1996",
    cats: ["Learning", "Business"],
    context: "Buffett reassures readers that they do not need to understand every company, or even many.",
    principle: "Knowing where your knowledge ends is worth more than having a lot of it.",
    today: "List three subjects you truly understand and three you only recognize the vocabulary of.",
    link: { to: "adventures/apple", label: "The story: the old dog and the new trick" }
  },
  {
    id: "moat", who: "Warren Buffett", year: 2007,
    text: "A truly great business must have an enduring “moat” that protects excellent returns on invested capital.",
    source: "Berkshire Hathaway shareholder letter, 2007",
    cats: ["Business"],
    context: "From a section describing great, good and gruesome businesses, with See's Candies as the great one.",
    principle: "High profits attract competitors. Only a durable advantage keeps them out.",
    today: "For any business you admire, finish this sentence: a well funded rival could not copy it because...",
    link: { to: "adventures/sees", label: "The story: a box of chocolates" }
  },
  {
    id: "durability", who: "Warren Buffett", year: 1999,
    text: "The key to investing is not assessing how much an industry is going to affect society, or how much it will grow, but rather determining the competitive advantage of any given company and, above all, the durability of that advantage.",
    source: "Fortune magazine, November 22, 1999",
    cats: ["Business"],
    context: "Published near the peak of the internet bubble. Buffett pointed to automobiles and airlines: industries that changed the world and made few investors rich.",
    principle: "World changing and profitable are different questions.",
    today: "When a new technology is obviously important, ask who will actually keep the profits.",
    link: { to: "story/dotcom", label: "The story: What’s Wrong, Warren?" }
  },
  {
    id: "motion", who: "Warren Buffett", year: 2005,
    text: "For investors as a whole, returns decrease as motion increases.",
    source: "Berkshire Hathaway shareholder letter, 2005",
    cats: ["Patience"],
    context: "Buffett offers it, with a wink, as the fourth law of motion Sir Isaac Newton failed to discover after losing money in the South Sea Bubble.",
    principle: "Every trade pays a toll. The owners of businesses, taken together, can earn no more than the businesses earn, minus the tolls.",
    today: "Add up what you paid last year in fees, commissions and taxes triggered by your own activity.",
    link: { to: "patience", label: "Meet Edith and Rex" }
  },
  {
    id: "snowball", who: "Warren Buffett", year: 2008,
    text: "Life is like a snowball. The important thing is finding wet snow and a really long hill.",
    source: "Quoted in Alice Schroeder, The Snowball: Warren Buffett and the Business of Life (2008)",
    cats: ["Compounding", "Life"],
    context: "The line that gave his authorized biography its title.",
    principle: "Compounding needs two things: something that sticks and enough time to roll.",
    today: "The hill is long for knowledge, health and friendships too. Start the snowball you would most want to be large in thirty years.",
    link: { to: "compounding", label: "The Long Game" }
  },
  {
    id: "reputation", who: "Warren Buffett", year: 1991,
    text: "Lose money for the firm, and I will be understanding; lose a shred of reputation for the firm, and I will be ruthless.",
    source: "Testimony to a subcommittee of the U.S. House of Representatives, September 4, 1991",
    cats: ["Life", "Business"],
    context: "Buffett had just stepped in as interim chairman of Salomon Brothers after a Treasury auction bidding scandal nearly destroyed the firm.",
    principle: "Money can be earned back. Trust mostly cannot.",
    today: "Decide in advance which mistakes you can forgive in yourself and others, and which you cannot.",
    link: { to: "story/salomon", label: "The story: ten months at Salomon" }
  },
  {
    id: "scoreboard", who: "Warren Buffett", year: 2013,
    text: "Games are won by players who focus on the playing field, not by those whose eyes are glued to the scoreboard.",
    source: "Berkshire Hathaway shareholder letter, 2013",
    cats: ["Patience"],
    context: "From a passage about a Nebraska farm and a New York property he bought decades earlier and never checked a price on.",
    principle: "Watch what the asset produces, not what the market quotes for it today.",
    today: "Try not checking a price for a month. Read about the business instead.",
    link: { to: "patience", label: "The idea: understanding patience" }
  },
  {
    id: "dont-know", who: "Warren Buffett", year: 1992,
    text: "What counts for most people in investing is not how much they know, but rather how realistically they define what they don’t know.",
    source: "Berkshire Hathaway shareholder letter, 1992",
    cats: ["Learning", "Psychology"],
    context: "Part of a discussion of why Berkshire sticks to businesses it can understand.",
    principle: "Overconfidence does more damage than ignorance, because ignorance at least knows to be careful.",
    today: "Next time you feel certain, ask what evidence would change your mind. If nothing would, be worried.",
    link: { to: "adventures/apple", label: "The story: the old dog and the new trick" }
  },
  {
    id: "blueprint", who: "Warren Buffett, recalling Charlie Munger's advice", year: 2014,
    text: "Forget what you know about buying fair businesses at wonderful prices; instead, buy wonderful businesses at fair prices.",
    source: "Berkshire Hathaway shareholder letter, 2014",
    cats: ["Value", "Business"],
    context: "In Berkshire's fiftieth anniversary letter, Buffett gives this as the blueprint Munger handed him, and credits Charlie with breaking his cigar butt habits.",
    principle: "Quality first, then price. The order matters.",
    today: "Notice when you are tempted by something mainly because it is on sale.",
    link: { to: "story/blueprint", label: "The story: Charlie’s blueprint" }
  },
  {
    id: "where-die", who: "Charlie Munger", year: 1986,
    text: "I wish I knew where I was going to die, and then I’d never go there.",
    source: "Commencement address, Harvard School, Los Angeles, June 13, 1986. Munger told it as the saying of a rustic.",
    cats: ["Psychology", "Life"],
    context: "Munger's favorite illustration of inversion, a habit he borrowed from the mathematician Carl Jacobi: turn the problem around.",
    principle: "It is often easier to avoid failure than to engineer success.",
    today: "Before a big decision, list the ways it could go badly wrong. Then arrange not to do those things.",
    link: { to: "thinking", label: "The idea: understanding human nature" }
  },
  {
    id: "incentives", who: "Charlie Munger", year: 1995,
    text: "I think I’ve been in the top 5% of my age cohort all my life in understanding the power of incentives, and all my life I’ve underestimated it.",
    source: "The Psychology of Human Misjudgment, speech at Harvard, 1995",
    cats: ["Psychology"],
    context: "The opening item in his famous catalogue of the standard causes of human misjudgment.",
    principle: "People do what they are rewarded for doing, not what they are told to do.",
    today: "When behavior puzzles you, stop asking what people believe and ask what they are paid for.",
    link: { to: "thinking", label: "The idea: understanding human nature" }
  },
  {
    id: "not-stupid", who: "Charlie Munger", year: 1989,
    text: "It is remarkable how much long-term advantage people like us have gotten by trying to be consistently not stupid, instead of trying to be very intelligent.",
    source: "Wesco Financial annual report, 1989",
    cats: ["Psychology", "Learning"],
    context: "Munger wrote Wesco's annual letters for decades, in a voice blunter than Buffett's.",
    principle: "Avoiding large errors beats attempting brilliance.",
    today: "Keep a short list of your own recurring mistakes. Read it before decisions, not after.",
    link: { to: "lighter", label: "Visit the Mistake Museum" }
  },
  {
    id: "business-return", who: "Charlie Munger", year: 1994,
    text: "Over the long term, it’s hard for a stock to earn a much better return than the business which underlies it earns.",
    source: "A Lesson on Elementary, Worldly Wisdom, USC Business School, 1994",
    cats: ["Compounding", "Business"],
    context: "Munger went on to say that a business earning 6% on capital for forty years will give its owner about 6%, even if bought at a discount.",
    principle: "Over long periods, the quality of the business overwhelms the cleverness of the purchase.",
    today: "Look past the price chart to the return the business itself earns on the money it uses.",
    link: { to: "story/latticework", label: "The story: a latticework" }
  },
  {
    id: "latticework", who: "Charlie Munger", year: 1994,
    text: "You’ve got to have models in your head. And you’ve got to array your experience, both vicarious and direct, on this latticework of models.",
    source: "A Lesson on Elementary, Worldly Wisdom, USC Business School, 1994",
    cats: ["Learning"],
    context: "Munger argued that isolated facts are useless and that the big ideas from many disciplines must hang together.",
    principle: "One discipline gives you one tool. Reality does not arrive sorted by discipline.",
    today: "Learn the central idea of a field you never studied. Then look for it in your own work.",
    link: { to: "story/latticework", label: "The story: a latticework" }
  },
  {
    id: "hammer", who: "Charlie Munger", year: 1994,
    text: "To the man with only a hammer, every problem looks like a nail.",
    source: "An old saying Munger quoted often, including in his 1994 USC Business School talk",
    cats: ["Psychology", "Learning"],
    context: "Not his invention, and he never claimed it. He used it to describe experts who force every problem into the one model they know.",
    principle: "Your favorite tool distorts what you see.",
    today: "Ask someone from a completely different profession how they would approach your problem.",
    link: { to: "story/latticework", label: "The story: a latticework" }
  },
  {
    id: "read", who: "Charlie Munger", year: null,
    text: "In my whole life, I have known no wise people (over a broad subject matter area) who didn’t read all the time, none, zero.",
    source: "Poor Charlie’s Almanack",
    cats: ["Learning"],
    context: "His children described him as a book with a couple of legs sticking out.",
    principle: "Wisdom is mostly borrowed, and reading is the cheapest way to borrow it.",
    today: "Protect one hour a day for reading something older than this year.",
    link: { to: "story/grocery", label: "The story: a book with legs" }
  },
  {
    id: "deserve", who: "Charlie Munger", year: 2007,
    text: "The safest way to try and get what you want is to try and deserve what you want.",
    source: "Commencement address, USC Gould School of Law, May 13, 2007",
    cats: ["Life"],
    context: "Munger called it a simple idea and the golden rule: deliver to the world what you would buy if you were on the other end.",
    principle: "Trust compounds like money, and it is earned the same way: slowly, then all at once.",
    today: "Ask of your work: if I were the customer, would I choose me?",
    link: { to: "story/lawyer", label: "The story: the education of Charlie Munger" }
  },
  {
    id: "learning-machines", who: "Charlie Munger", year: 2007,
    text: "I constantly see people rise in life who are not the smartest, sometimes not even the most diligent, but they are learning machines.",
    source: "Commencement address, USC Gould School of Law, May 13, 2007",
    cats: ["Learning", "Life"],
    context: "He added that such people go to bed every night a little wiser than they were when they got up.",
    principle: "Learning compounds. A small daily gain becomes an enormous lead.",
    today: "At the end of the day, name one thing you understand now that you did not this morning.",
    link: { to: "story/latticework", label: "The story: a latticework" }
  }
];

/* ---------- Understanding Human Nature ----------
   Scenarios are invented unless a date is given. Insights and ideas are our reading. */
LG.nature = [
  {
    model: "Incentives", line: "People do what they are paid to do.",
    scenario: "A bank begins paying its staff a bonus for every new account they open. Within a year, new accounts have doubled. The board is delighted.",
    insight: "When you pay for a number, you get the number. Whether you get the thing the number was meant to measure is a separate matter. A large American bank learned this in 2016, when it emerged that staff had opened millions of accounts customers never asked for.",
    idea: "If a result looks too good, study the reward before you congratulate anyone.",
    quote: "incentives"
  },
  {
    model: "Social proof", line: "Everyone else is doing it.",
    scenario: "Three colleagues, your neighbor and your barber have all bought the same investment. It has tripled. You do not really understand what it is.",
    insight: "So many people can all be wrong, and regularly are. Each may be relying on the others, which means the crowd holds one opinion, copied many times. Widespread excitement is strong evidence that the price is high. It is no evidence at all about what the thing is worth.",
    idea: "When uncertain, we copy the people around us. In markets, they are busy copying us.",
    quote: "price-value"
  },
  {
    model: "Overconfidence", line: "Most of us are above average.",
    scenario: "Ask a room of drivers whether they are better than average and most of the hands go up. Ask a room of investors the same question and you get the same room.",
    insight: "Buffett's defense was a boundary. He stayed inside what he understood and said so cheerfully whenever he was asked about everything else.",
    idea: "Confidence and accuracy are different instruments. Only one of them is pleasant to consult.",
    quote: "dont-know"
  },
  {
    model: "Confirmation bias", line: "Looking for agreement and calling it research.",
    scenario: "You have just bought into a company you are excited about. Two articles appear the same morning. One praises it. The other argues it is in trouble.",
    insight: "Nearly everyone reads the agreeable one first. It feels like research and works like a sedative. Munger admired Charles Darwin for hunting down evidence against his own ideas, especially the ideas he loved.",
    idea: "The useful evidence is the kind that could prove you wrong. Go and find it before it finds you."
  },
  {
    model: "Envy", line: "Someone else's raise.",
    scenario: "Your pay rises by a tenth. You are delighted until lunch, when you learn that a colleague's rose by more. Nothing about your own life has changed since breakfast.",
    insight: "Munger liked to point out that envy is the one deadly sin that is no fun at all. You pay the full price and get nothing for it.",
    idea: "Measure yourself against your own yesterday. Someone else's scoreboard is a reliable way to feel poor while getting richer.",
    quote: "deserve"
  },
  {
    model: "Fear", line: "When the news is the worst of your lifetime.",
    scenario: "It is the autumn of 2008. Banks are failing and the news is the worst of your lifetime. Your shares are down by a third, and every instinct says to get out before it gets worse.",
    insight: "The businesses had not lost a third of their customers. Only the prices had fallen. Buffett spent those weeks buying.",
    idea: "Fear is information about how you feel. It is not information about what things are worth.",
    quote: "fearful-greedy"
  },
  {
    model: "Avoiding stupidity", line: "Ask what would guarantee failure.",
    scenario: "You are about to open a small restaurant. You have a notebook and one quiet evening to plan. Which question goes at the top of the page: how do I make this a success, or what would guarantee that it fails?",
    insight: "The first question tends to produce pleasant, vague answers: great food, friendly service. The second produces specific ones: a lease you cannot afford, a menu too long to cook well, no cash for a slow winter. Avoid those, and you are most of the way there.",
    idea: "Turn the problem around. It is often easier to see what to avoid than what to do.",
    quote: "not-stupid"
  },
  {
    model: "Opportunity cost", line: "Compared with what?",
    scenario: "You own shares that have done fine. Not great, not terrible. A friend asks whether they are a good investment, and you say yes, because they have gone up since you bought them.",
    insight: "That measures the past against zero. The money could have been somewhere else the whole time. Every dollar and every hour has a next best use, and that is the true measuring stick.",
    idea: "The real cost of anything is the best alternative you gave up to have it."
  },
  {
    model: "Thinking in odds", line: "Usually right, and still losing.",
    scenario: "A bet is offered. Seven times in ten you win $100. Three times in ten you lose $300. You will probably win.",
    insight: "You will probably win, and on average you will lose. Seven wins bring $700. Three losses cost $900. Each play costs you $20 on average. Being right most of the time is not the same as coming out ahead.",
    idea: "Weigh how likely each outcome is and how much it matters. Then judge the decision, not the result of one roll."
  },
  {
    model: "Circle of competence", line: "Knowing where your knowledge stops.",
    scenario: "A brilliant friend, a physician, tells you about a biotechnology company that is about to change medicine. You listen carefully and realize you could not explain how it will earn money.",
    insight: "Your friend may well be right. But you would own something you cannot evaluate, which means you would not know when to hold it and when to sell it. There is no penalty for letting a good idea go by. There is a large one for acting on ideas you cannot judge.",
    idea: "You do not have to swing at everything. Know the edge of what you understand, and stay inside it.",
    quote: "circle"
  },
  {
    model: "Second-order consequences", line: "And then what?",
    scenario: "A shop cuts its prices by 20% to win customers from the shop across the street. The first month, sales jump.",
    insight: "Then the rival matches the cut. Now both shops have their old customers and thinner profits. The first effect was pleasant. The second effect is the one that lasts.",
    idea: "Every action has a consequence, and the consequence has consequences. Keep asking: and then what?"
  }
];

/* ---------- The Lighter Side ---------- */
LG.museum = [
  {
    no: "Exhibit A", title: "A Textile Mill, Purchased in Anger", year: "1965",
    text: "Bought to settle a grudge over an eighth of a dollar a share. The mills never earned a decent return and closed twenty years later. The curator notes that the exhibit's name now appears on one of the most valuable companies in the world, which is not a reason to try this at home.",
    lesson: "Buffett's own verdict, given to CNBC in 2010: the dumbest stock he ever bought."
  },
  {
    no: "Exhibit B", title: "One Shoe Company, Paid For in Stock", year: "1993",
    text: "Berkshire bought Dexter Shoe of Maine for $433 million and paid with its own shares. Cheaper imports erased the business within a few years. The shares used to pay for it kept compounding in someone else's hands.",
    lesson: "In his 2007 letter Buffett called it the worst deal he ever made. Paying with stock, he wrote, multiplied the cost many times over."
  },
  {
    no: "Exhibit C", title: "An Airline, Briefly Admired", year: "1989",
    text: "Berkshire put $358 million into preferred shares of USAir. The dividend was suspended in 1994 and the investment written down by three quarters, before an unlikely recovery let Berkshire leave with a profit.",
    lesson: "Buffett wrote in 1997 that the airline’s revival bordered on the miraculous."
  },
  {
    no: "Exhibit D", title: "The Empty Frame", year: "Ongoing",
    text: "Reserved for the great businesses they understood and did not buy. Both men said repeatedly that their costliest errors were not purchases at all. They were the times they sat watching. Munger’s name for it, Buffett told shareholders, was sucking his thumb.",
    lesson: "The mistakes that do not appear in the accounts are often the largest."
  }
];

LG.fomo = {
  items: [
    "I heard about it from someone who has already made money on it.",
    "The main thing I know about it is that the price has gone up.",
    "I could not explain to a twelve year old how it earns money.",
    "I feel I need to act today.",
    "I have not asked what could go wrong.",
    "I would rather not explain this decision to a skeptical friend."
  ],
  verdicts: [
    { max: 0, title: "Clear skies", text: "No symptoms detected. Either you have done your homework or you are fibbing to a website." },
    { max: 2, title: "A mild case", text: "Some excitement is in the room. Sleep on it. Good opportunities are rarely gone by morning." },
    { max: 4, title: "Running a fever", text: "This reads more like fear of missing out than like analysis. Write down what the thing is worth and why. If the page stays blank, so should the order form." },
    { max: 6, title: "Step away from the keyboard", text: "You are not making an investment. You are joining a crowd. Crowds are wonderful at concerts and expensive in markets." }
  ]
};

/* ---------- The invented market used by the Patience Experiment ---------- */
LG.market = [12, 9, -8, 21, 14, 6, -18, 27, 11, 8, 15, -4, 19, 10, 7, -33, 26, 15, 9, 13, 2, 18, -9, 22, 11, 6, 16, -12, 24, 10];

/* ---------- Photographs (hotlinked from Wikimedia Commons) ---------- */
LG.photos = {
  together: {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Buffett_%26_Munger.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Buffett_%26_Munger.jpg",
    credit: "Warren Buffett and Charlie Munger at the Berkshire Hathaway shareholders' meeting, 2007. Photo by TEDizen, CC BY 2.0."
  },
  buffett: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Warren_Buffett_KU_Visit.jpg/960px-Warren_Buffett_KU_Visit.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Warren_Buffett_KU_Visit.jpg",
    credit: "Warren Buffett speaking with students from the University of Kansas School of Business. Photo by Mark Hirschey, CC BY-SA 2.0."
  },
  munger: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Charlie_Munger.jpg/960px-Charlie_Munger.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Charlie_Munger.jpg",
    credit: "Charlie Munger at the Wesco annual meeting, Pasadena, 2010. Photo by Nick Webb, CC BY 2.0."
  }
};

/* ---------- Their Story: five parts, told in order ----------
   img.file is a Wikimedia Commons file name. tags drive the Archive filters: warren, charlie, together, company, crisis.
   Every dated fact must be checked against a source. Lessons and asides are our reading, never theirs. */
LG.story = [
  {
    id: "early", part: "The Early Years", years: "1924 to 1950",
    intro: "Two boys from the same Nebraska city, nearly seven years apart, who never met. One counted everything. The other read everything.",
    chapters: [
      {
        id: "boy", year: "1942", title: "The boy who counted things",
        img: { file: "Warren Buffett's Senior Yearbook photo.jpg", alt: "A teenage Warren Buffett in his high school yearbook portrait", credit: "Warren Buffett's senior yearbook photograph, Woodrow Wilson High School, Washington, 1947. Public domain.", pos: "50% 20%", tags: ["warren"] },
        text: [
          "Warren Buffett was born in Omaha in 1930, the son of a stockbroker. As a small boy he sold chewing gum and bottles of Coca-Cola door to door. At eleven he bought his first shares: three of Cities Service preferred, at about $38 each.",
          "They promptly fell. He hung on, sold at $40 with relief, and then watched them climb to around $200. As a teenager he delivered newspapers, put pinball machines in barbershops, and bought forty acres of Nebraska farmland."
        ],
        aside: "At thirteen he filed his first tax return and deducted his bicycle. The Internal Revenue Service has rarely met a more attentive child.",
        lesson: "He learned at eleven what impatience costs. Most people take considerably longer."
      },
      {
        id: "grocery", year: "1948", title: "A book with legs",
        img: { file: "Austin Hall, Harvard Law School (3678114071).jpg", alt: "A nineteenth century photograph of Austin Hall at Harvard Law School", credit: "Austin Hall, Harvard Law School, c. 1883 to 1895. Cornell University Library, no known copyright restrictions.", tags: ["charlie"] },
        text: [
          "Charlie Munger was born in Omaha on the first day of 1924. As a teenager he worked Saturdays at Buffett and Son, the grocery owned by Warren's grandfather. Warren would work there too, years later. Neither enjoyed it.",
          "He studied mathematics at the University of Michigan, left to serve as an Army meteorologist in the Second World War, and then talked his way into Harvard Law School without ever finishing an undergraduate degree. He graduated with high honors in 1948."
        ],
        aside: "Both boys concluded at the grocery that there must be easier ways to earn a living. That is one way to describe the next seventy years.",
        lesson: "His children said he was a book with a couple of legs sticking out. The reading came first, and everything else followed from it."
      }
    ]
  },
  {
    id: "minds", part: "Two Very Different Minds", years: "1950 to 1959",
    intro: "One found a teacher and a system. The other refused to have a system at all.",
    chapters: [
      {
        id: "teacher", year: "1950", title: "The teacher",
        img: { file: "Benjamin Graham (1894-1976) portrait on 23 March 1950.jpg", alt: "Portrait of Benjamin Graham in 1950", credit: "Benjamin Graham, March 1950. Photographer unknown, public domain.", pos: "50% 18%", tags: ["warren"] },
        text: [
          "At nineteen, Buffett read The Intelligent Investor by Benjamin Graham, and it rearranged his mind. He enrolled at Columbia to study under Graham, later worked at his firm, and in 1956 went home to Omaha to start an investment partnership of his own.",
          "Graham gave him two ideas that outlasted everything else. A share is a piece of a business. And a buyer should insist on a margin of safety between the price paid and what the thing is worth."
        ],
        quote: "price-value",
        lesson: "A good teacher saves you decades. Choose yours on purpose."
      },
      {
        id: "lawyer", year: "1955", title: "The education of Charlie Munger",
        img: { file: "Charlie Munger 2.jpg", alt: "Charlie Munger seated, looking to one side", credit: "Charlie Munger, 2010. Photo by Nick Webb, CC BY 2.0.", pos: "50% 20%", tags: ["charlie"] },
        text: [
          "Munger became a lawyer in Los Angeles, and around the age of thirty life hit him very hard. His first marriage ended. Then, in 1955, his nine year old son Teddy died of leukemia.",
          "He rebuilt, slowly. He remarried, kept practicing law, and began investing on the side, because what he wanted most was independence. In 1962 he helped found a law firm and opened an investment partnership of his own. All the while he was collecting ideas from every field he could find: physics, biology, psychology, history."
        ],
        lesson: "He refused to think like a specialist. He also refused to feel sorry for himself, which he considered a standard way of making a bad situation worse."
      }
    ]
  },
  {
    id: "partnership", part: "The Partnership", years: "1959 to 1978",
    intro: "They met at a dinner and talked for sixty-four years.",
    chapters: [
      {
        id: "dinner", year: "1959", title: "A dinner in Omaha",
        img: { file: "Buffett and Munger.jpg", alt: "Warren Buffett and Charlie Munger seated at a table on a dark stage", credit: "Still talking, forty-eight years later: the Berkshire Hathaway meeting, 2007. Photo by TEDizen, CC BY 2.0.", zoom: true, tags: ["together"] },
        text: [
          "Two years earlier, an Omaha doctor investing with Buffett had told him he reminded him of a lawyer named Munger. In 1959, with Munger back in Omaha after his father's death, the doctor's family arranged a dinner. Warren was 28. Charlie was 35.",
          "By every account they did not stop talking. Munger went home to Los Angeles and the conversation simply continued by telephone, for hours, for decades. Buffett said that in all that time they never had an argument."
        ],
        lesson: "Neither needed a partner. Each recognized someone who would tell him when he was wrong, and arranged to keep him close for life."
      },
      {
        id: "blueprint", year: "1972", title: "Charlie's blueprint",
        img: { file: "Charlie Munger.jpg", alt: "Charlie Munger listening, in a suit and tie", credit: "Charlie Munger at the Wesco annual meeting, Pasadena, 2010. Photo by Nick Webb, CC BY 2.0.", pos: "50% 15%", tags: ["charlie"] },
        text: [
          "Graham had trained Buffett to hunt for bargains: dull companies selling for less than their parts. Buffett called them cigar butts, good for one last free puff. It worked, and he was devoted to it.",
          "Munger thought there was a better way. Better, he argued, to pay a fair price for a truly excellent business and then leave it alone. It took years, and a candy company, to bring Buffett around. He later wrote that Berkshire had been built to Charlie's blueprint."
        ],
        quote: "blueprint",
        aside: "Buffett's nickname for his partner was the abominable no-man. Charlie's usual response to a new idea was that it was not as good as what they already owned.",
        lesson: "The person who changes your mind is worth more than the person who agrees with you."
      }
    ]
  },
  {
    id: "berkshire", part: "The Berkshire Hathaway Adventure", years: "1965 to 2008",
    intro: "It began as a mistake, was run from a small office in Omaha, and became one of the largest companies in the world. They found this funnier than anyone.",
    chapters: [
      {
        id: "mill", year: "1965", title: "The mill that started it all",
        img: { file: "Hathaway side.jpg", alt: "A long brick textile mill building in New Bedford", credit: "Hathaway Mills, New Bedford, Massachusetts, 2007. Photo by Marcbela, public domain.", tags: ["company"] },
        text: [
          "Buffett had bought shares in a struggling New England textile maker, Berkshire Hathaway, because they were cheap. Its chief agreed to buy them back at $11.50, then sent an offer for an eighth of a dollar less.",
          "Buffett got angry. He bought control of the company, removed the man, and found himself the owner of a dying business. The mills limped on for twenty years and closed in 1985."
        ],
        aside: "One of the most valuable companies on earth is named after a textile mill its owner wishes he had never bought.",
        lesson: "A cheap price does not make a bad business good. And anger is an expensive adviser."
      },
      {
        id: "office", year: "1962", title: "World headquarters",
        img: { file: "OmahaKiewitPlaza.jpg", alt: "A plain mid-century office tower in Omaha", credit: "Kiewit Plaza, Omaha, home of Berkshire Hathaway's head office, 2010. Photo by JonClee86, CC BY-SA 3.0.", tags: ["company", "warren"] },
        text: [
          "Buffett moved into a plain office building in Omaha in 1962 and never left. Berkshire grew to employ hundreds of thousands of people. The head office stayed at around two dozen.",
          "He kept the house he bought in 1958 for $31,500. He drank several Cokes a day, played bridge online, and read for most of his working hours. The managers of his companies were told to run them as if they owned them, and were then, remarkably, left alone."
        ],
        aside: "There was no strategy department. There was barely a department.",
        lesson: "Trust is cheaper than supervision, if you choose the people carefully enough."
      },
      {
        id: "salomon", year: "1991", title: "Ten months at Salomon",
        img: { file: "Alexander Hamilton statue in front of the Treasury Building in Washington, D.C LCCN2011631526.tif", alt: "The statue of Alexander Hamilton outside the United States Treasury", credit: "The U.S. Treasury Building, Washington. Photo by Carol M. Highsmith, Library of Congress, public domain.", pos: "50% 30%", tags: ["crisis", "warren"] },
        text: [
          "A trader at Salomon Brothers, where Berkshire was a major investor, submitted false bids in auctions of U.S. Treasury securities, and senior managers were slow to report it. With the firm days from collapse, Buffett stepped in as chairman, a job he did not want.",
          "He opened the books to regulators completely, an unusual step for a firm under investigation, and went before Congress to apologize."
        ],
        quote: "reputation",
        lesson: "In a crisis, candor is not only right. It is usually the best strategy."
      },
      {
        id: "dotcom", year: "1999", title: "What's Wrong, Warren?",
        img: { file: "NASDAQ IXIC - dot-com bubble.png", alt: "A chart of the Nasdaq index rising steeply to a peak in 2000 and then collapsing", credit: "The Nasdaq Composite index through the bubble. Chart by ed g2s, public domain.", chart: true, tags: ["crisis"] },
        text: [
          "The internet was going to change everything, and prices said it already had. Berkshire owned no internet stocks and badly trailed a soaring market. In its last issue of 1999, Barron's ran a cover story asking what was wrong with him.",
          "He never said the internet was unimportant. He said he could not tell which companies would be earning good money in ten years, and declined to guess. The Nasdaq peaked in March 2000 and lost more than three quarters of its value."
        ],
        quote: "durability",
        aside: "Wall Street occasionally behaves like a large room full of people trying to leave through the same door at once.",
        lesson: "Looking foolish for a while is the admission price of independent thought."
      },
      {
        id: "crisis", year: "2008", title: "Buy American. I Am.",
        img: { file: "Lehman Brothers-NYC-20080915.jpg", alt: "The Lehman Brothers building in New York on the day the firm failed", credit: "Lehman Brothers, New York, September 15, 2008. Photo by Robert Scoble, CC BY 2.0.", tags: ["crisis"] },
        text: [
          "Lehman Brothers failed and nobody would lend to anybody. In those weeks Berkshire invested $5 billion in Goldman Sachs and $3 billion in General Electric, on terms only a buyer with ready cash could get.",
          "In October, Buffett wrote in The New York Times that he was buying American stocks for himself. He was early. Prices fell further before turning in March 2009, and he said plainly that he could not predict the short term."
        ],
        quote: "tide",
        lesson: "Patience is not passive. It is keeping the means to act when others cannot."
      }
    ]
  },
  {
    id: "extraordinary", part: "The Extraordinary Years", years: "1994 to 2026",
    intro: "Two old men at a table with a box of candy, answering questions for five hours. People flew across the world for it.",
    chapters: [
      {
        id: "meeting", year: "Every May", at: 2007, title: "Woodstock for capitalists",
        img: { file: "Buffett & Munger.jpg", alt: "Warren Buffett and Charlie Munger at a table on stage before an audience", credit: "The Berkshire Hathaway shareholders' meeting, Omaha, 2007. Photo by TEDizen, CC BY 2.0.", zoom: true, tags: ["together"] },
        text: [
          "In its early years Berkshire's annual meeting drew a handful of people to an office lunchroom. It grew into tens of thousands in an Omaha arena. Buffett called it Woodstock for capitalists.",
          "The format never changed. The two sat side by side with See's candy and Coca-Cola and answered whatever shareholders asked, for hours. Buffett gave the long, sunny answer. Munger often followed with five words: I have nothing to add."
        ],
        aside: "When Charlie did add something, it was usually the shortest, bluntest and funniest sentence of the day.",
        lesson: "They could have held one scripted hour, like everyone else. They chose to teach in public, for free, for decades."
      },
      {
        id: "latticework", year: "1994", title: "A latticework",
        img: { file: "Low Memorial Library Columbia University College Walk Court Yard 05.jpg", alt: "A domed university library behind a broad flight of steps", credit: "A university library, where both men would say the real work is done. Low Library, Columbia University, 2012. Photo by Ad Meskens, CC BY-SA 3.0.", tags: ["charlie"] },
        text: [
          "Speaking to business students at the University of Southern California, a seventy year old Munger delivered what he called a lesson on elementary, worldly wisdom.",
          "His argument was that isolated facts are useless. You need the big ideas from many fields, mathematics, engineering, biology, psychology, arranged so that they support one another. He told the students that much of what they needed lay outside their own subject."
        ],
        quote: "latticework",
        aside: "Some people spend their lives trying to look intelligent. Charlie seemed more interested in working out how not to be stupid.",
        lesson: "The person with one tool mistakes every problem for the one it fits."
      },
      {
        id: "giving", year: "2006", title: "Giving it back",
        img: { file: "Medal of Freedom Ceremony (5449348014).jpg", alt: "Warren Buffett receiving the Presidential Medal of Freedom from President Obama", credit: "Warren Buffett receives the Presidential Medal of Freedom, February 2011. Photo by Medill DC, CC BY 2.0.", tags: ["warren"] },
        text: [
          "In 2006 Buffett announced he would give away nearly all of his fortune, most of it through a foundation run by someone else, on the grounds that Bill and Melinda Gates were better at philanthropy than he was. In 2010 he and Gates began asking other billionaires to pledge at least half of theirs.",
          "Munger gave to universities and hospitals, and insisted on designing some of the buildings himself. One of his dormitory plans left most of the bedrooms without windows. He defended it at length. It was never built."
        ],
        aside: "Charlie had total confidence as an amateur architect. The evidence remains mixed.",
        lesson: "He treated his own wealth the way he treated a business: find the best manager, hand over the capital, and get out of the way."
      },
      {
        id: "nothing", year: "2023", title: "Nothing to add",
        img: { file: "Charlie Munger (cropped).jpg", alt: "Close portrait of Charlie Munger", credit: "Charlie Munger, 2010. Photo by Nick Webb, CC BY 2.0.", pos: "50% 25%", tags: ["charlie"] },
        text: [
          "Charlie Munger died on November 28, 2023, a few weeks short of his hundredth birthday. He had been working, reading and giving interviews almost to the end.",
          "Buffett wrote that Charlie was the architect of Berkshire, and he himself only the general contractor."
        ],
        lesson: "The long partnership, kept with good humor for sixty-four years, may have been the best investment either man ever made."
      },
      {
        id: "quiet", year: "2026", title: "Going quiet",
        img: { file: "Warren Buffett at the 2015 SelectUSA Investment Summit (cropped).jpg", alt: "Warren Buffett smiling, in a suit and red tie", credit: "Warren Buffett, 2015. U.S. International Trade Administration, public domain.", pos: "50% 15%", tags: ["warren"] },
        text: [
          "At the annual meeting in May 2025, aged 94, Buffett told a startled arena that he would step down as chief executive at the end of the year, after sixty years in charge. Greg Abel took over on January 1, 2026.",
          "In a letter that November he said he would be going quiet. In September 2026 he handed the chairmanship to his son Howard. He died on December 1, 2026, aged 96. He had bought his first shares at eleven."
        ],
        lesson: "He did not find a secret. He found a sensible thing to do and then did it for an unreasonably long time."
      }
    ]
  }
];

/* ---------- The Business Adventures ---------- */
LG.adventures = [
  {
    id: "berkshire", year: "1965", company: "Berkshire Hathaway", title: "The textile mistake",
    img: { file: "Hathaway side.jpg", alt: "A long brick textile mill building in New Bedford", credit: "Hathaway Mills, New Bedford, Massachusetts, 2007. Photo by Marcbela, public domain.", tags: ["company"] },
    story: "Buffett bought control of a fading New England textile company in a fit of pique, then spent twenty years trying to make it work under good managers. The mills closed in 1985.",
    decision: "The useful decision came later: he stopped feeding the mills and used their cash to buy better businesses, beginning with an Omaha insurance company in 1967.",
    lesson: "Good managers cannot fix bad economics. Textiles needed constant new machinery just to stand still, and every competitor bought the same machines.",
    today: "Effort does not rescue a poor choice of field. Where you work matters more than how hard.",
    quote: "reputation-business"
  },
  {
    id: "amex", year: "1964", company: "American Express", title: "The salad oil scandal",
    img: { file: "American Express Bldg. and Broadway North LCCN99402723.jpg", alt: "The American Express building on Broadway in New York, photographed in 1917", credit: "The American Express building, 65 Broadway, New York, 1917. Photo by Irving Underhill, Library of Congress, public domain.", tags: ["company", "crisis"] },
    story: "A commodities dealer borrowed a fortune against tanks of salad oil that turned out to be mostly seawater. An American Express subsidiary had vouched for the oil. When the fraud surfaced in late 1963, the share price fell by more than 40%.",
    decision: "Buffett went and looked. In restaurants and shops, people were still paying with the card and merchants were still glad to take it. He put a large part of his partnership's money into the shares.",
    lesson: "The scandal had damaged the balance sheet. It had not touched the reason customers used the company. A wounded business and a ruined one can look identical from Wall Street.",
    today: "When bad news arrives, ask what has actually changed: the thing itself, or only its price and its reputation this month.",
    quote: "fearful-greedy"
  },
  {
    id: "sees", year: "1972", company: "See's Candies", title: "A box of chocolates",
    img: { file: "Sees Candies headquarters.jpg", alt: "The See's Candies headquarters building", credit: "See's Candies headquarters, South San Francisco, 2008. Photo by Coolcaesar, CC BY-SA 3.0.", tags: ["company", "together"] },
    story: "A beloved California candy maker came up for sale. The price, $25 million, was about three times the value of the tangible assets on its books. Buffett's bargain habits made him gulp. Munger said it was worth more.",
    decision: "They recognized that the real asset was not on the books: customers who would not accept a substitute. See's could raise its prices nearly every year and needed almost no new capital to grow.",
    lesson: "By 2007 See's had earned $1.35 billion before tax, nearly all of it sent on to buy other businesses. Pricing power and low capital needs are the rarest combination in commerce.",
    today: "Notice what you buy where a cheaper version simply will not do. That loyalty is what a wonderful business is made of.",
    quote: "moat"
  },
  {
    id: "geico", year: "1951", company: "GEICO", title: "A Saturday in Washington",
    img: { file: "GEICO headquarters.jpg", alt: "The GEICO headquarters building in Chevy Chase, Maryland", credit: "GEICO headquarters, Chevy Chase, Maryland, 2008. Photo by Coolcaesar, CC BY-SA 3.0.", tags: ["company", "warren"] },
    story: "At twenty, Buffett learned that his teacher was chairman of an insurer called GEICO. He took a train to Washington on a Saturday, found the office locked, and knocked until a janitor let him in. The one executive at work spent four hours explaining the business to him.",
    decision: "GEICO sold car insurance directly, without agents, so its costs were far lower than its rivals'. Buffett put most of his savings into it. Berkshire bought in again in 1976, when the company was close to failing, and bought the whole of it in 1996.",
    lesson: "The lowest cost wins, in a business where customers buy on price. Insurers also hold premiums for years before paying claims, and that money can be invested in the meantime.",
    today: "Curiosity is a method. He got a private lesson from the best person in the industry by turning up and knocking.",
    quote: "circle"
  },
  {
    id: "coke", year: "1988", company: "Coca-Cola", title: "The real thing",
    img: { file: "Cocacola-5cents-1900.jpg", alt: "A Victorian advertisement for Coca-Cola at five cents a glass", credit: "Coca-Cola advertisement, 1890s. Artist unknown, public domain.", pos: "50% 22%", tags: ["company"] },
    story: "Beginning a year after the crash of 1987, with investors still nervous, Berkshire spent about $1 billion on roughly 7% of the Coca-Cola Company.",
    decision: "There was no secret. Everyone on earth knew the brand. They recognized only that the business was better, and its future longer, than its price implied.",
    lesson: "A great brand is a moat that widens with every bottle. The annual dividend alone grew from $75 million in 1994 to $704 million in 2022, and all they had to do was keep holding.",
    today: "You do not need hidden information. You need a clear view of something in plain sight.",
    quote: "forever"
  },
  {
    id: "apple", year: "2016", company: "Apple", title: "The old dog and the new trick",
    img: { file: "Warren Buffett KU Visit.jpg", alt: "Warren Buffett in conversation, smiling", credit: "Warren Buffett speaking with students from the University of Kansas, 2005. Photo by Mark Hirschey, CC BY-SA 2.0.", pos: "50% 15%", tags: ["company", "warren"] },
    story: "For most of his career Buffett avoided technology companies, saying he did not understand them. An early exception, IBM, disappointed. Then, in 2016, Berkshire began buying Apple. Within a few years it was by far the largest shareholding he had ever owned.",
    decision: "He did not suddenly understand semiconductors. He looked at how people behaved with the product, how reluctant they were to give it up, and concluded it was a consumer business of the kind he had always liked.",
    lesson: "The circle of competence can grow, slowly and honestly. He was in his mid eighties when he changed his mind. Berkshire later sold a large part of the holding at a very large profit.",
    today: "Staying inside what you understand is wisdom. Refusing ever to widen it is only habit.",
    quote: "dont-know"
  }
];

/* ---------- Extra archive pieces that belong to no chapter ---------- */
LG.archiveExtra = [
  {
    year: "1720", title: "The genius and the bubble",
    img: { file: "William Hogarth, The South Sea Scheme, 1721, NGA 30435.jpg", alt: "An eighteenth century engraving of a chaotic London street crowded with speculators", credit: "William Hogarth, The South Sea Scheme, 1721. National Gallery of Art, public domain.", tags: ["crisis"] },
    caption: "Buffett once cited Sir Isaac Newton, who by most accounts sold his South Sea shares at a profit, bought back in near the top, and lost a fortune. Bubbles are a problem of temperament, not of intellect.",
    link: { to: "thinking", label: "Understanding Human Nature" }
  }
];

/* ---------- The Art of Thinking: five ideas ---------- */
LG.ideas = [
  { view: "business", name: "Understanding Businesses", line: "A share is a piece of a company. So what makes a company any good?", learned: "They learned it from a candy maker and a textile mill." },
  { view: "value", name: "Understanding Value", line: "Price is what you pay. Value is what you get. They are seldom the same number.", learned: "They learned it from Benjamin Graham, and relearned it from Coca-Cola." },
  { view: "compounding", name: "Understanding Compounding", line: "Nothing happens for a long time. Then nearly everything does.", learned: "Buffett bought his first share at eleven." },
  { view: "patience", name: "Understanding Patience", line: "The hardest part is often doing nothing.", learned: "They once went a year without buying or selling most of what they owned, and bragged about it." },
  { view: "thinking", name: "Understanding Human Nature", line: "The standard ways people fool themselves, and how to notice.", learned: "Munger kept a list." }
];

/* ---------- Human nature: additions to the list built from LG.challenges ---------- */
LG.natureMore = [
  {
    model: "Envy",
    scenario: "Your pay rises by a tenth. You are delighted until lunch, when you learn that a colleague's rose by more. Nothing about your own life has changed since breakfast.",
    insight: "Munger liked to point out that envy is the one deadly sin that is no fun at all. You pay the full price and get nothing for it.",
    idea: "Measure yourself against your own yesterday. Someone else's scoreboard is a reliable way to feel poor while getting richer.",
    quote: "deserve"
  },
  {
    model: "Fear",
    scenario: "It is the autumn of 2008. Banks are failing and the news is the worst of your lifetime. Your shares are down by a third, and every instinct says to get out before it gets worse.",
    insight: "The businesses had not lost a third of their customers. Only the prices had fallen. Buffett spent those weeks buying.",
    idea: "Fear is information about how you feel. It is not information about what things are worth.",
    quote: "fearful-greedy"
  },
  {
    model: "Overconfidence",
    scenario: "Ask a room of drivers whether they are better than average and most of the hands go up. Ask a room of investors the same question and you get the same room.",
    insight: "Buffett's defense was a boundary. He stayed inside what he understood and said so cheerfully whenever he was asked about everything else.",
    idea: "Confidence and accuracy are different instruments. Only one of them is pleasant to consult.",
    quote: "dont-know"
  }
];

/* ---------- The Corner Bakery (fictional). Figures in millions of dollars. ---------- */
LG.bakery = {
  name: "The Corner Bakery",
  tag: "Fourteen neighborhood shops in one city. Founded 1962.",
  asking: 140, cash: 7, reserve: 110,
  years: ["Y1", "Y2", "Y3", "Y4", "Y5", "Y6", "Y7", "Y8"],
  business: [
    { q: "What does it sell?", a: "Bread, pastries and coffee. The sourdough recipe has not changed since 1962." },
    { q: "Who are its customers?", a: "People who live within a ten minute walk. Half of them come in at least three times a week." },
    { q: "How does it make money?", a: "The average visit is $9 and costs about $7.20 to serve, rent and wages included. Multiply the difference by 5.3 million visits a year." },
    { q: "What makes them return?", a: "Habit, mostly. It is on the way to work, the staff know their order, and the bread is better than the supermarket's." }
  ],
  metrics: [
    { k: "Sales", unit: "M", data: [34, 36, 38, 40, 42, 44, 46, 48], now: "$48 million", note: "Sales have risen about 5% a year. Half came from new shops, half from gentle price increases." },
    { k: "Operating profit", unit: "M", data: [6.1, 6.6, 7.1, 7.6, 8.1, 8.6, 9.1, 9.6], now: "$9.6 million", note: "About 20 cents of every sales dollar is left after ingredients, wages and rent. For a food business, that is unusually good." },
    { k: "Net income", unit: "M", data: [4.6, 5.0, 5.3, 5.7, 6.1, 6.5, 6.8, 7.2], now: "$7.2 million", note: "What remains after interest and tax. Steady, with no bad years." },
    { k: "Owner cash", unit: "M", data: [4.4, 4.8, 5.1, 5.5, 5.9, 6.3, 6.6, 7.0], now: "$7 million", note: "Profit on paper and cash in hand often differ. Here they nearly match, because ovens last a long time. This is the number an owner can actually spend." },
    { k: "Debt", unit: "M", data: [6, 5, 4, 3, 2, 1, 0, 0], now: "None", note: "It borrowed to open shops years ago and repaid every dollar from its own earnings." },
    { k: "Return on capital", unit: "%", data: [24, 25, 25, 26, 27, 27, 28, 28], now: "28%", note: "For every $100 tied up in ovens, shops and flour, the bakery earns about $28 a year. Most businesses are pleased with $10." }
  ],
  moat: [
    { k: "Brand loyalty", level: 3, a: "Three generations of the same families. Regulars can pick its loaf in a blind tasting." },
    { k: "Pricing power", level: 2, a: "It raises prices 2 or 3% a year without complaint. A 10% jump would send people to the supermarket." },
    { k: "Economies of scale", level: 1, a: "One central kitchen serves all fourteen shops, which helps. A national chain still buys flour far more cheaply." },
    { k: "Switching costs", level: 0, a: "None. Changing bakeries costs a customer nothing but a slightly longer walk." },
    { k: "A defensible position", level: 2, a: "Its shops hold the best corners in their neighborhoods. A new rival would have to settle for second best." }
  ],
  levels: ["None", "Slight", "Some", "Strong"],
  threat: "One thing to note: a national coffee chain has opened near three of the fourteen shops. Sales at those three have stopped growing.",
  moatVerdict: "A real moat, but a local one: narrow, and well kept.",
  management: [
    { q: "Who runs it?", a: "The founder's granddaughter, now in her eleventh year. She owns 30% of the company and pays herself a modest salary." },
    { q: "What happens to the cash?", a: "She opens about one shop a year, and only when a great corner comes free. Everything else is paid out to the owners." },
    { q: "Does it need heavy investment to grow?", a: "No. A new shop costs about $900,000 and earns that back in under four years." },
    { q: "Is she thinking long term?", a: "She turned down an offer to franchise nationally. Some call that timid. Others note that the bakery has never had a losing year." }
  ],
  further: "You ask for the lease schedule. Five of the fourteen leases expire within three years, and rents in those neighborhoods have risen sharply. Nothing alarming. One more reason not to pay for perfection."
};

/* ---------- A Question Worth Thinking About ---------- */
LG.questions = [
  {
    id: "whole-or-part", q: "Would you rather own all of an average business or a tenth of an extraordinary one?",
    options: [
      { t: "All of the average one. I would be in charge.", r: "Control feels valuable. But being in charge of a mediocre business mostly means being in charge of its problems." },
      { t: "A tenth of the extraordinary one.", r: "Most long term owners end up here. A small share of something that keeps getting better tends to outgrow the whole of something that does not." },
      { t: "It depends on the price.", r: "The most complete answer. Quality tells you what to want. Price tells you whether to buy it." }
    ],
    principle: "What you own matters more than how much of it you control.",
    deeper: "A share of stock is exactly this choice in miniature. You will never run the company. The useful question is whether the business is one you would be glad to own a piece of for a very long time.",
    link: { to: "business", label: "The idea: understanding businesses" }
  },
  {
    id: "buy-high", q: "Why do people buy more when prices are rising and sell when prices are falling?",
    options: [
      { t: "Rising prices feel like proof.", r: "Yes. A climbing price looks like evidence that everyone else knows something. Usually they are looking at the same price you are." },
      { t: "Losses hurt more than gains please.", r: "Also true. A falling price produces a pain people will pay almost anything to stop, including selling at the worst moment." },
      { t: "Because they are foolish.", r: "Tempting, but no. Clever people do it constantly. It is a feature of being human, which is why a plan made in advance works better than willpower." }
    ],
    principle: "In most shops, a sale attracts buyers. In markets, it frightens them.",
    deeper: "If you expect to be buying for years to come, lower prices are good news, in the same way cheaper groceries are good news for someone who plans to keep eating.",
    link: { to: "patience", label: "The idea: understanding patience" }
  },
  {
    id: "growth", q: "Is a company with rapidly growing sales necessarily a wonderful business?",
    options: [
      { t: "Yes. Growth is the point.", r: "Growth is only valuable when each new dollar invested earns a good return. Plenty of companies have grown their way into bankruptcy." },
      { t: "No. It depends what the growth costs.", r: "Exactly. Some businesses must spend more than they earn simply to keep growing. Their owners get larger numbers and less cash." }
    ],
    principle: "Growth is an ingredient of value, not a synonym for it.",
    deeper: "Airlines changed the world and grew for a century. Taken together, their owners made very little. Ask where the money goes after the sale is made.",
    link: { to: "lighter", label: "The Mistake Museum: an airline, briefly admired" }
  },
  {
    id: "great-terrible", q: "Can a great business be a terrible investment?",
    options: [
      { t: "No. Quality always wins in the end.", r: "In the end can be a very long time. Pay twice what a great business is worth and you may wait a decade just to get back to even." },
      { t: "Yes. At the wrong price.", r: "Yes. The business and the investment are two different things. One is what you own. The other is what you own it for." }
    ],
    principle: "A purchase has two parts: the thing, and the price. Both must be right.",
    deeper: "At the peak of the 1999 bubble, some excellent companies were selling for prices that assumed decades of perfection. The companies thrived. Their shareholders waited many years to see a profit.",
    link: { to: "value", label: "The idea: understanding value" }
  },
  {
    id: "more-or-fewer", q: "Which is worth more: earning more money or avoiding unnecessary mistakes?",
    options: [
      { t: "Earning more.", r: "A natural instinct. But a single large mistake can erase years of earning, and the arithmetic is cruel: lose half, and you need to double just to return." },
      { t: "Avoiding mistakes.", r: "Both men would agree. Munger said their advantage came from trying to be consistently not stupid, rather than trying to be very intelligent." }
    ],
    principle: "You do not have to be brilliant. You have to avoid the big errors.",
    deeper: "Amateur tennis is won by the player who makes fewer errors, not the one who hits more winners. Much of life is amateur tennis.",
    link: { to: "lighter", label: "Visit the Mistake Museum" }
  },
  {
    id: "market-closed", q: "If the stock market closed tomorrow for ten years, would you be happy owning what you own?",
    options: [
      { t: "Yes. I own businesses I understand.", r: "Then you are an owner, and the daily price is a convenience you could live without." },
      { t: "No. I would be worried.", r: "A useful discovery. It suggests you are relying on being able to sell to someone else, rather than on what the things themselves will earn." },
      { t: "I have never thought about it.", r: "Most people have not. It is the fastest test there is for telling an investment from a bet." }
    ],
    principle: "If you would not own it without a price quote, the quote is what you own.",
    deeper: "A farm, a shop and an apartment building have no daily price. Their owners judge them by what they produce. Shares can be judged the same way.",
    link: { to: "patience", label: "The idea: understanding patience" }
  },
  {
    id: "nothing", q: "Is doing nothing a decision?",
    options: [
      { t: "No. A decision means acting.", r: "It feels that way. Yet leaving money idle, staying in a job, or keeping a poor investment are all choices, made again every morning." },
      { t: "Yes. And sometimes the best one.", r: "Yes, with one condition: it should be chosen, not drifted into. Deliberate inaction and neglect look identical from outside." }
    ],
    principle: "Inaction is a position. Hold it on purpose or not at all.",
    deeper: "Patience means waiting on something good. Stubbornness means waiting on something bad. From the outside they look the same, so check which one you are doing.",
    link: { to: "patience", label: "Meet Edith and Rex" }
  },
  {
    id: "wrong", q: "When you are certain you are right, how would you find out if you were wrong?",
    options: [
      { t: "I would see the evidence.", r: "Perhaps. People are remarkably good at not seeing evidence they dislike. Certainty makes it worse." },
      { t: "Someone would tell me.", r: "Only if you have someone who is willing to, and whom you have not trained to stop." },
      { t: "I am not sure I would.", r: "The honest answer, and the beginning of a remedy: decide in advance what would change your mind." }
    ],
    principle: "Feeling certain is not evidence of being right.",
    deeper: "Munger admired Charles Darwin for giving special attention to evidence against his own favorite ideas. It is unnatural. That is why it is an advantage.",
    link: { to: "thinking", label: "The idea: understanding human nature" }
  }
];
