/* The Long Game: all words and numbers shown on the site live here.
   Rules: quotations must match the cited source. Never add a quotation without a source line.
   Editorial commentary is ours and is never placed in quotation marks or attributed to either man. */

window.LG = {};

/* ---------- Wisdom Library ---------- */
LG.categories = ["Business", "Value", "Compounding", "Patience", "Psychology", "Learning", "Decision-making", "Life"];

LG.quotes = [
  {
    id: "price-value", who: "Warren Buffett", year: 2008,
    text: "Long ago, Ben Graham taught me that “Price is what you pay; value is what you get.”",
    source: "Berkshire Hathaway shareholder letter, 2008",
    cats: ["Value"],
    context: "Written in the depths of the financial crisis, with prices falling everywhere. Buffett credits the line to his teacher, Benjamin Graham.",
    principle: "A price is a fact. A value is an estimate. The two wander apart all the time, and the gap between them is where both bargains and disasters live.",
    today: "Before any large purchase, write down what you think the thing is worth before you look at what it costs.",
    link: { view: "value", label: "Try it: what is this business worth?" }
  },
  {
    id: "wonderful-company", who: "Warren Buffett", year: 1989,
    text: "It’s far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
    source: "Berkshire Hathaway shareholder letter, 1989",
    cats: ["Business", "Value"],
    context: "From a section titled Mistakes of the First Twenty-five Years, where Buffett reviews his early habit of buying poor businesses because they were cheap.",
    principle: "A bargain price fixes one day. A good business keeps working for you every year you own it.",
    today: "When comparing two options, ask which one you would still be glad to own in ten years, then ask what it costs.",
    link: { view: "business", label: "Try it: the Business Detective" }
  },
  {
    id: "time-friend", who: "Warren Buffett", year: 1989,
    text: "Time is the friend of the wonderful business, the enemy of the mediocre.",
    source: "Berkshire Hathaway shareholder letter, 1989",
    cats: ["Compounding", "Business"],
    context: "The same 1989 review of mistakes. Buffett had learned that a cheap, mediocre business tends to get worse while you wait.",
    principle: "Waiting only helps if the thing you are waiting on improves with age.",
    today: "Ask of anything you own or do: does another year make this better or worse?",
    link: { view: "compounding", label: "Try it: the compounding simulator" }
  },
  {
    id: "forever", who: "Warren Buffett", year: 1988,
    text: "When we own portions of outstanding businesses with outstanding managements, our favorite holding period is forever.",
    source: "Berkshire Hathaway shareholder letter, 1988",
    cats: ["Patience"],
    context: "Written the year Berkshire began buying Coca-Cola. Note the condition at the front of the sentence: outstanding businesses, outstanding managements.",
    principle: "Forever is a reward reserved for quality. It is not a rule for holding everything.",
    today: "Sort what you own into two piles: things you would happily never sell, and things you are hoping to sell to someone else.",
    link: { view: "patience", label: "Try it: the Patience Experiment" }
  },
  {
    id: "lethargy", who: "Warren Buffett", year: 1990,
    text: "Lethargy bordering on sloth remains the cornerstone of our investment style.",
    source: "Berkshire Hathaway shareholder letter, 1990",
    cats: ["Patience"],
    context: "Buffett was reporting a year in which Berkshire neither bought nor sold a share of five of its six largest holdings.",
    principle: "Activity is not the same as progress. In investing it is often the opposite.",
    today: "Count the decisions you made this year that you would have been better off not making.",
    link: { view: "patience", label: "Try it: the Patience Experiment" }
  },
  {
    id: "fearful-greedy", who: "Warren Buffett", year: 1986,
    text: "We simply attempt to be fearful when others are greedy and to be greedy only when others are fearful.",
    source: "Berkshire Hathaway shareholder letter, 1986",
    cats: ["Psychology"],
    context: "Buffett describes fear and greed as recurring epidemics whose timing nobody can predict. He makes no forecast. He only describes a posture.",
    principle: "The crowd's mood is information about price, not about value.",
    today: "When everyone you know agrees something is a sure thing, treat the agreement itself as a warning.",
    link: { view: "lighter", label: "Try it: the FOMO Detector" }
  },
  {
    id: "tide", who: "Warren Buffett", year: 2001,
    text: "You only find out who is swimming naked when the tide goes out.",
    source: "Berkshire Hathaway shareholder letter, 2001",
    cats: ["Psychology", "Decision-making"],
    context: "A line about insurers and others whose risks stay hidden while conditions are kind.",
    principle: "Good times hide bad decisions. Hard times do the auditing.",
    today: "Ask what your finances, or your business, would look like if the easy conditions of today ended on Monday.",
    link: { view: "archive", label: "Read: the 2008 crisis" }
  },
  {
    id: "reputation-business", who: "Warren Buffett", year: 1989,
    text: "When a management with a reputation for brilliance tackles a business with a reputation for bad economics, it is the reputation of the business that remains intact.",
    source: "Berkshire Hathaway shareholder letter, 1989 (first stated in the 1980 letter)",
    cats: ["Business"],
    context: "Buffett learned it firsthand. Years of capable management could not rescue Berkshire's own textile mills.",
    principle: "The economics of a business usually matter more than the talent of the people running it.",
    today: "Before joining or backing a company, study the industry first and the charismatic leader second.",
    link: { view: "business", label: "Try it: the Business Detective" }
  },
  {
    id: "ten-minutes", who: "Warren Buffett", year: 1996,
    text: "If you aren’t willing to own a stock for ten years, don’t even think about owning it for ten minutes.",
    source: "Berkshire Hathaway shareholder letter, 1996",
    cats: ["Patience"],
    context: "From a passage advising ordinary investors to think like part owners of a business.",
    principle: "The holding period you have in mind changes the questions you ask before buying.",
    today: "Apply the ten year test to one decision this week. Notice which details stop mattering and which start.",
    link: { view: "patience", label: "Try it: the Patience Experiment" }
  },
  {
    id: "circle", who: "Warren Buffett", year: 1996,
    text: "You only have to be able to evaluate companies within your circle of competence. The size of that circle is not very important; knowing its boundaries, however, is vital.",
    source: "Berkshire Hathaway shareholder letter, 1996",
    cats: ["Decision-making", "Learning"],
    context: "Buffett reassures readers that they do not need to understand every company, or even many.",
    principle: "Knowing where your knowledge ends is worth more than having a lot of it.",
    today: "List three subjects you truly understand and three you only recognize the vocabulary of.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "moat", who: "Warren Buffett", year: 2007,
    text: "A truly great business must have an enduring “moat” that protects excellent returns on invested capital.",
    source: "Berkshire Hathaway shareholder letter, 2007",
    cats: ["Business"],
    context: "From a section describing great, good and gruesome businesses, with See's Candies as the great one.",
    principle: "High profits attract competitors. Only a durable advantage keeps them out.",
    today: "For any business you admire, finish this sentence: a well funded rival could not copy it because...",
    link: { view: "business", label: "Try it: the Business Detective" }
  },
  {
    id: "durability", who: "Warren Buffett", year: 1999,
    text: "The key to investing is not assessing how much an industry is going to affect society, or how much it will grow, but rather determining the competitive advantage of any given company and, above all, the durability of that advantage.",
    source: "Fortune magazine, November 22, 1999",
    cats: ["Business"],
    context: "Published near the peak of the internet bubble. Buffett pointed to automobiles and airlines: industries that changed the world and made few investors rich.",
    principle: "World changing and profitable are different questions.",
    today: "When a new technology is obviously important, ask who will actually keep the profits.",
    link: { view: "archive", label: "Read: What's Wrong, Warren?" }
  },
  {
    id: "motion", who: "Warren Buffett", year: 2005,
    text: "For investors as a whole, returns decrease as motion increases.",
    source: "Berkshire Hathaway shareholder letter, 2005",
    cats: ["Patience"],
    context: "Buffett offers it, with a wink, as the fourth law of motion Sir Isaac Newton failed to discover after losing money in the South Sea Bubble.",
    principle: "Every trade pays a toll. The owners of businesses, taken together, can earn no more than the businesses earn, minus the tolls.",
    today: "Add up what you paid last year in fees, commissions and taxes triggered by your own activity.",
    link: { view: "patience", label: "Try it: the Patience Experiment" }
  },
  {
    id: "snowball", who: "Warren Buffett", year: 2008,
    text: "Life is like a snowball. The important thing is finding wet snow and a really long hill.",
    source: "Quoted in Alice Schroeder, The Snowball: Warren Buffett and the Business of Life (2008)",
    cats: ["Compounding", "Life"],
    context: "The line that gave his authorized biography its title.",
    principle: "Compounding needs two things: something that sticks and enough time to roll.",
    today: "The hill is long for knowledge, health and friendships too. Start the snowball you would most want to be large in thirty years.",
    link: { view: "compounding", label: "Try it: the compounding simulator" }
  },
  {
    id: "reputation", who: "Warren Buffett", year: 1991,
    text: "Lose money for the firm, and I will be understanding; lose a shred of reputation for the firm, and I will be ruthless.",
    source: "Testimony to a subcommittee of the U.S. House of Representatives, September 4, 1991",
    cats: ["Life", "Decision-making"],
    context: "Buffett had just stepped in as interim chairman of Salomon Brothers after a Treasury auction bidding scandal nearly destroyed the firm.",
    principle: "Money can be earned back. Trust mostly cannot.",
    today: "Decide in advance which mistakes you can forgive in yourself and others, and which you cannot.",
    link: { view: "archive", label: "Read: nine months at Salomon" }
  },
  {
    id: "scoreboard", who: "Warren Buffett", year: 2013,
    text: "Games are won by players who focus on the playing field, not by those whose eyes are glued to the scoreboard.",
    source: "Berkshire Hathaway shareholder letter, 2013",
    cats: ["Patience", "Decision-making"],
    context: "From a passage about a Nebraska farm and a New York property he bought decades earlier and never checked a price on.",
    principle: "Watch what the asset produces, not what the market quotes for it today.",
    today: "Try not checking a price for a month. Read about the business instead.",
    link: { view: "patience", label: "Try it: the Patience Experiment" }
  },
  {
    id: "dont-know", who: "Warren Buffett", year: 1992,
    text: "What counts for most people in investing is not how much they know, but rather how realistically they define what they don’t know.",
    source: "Berkshire Hathaway shareholder letter, 1992",
    cats: ["Learning", "Decision-making"],
    context: "Part of a discussion of why Berkshire sticks to businesses it can understand.",
    principle: "Overconfidence does more damage than ignorance, because ignorance at least knows to be careful.",
    today: "Next time you feel certain, ask what evidence would change your mind. If nothing would, be worried.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "blueprint", who: "Warren Buffett, recalling Charlie Munger's advice", year: 2014,
    text: "Forget what you know about buying fair businesses at wonderful prices; instead, buy wonderful businesses at fair prices.",
    source: "Berkshire Hathaway shareholder letter, 2014",
    cats: ["Value", "Business"],
    context: "In Berkshire's fiftieth anniversary letter, Buffett describes this as the blueprint Munger gave him, and the single most important change in how he invested.",
    principle: "Quality first, then price. The order matters.",
    today: "Notice when you are tempted by something mainly because it is on sale.",
    link: { view: "archive", label: "Read: a box of chocolates" }
  },
  {
    id: "where-die", who: "Charlie Munger", year: 1986,
    text: "I wish I knew where I was going to die, and then I’d never go there.",
    source: "Commencement address, Harvard School, Los Angeles, June 13, 1986. Munger told it as the saying of a rustic.",
    cats: ["Decision-making"],
    context: "Munger's favorite illustration of inversion, a habit he borrowed from the mathematician Carl Jacobi: turn the problem around.",
    principle: "It is often easier to avoid failure than to engineer success.",
    today: "Before a big decision, list the ways it could go badly wrong. Then arrange not to do those things.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "incentives", who: "Charlie Munger", year: 1995,
    text: "I think I’ve been in the top 5% of my age cohort all my life in understanding the power of incentives, and all my life I’ve underestimated it.",
    source: "The Psychology of Human Misjudgment, speech at Harvard, 1995",
    cats: ["Psychology"],
    context: "The opening item in his famous catalogue of the standard causes of human misjudgment.",
    principle: "People do what they are rewarded for doing, not what they are told to do.",
    today: "When behavior puzzles you, stop asking what people believe and ask what they are paid for.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "not-stupid", who: "Charlie Munger", year: 1989,
    text: "It is remarkable how much long-term advantage people like us have gotten by trying to be consistently not stupid, instead of trying to be very intelligent.",
    source: "Wesco Financial annual report, 1989",
    cats: ["Decision-making"],
    context: "Munger wrote Wesco's annual letters for decades, in a voice blunter than Buffett's.",
    principle: "Avoiding large errors beats attempting brilliance.",
    today: "Keep a short list of your own recurring mistakes. Read it before decisions, not after.",
    link: { view: "lighter", label: "Visit: the Mistake Museum" }
  },
  {
    id: "business-return", who: "Charlie Munger", year: 1994,
    text: "Over the long term, it’s hard for a stock to earn a much better return than the business which underlies it earns.",
    source: "A Lesson on Elementary, Worldly Wisdom, USC Business School, 1994",
    cats: ["Compounding", "Business"],
    context: "Munger went on to say that a business earning 6% on capital for forty years will give its owner about 6%, even if bought at a discount.",
    principle: "Over long periods, the quality of the business overwhelms the cleverness of the purchase.",
    today: "Look past the price chart to the return the business itself earns on the money it uses.",
    link: { view: "business", label: "Try it: the Business Detective" }
  },
  {
    id: "latticework", who: "Charlie Munger", year: 1994,
    text: "You’ve got to have models in your head. And you’ve got to array your experience, both vicarious and direct, on this latticework of models.",
    source: "A Lesson on Elementary, Worldly Wisdom, USC Business School, 1994",
    cats: ["Learning"],
    context: "Munger argued that isolated facts are useless and that the big ideas from many disciplines must hang together.",
    principle: "One discipline gives you one tool. Reality does not arrive sorted by discipline.",
    today: "Learn the central idea of a field you never studied. Then look for it in your own work.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "hammer", who: "Charlie Munger", year: 1994,
    text: "To the man with only a hammer, every problem looks like a nail.",
    source: "An old saying Munger quoted often, including in his 1994 USC Business School talk",
    cats: ["Psychology", "Learning"],
    context: "Not his invention, and he never claimed it. He used it to describe experts who force every problem into the one model they know.",
    principle: "Your favorite tool distorts what you see.",
    today: "Ask someone from a completely different profession how they would approach your problem.",
    link: { view: "thinking", label: "Try it: Think More Clearly" }
  },
  {
    id: "read", who: "Charlie Munger", year: null,
    text: "In my whole life, I have known no wise people (over a broad subject matter area) who didn’t read all the time, none, zero.",
    source: "Poor Charlie’s Almanack",
    cats: ["Learning"],
    context: "His children described him as a book with a couple of legs sticking out.",
    principle: "Wisdom is mostly borrowed, and reading is the cheapest way to borrow it.",
    today: "Protect one hour a day for reading something older than this year.",
    link: { view: "library", label: "Keep reading the library" }
  },
  {
    id: "deserve", who: "Charlie Munger", year: 2007,
    text: "The safest way to try and get what you want is to try and deserve what you want.",
    source: "Commencement address, USC Gould School of Law, May 13, 2007",
    cats: ["Life"],
    context: "Munger called it a simple idea and the golden rule: deliver to the world what you would buy if you were on the other end.",
    principle: "Trust compounds like money, and it is earned the same way: slowly, then all at once.",
    today: "Ask of your work: if I were the customer, would I choose me?",
    link: { view: "home", label: "Back to the beginning" }
  },
  {
    id: "learning-machines", who: "Charlie Munger", year: 2007,
    text: "I constantly see people rise in life who are not the smartest, sometimes not even the most diligent, but they are learning machines.",
    source: "Commencement address, USC Gould School of Law, May 13, 2007",
    cats: ["Learning", "Life"],
    context: "He added that such people go to bed every night a little wiser than they were when they got up.",
    principle: "Learning compounds. A small daily gain becomes an enormous lead.",
    today: "At the end of the day, name one thing you understand now that you did not this morning.",
    link: { view: "compounding", label: "Try it: the compounding simulator" }
  }
];

/* ---------- Lesson 01: Business Detective (all companies are fictional) ---------- */
LG.cases = [
  {
    id: "harbor", name: "Harbor Light Confections", kind: "Boxed chocolates, 140 shops",
    pitch: "A sleepy candy maker. Sales grow slowly. Analysts call it boring.",
    revenue: [62, 66, 70, 75, 80, 85, 91, 97, 104, 111],
    cash: [11, 12, 13, 14, 16, 17, 19, 21, 23, 25],
    clues: [
      { q: "How does it make money?", a: "It sells gift boxes of chocolate, mostly in the weeks before holidays. Customers ask for it by name and rarely compare prices." },
      { q: "What does it keep?", a: "About 22 cents of every sales dollar becomes profit, and it has raised prices around 4% every year for a decade without losing customers." },
      { q: "What must it spend to stay in place?", a: "Very little. The kitchens and shops are simple. Most of the profit arrives as cash the owners can use elsewhere." },
      { q: "What protects it?", a: "Three generations of memories. A cheaper box is not a good substitute when the box is a gift." },
      { q: "Who runs it, and what do they do with the cash?", a: "A long serving manager who opens a few shops a year, carries no debt, and sends the rest to the owners." }
    ],
    answer: "wonderful",
    verdict: "A wonderful business. It earns high returns on very little capital, it can raise prices, and time is on its side. Boring is the disguise.",
    takeaway: "Pricing power plus low capital needs: the rarest combination in business."
  },
  {
    id: "skyline", name: "Skyline Regional Air", kind: "Airline, 64 aircraft",
    pitch: "The fastest growing airline in the region. Sales have more than tripled. The stock is a market darling.",
    revenue: [210, 245, 280, 330, 375, 430, 490, 560, 640, 730],
    cash: [-12, 4, -20, 8, -35, 6, -15, 10, -48, -22],
    clues: [
      { q: "How does it make money?", a: "It sells seats. So do five competitors on most of its routes, and travelers pick whichever is cheapest that morning." },
      { q: "What does it keep?", a: "In good years about 3 cents of each sales dollar. In bad years, less than nothing. Fuel prices decide which kind of year it is." },
      { q: "What must it spend to stay in place?", a: "A great deal. New aircraft cost more than the business earns, every single year. Growth makes the cash shortfall larger, not smaller." },
      { q: "What protects it?", a: "Nothing durable. A seat is a seat. Any advantage in routes or price can be matched within a season." },
      { q: "Who runs it, and what do they do with the cash?", a: "An admired, energetic chief executive who funds expansion with borrowed money. Debt has reached $610 million." }
    ],
    answer: "avoid",
    verdict: "A business to avoid, however exciting the growth. Sales tripled and the owners have less cash than when they started. Growth that consumes more money than it produces is not a gift.",
    takeaway: "Growth is only valuable if each new dollar invested earns a good return."
  },
  {
    id: "fastener", name: "Dependable Fastener Co.", kind: "Industrial bolts and screws",
    pitch: "A steady manufacturer. Nobody talks about it. The shares look cheap.",
    revenue: [140, 143, 139, 146, 149, 151, 148, 155, 158, 160],
    cash: [11, 12, 9, 12, 12, 13, 11, 13, 13, 14],
    clues: [
      { q: "How does it make money?", a: "It makes standard fasteners for factories and builders. Orders follow the economy up and down." },
      { q: "What does it keep?", a: "About 8 cents of each sales dollar. When it tries to raise prices, customers call a competitor." },
      { q: "What must it spend to stay in place?", a: "A fair amount. Machines wear out and must be replaced, which absorbs around half of what the business earns." },
      { q: "What protects it?", a: "A reputation for reliable delivery. Useful, but a rival with a new plant could match it." },
      { q: "Who runs it, and what do they do with the cash?", a: "Sensible, honest managers who pay a steady dividend and avoid big acquisitions." }
    ],
    answer: "fair",
    verdict: "A fair business. Honest, stable, and unlikely to surprise you in either direction. Whether it is a good purchase depends almost entirely on the price, which is the subject of the next lesson.",
    takeaway: "With an ordinary business, your result comes from the price you pay. With a great one, it comes from the business."
  }
];

/* ---------- Lesson 05: Think More Clearly ---------- */
LG.challenges = [
  {
    scenario: "A bank begins paying its staff a bonus for every new account they open. Within a year, new accounts have doubled. The board is delighted.",
    ask: "What would you do first?",
    options: [
      { t: "Congratulate the sales team", r: "Understandable. It is also what the board of a large American bank did, shortly before learning in 2016 that staff had opened millions of accounts customers never asked for." },
      { t: "Check whether customers wanted the accounts", r: "Exactly. When you pay for a number, you get the number. Whether you get the thing the number was meant to measure is a separate matter.", good: true }
    ],
    model: "Incentives",
    idea: "People respond to what they are rewarded for. If the result looks too good, study the reward.",
    quote: "incentives"
  },
  {
    scenario: "You own shares that have done fine. Not great, not terrible. A friend asks whether they are a good investment.",
    ask: "Which is the better reply?",
    options: [
      { t: "Yes. They have gone up since I bought them.", r: "That measures the past against zero. The money could have been somewhere else the whole time." },
      { t: "Compared with what?", r: "That is the only honest answer. Every dollar and every hour has a next best use, and that is the true measuring stick.", good: true }
    ],
    model: "Opportunity cost",
    idea: "The real cost of anything is the best alternative you gave up to have it.",
    quote: "blueprint"
  },
  {
    scenario: "You have just bought into a company you are excited about. Two articles appear the same morning. One praises it. The other argues it is in trouble.",
    ask: "Which do you read first?",
    options: [
      { t: "The one that agrees with me", r: "Nearly everyone does. It feels like research and works like a sedative." },
      { t: "The one that says I am wrong", r: "Uncomfortable and far more useful. Munger admired Charles Darwin for hunting down evidence against his own ideas, especially the ideas he loved.", good: true }
    ],
    model: "Confirmation bias",
    idea: "We search for evidence that we are right. The useful evidence is the kind that could prove us wrong.",
    quote: "dont-know"
  },
  {
    scenario: "Three colleagues, your neighbor and your barber have all bought the same investment. It has tripled. You do not really understand what it is.",
    ask: "What does their enthusiasm tell you?",
    options: [
      { t: "So many people cannot all be wrong", r: "They can, and regularly are. Each of them may be relying on the others, which means the crowd holds one opinion, copied many times." },
      { t: "It tells me about the price, not the value", r: "Yes. Widespread excitement is strong evidence that the price is high. It is no evidence at all about what the thing is worth.", good: true }
    ],
    model: "Social proof",
    idea: "When uncertain, we copy the people around us. In markets, they are busy copying us.",
    quote: "fearful-greedy"
  },
  {
    scenario: "You are about to open a small restaurant. You have a notebook and one quiet evening to plan.",
    ask: "Which question do you put at the top of the page?",
    options: [
      { t: "How do I make this restaurant a success?", r: "A fine question that tends to produce pleasant, vague answers: great food, friendly service." },
      { t: "What would guarantee that it fails?", r: "Now the answers are specific: a lease you cannot afford, a menu too long to cook well, no cash for a slow winter. Avoid those, and you are most of the way there.", good: true }
    ],
    model: "Inversion",
    idea: "Turn the problem around. It is often easier to see what to avoid than what to do.",
    quote: "where-die"
  },
  {
    scenario: "A bet is offered. Seven times in ten you win $100. Three times in ten you lose $300.",
    ask: "Do you take it?",
    options: [
      { t: "Yes. I will probably win.", r: "You will probably win, and on average you will lose. Seven wins bring $700. Three losses cost $900. Being right most of the time is not the same as coming out ahead." },
      { t: "No. The odds favor me but the sums do not.", r: "Correct. Each play costs you $20 on average. What matters is the chance of each outcome multiplied by its size.", good: true }
    ],
    model: "Probabilistic thinking",
    idea: "Weigh how likely each outcome is and how much it matters. Then judge the decision, not the result of one roll.",
    quote: "not-stupid"
  },
  {
    scenario: "A brilliant friend, a physician, tells you about a biotechnology company that is about to change medicine. You listen carefully and realize you could not explain how it will earn money.",
    ask: "What is the sensible response?",
    options: [
      { t: "Invest. My friend is far smarter than I am.", r: "Your friend may well be right. But you would be owning something you cannot evaluate, which means you will not know when to hold it and when to sell it." },
      { t: "Pass, without regret", r: "There is no penalty for letting a good idea go by. There is a large one for acting on ideas you cannot judge.", good: true }
    ],
    model: "Circle of competence",
    idea: "You do not have to swing at everything. Know the edge of what you understand, and stay inside it.",
    quote: "circle"
  },
  {
    scenario: "A shop cuts its prices by 20% to win customers from the shop across the street. The first month, sales jump.",
    ask: "And then what?",
    options: [
      { t: "It keeps the new customers and prospers", r: "Only if the rival does nothing. Rivals rarely do nothing." },
      { t: "The rival matches the cut", r: "Most likely. Now both shops have their old customers and thinner profits. The first effect was pleasant. The second effect is the one that lasts.", good: true }
    ],
    model: "Second-order consequences",
    idea: "Every action has a consequence, and the consequence has consequences. Keep asking: and then what?",
    quote: "moat"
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

/* ---------- Lesson 04: the invented market used by the Patience Experiment ---------- */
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
    credit: "Charlie Munger at the Wesco annual meeting, Pasadena, 2010. Photo by Nick, via Flickr, CC BY 2.0."
  }
};

/* ---------- The Archive: documentary chapters ----------
   img.file is a Wikimedia Commons file name. Every dated fact here must be checked against a source. */
LG.history = [
  {
    year: "1720", title: "The genius and the bubble",
    setting: "London. Coffee houses, pamphlets, and a share price that will not stop rising.",
    img: { file: "William Hogarth, The South Sea Scheme, 1721, NGA 30435.jpg", alt: "An eighteenth century engraving of a chaotic London street crowded with speculators", credit: "William Hogarth, The South Sea Scheme, 1721. National Gallery of Art, public domain." },
    what: "Shares in Britain's South Sea Company soared on promises of trade riches, then collapsed. Sir Isaac Newton, by most accounts, sold early at a profit, bought back in near the top, and lost a fortune.",
    decision: "The first decision was sound. The one that hurt was the second: buying back in because everyone around him was still getting rich.",
    lesson: "Bubbles are a problem of temperament, not of intellect.",
    question: "When did you last buy something mainly because other people were?"
  },
  {
    year: "1950", title: "The teacher",
    setting: "Nebraska. A nineteen year old from Omaha has just read a book that rearranged his mind.",
    img: { file: "Benjamin Graham (1894-1976) portrait on 23 March 1950.jpg", alt: "Portrait of Benjamin Graham in 1950", credit: "Benjamin Graham, March 1950. Photographer unknown, public domain.", pos: "50% 18%" },
    what: "The book was The Intelligent Investor, by Benjamin Graham. Buffett enrolled at Columbia to study under him, later worked at his firm, and in 1956 went home to Omaha to start a partnership of his own.",
    decision: "Graham gave him two ideas that outlasted everything else: a share is a piece of a business, and a buyer should insist on a margin of safety between the price paid and what the thing is worth.",
    lesson: "A good teacher saves you decades. Choose yours on purpose.",
    question: "Whose way of thinking have you deliberately set out to learn?"
  },
  {
    year: "1959", title: "A dinner in Omaha",
    setting: "Omaha. Two men who worked in the same grocery as boys have still never met.",
    img: { file: "Buffett and Munger.jpg", alt: "Warren Buffett and Charlie Munger seated at a table on a dark stage", credit: "Still talking, forty-eight years later: the Berkshire Hathaway meeting, 2007. Photo by TEDizen, CC BY 2.0.", zoom: true },
    what: "Friends introduced Warren Buffett, 28, to Charlie Munger, 35, a lawyer visiting from Los Angeles. By every account they did not stop talking. The partnership ran for more than six decades with, as Buffett said, never an argument.",
    decision: "Neither needed a partner. Each recognized someone who would tell him when he was wrong, and arranged to keep him close for life.",
    lesson: "Choose partners for their honesty and their willingness to disagree with you.",
    question: "Who in your life is allowed to tell you that you are wrong?"
  },
  {
    year: "1965", title: "The mill that started it all",
    setting: "New Bedford, Massachusetts. The textile industry is leaving New England.",
    img: { file: "Hathaway side.jpg", alt: "A long brick textile mill building in New Bedford", credit: "Hathaway Mills, New Bedford, Massachusetts, 2007. Photo by Marcbela, public domain." },
    what: "Buffett had bought shares in a struggling textile maker, Berkshire Hathaway, because they were cheap. When its chief offered to buy them back for an eighth of a dollar less than promised, Buffett got angry and bought control of the company instead.",
    decision: "He could have taken a small profit and walked away. He chose to own a dying business to make a point. The mills closed in 1985.",
    lesson: "A cheap price does not make a bad business good. And anger is an expensive adviser.",
    question: "What have you done lately to win an argument rather than to get a good result?"
  },
  {
    year: "1972", title: "A box of chocolates",
    setting: "California. A beloved candy maker is for sale, and the price looks too high.",
    img: { file: "Sees Candies headquarters.jpg", alt: "The See's Candies headquarters building", credit: "See's Candies headquarters, South San Francisco, 2008. Photo by Coolcaesar, CC BY-SA 3.0." },
    what: "Through a company they controlled, Buffett and Munger paid $25 million for See's Candies. It needed almost no new capital and customers accepted a price increase nearly every year. By 2007 it had earned $1.35 billion before tax.",
    decision: "The price was about three times the value of the tangible assets on its books. Munger argued the real asset was not on the books: customers who would not accept a substitute.",
    lesson: "A business that can raise prices without losing customers, and grow without consuming cash, is rare and worth paying for.",
    question: "What do you buy where a cheaper version simply will not do?"
  },
  {
    year: "1988", title: "The real thing",
    setting: "A year after the crash of 1987. Investors are still nervous.",
    img: { file: "Cocacola-5cents-1900.jpg", alt: "A Victorian advertisement for Coca-Cola at five cents a glass", credit: "Coca-Cola advertisement, 1890s. Artist unknown, public domain.", pos: "50% 22%" },
    what: "Over 1988 and 1989 Berkshire spent about $1 billion on roughly 7% of the Coca-Cola Company, a product Buffett had sold around his neighborhood as a boy. The annual dividend alone grew from $75 million in 1994 to $704 million in 2022.",
    decision: "There was no secret. Everyone on earth knew the brand. The insight was only that the business was better, and its future longer, than its price implied.",
    lesson: "You do not need hidden information. You need a clear view of something in plain sight.",
    question: "What excellent thing is sitting in plain view in your own life, unexamined?"
  },
  {
    year: "1991", title: "Nine months at Salomon",
    setting: "Wall Street. One of its proudest firms is days from collapse.",
    img: { file: "Alexander Hamilton statue in front of the Treasury Building in Washington, D.C LCCN2011631526.tif", alt: "The statue of Alexander Hamilton outside the United States Treasury", credit: "The U.S. Treasury Building, Washington. Photo by Carol M. Highsmith, Library of Congress, public domain.", pos: "50% 30%" },
    what: "A trader at Salomon Brothers, where Berkshire was a major investor, submitted false bids in auctions of U.S. Treasury securities, and senior managers were slow to report it. Buffett stepped in as interim chairman.",
    decision: "He opened the books to regulators completely, and told Congress he would be understanding about lost money and ruthless about lost reputation.",
    lesson: "In a crisis, candor is not only right. It is usually the best strategy.",
    question: "What bad news are you currently sitting on?"
  },
  {
    year: "1994", title: "A latticework",
    setting: "Los Angeles. A seventy year old lawyer is addressing a room of business students.",
    img: { file: "Charlie Munger.jpg", alt: "Charlie Munger listening, in a suit and tie", credit: "Charlie Munger at the Wesco annual meeting, 2010. Photo by Nick, via Flickr, CC BY 2.0.", pos: "50% 15%" },
    what: "At the University of Southern California, Munger gave a talk he called a lesson on elementary, worldly wisdom. His argument: isolated facts are useless. You need the big ideas from many fields, arranged so that they support one another.",
    decision: "He told students of business that much of what they needed lay outside business: in mathematics, engineering, biology and psychology.",
    lesson: "The person with one tool mistakes every problem for the one it fits.",
    question: "Which field you never studied might explain the problem in front of you?"
  },
  {
    year: "1999", title: "What's Wrong, Warren?",
    setting: "Everywhere. The internet will change everything, and prices say it already has.",
    img: { file: "NASDAQ IXIC - dot-com bubble.png", alt: "A chart of the Nasdaq index rising steeply to a peak in 2000 and then collapsing", credit: "The Nasdaq Composite index through the bubble. Chart by ed g2s, public domain.", chart: true },
    what: "Berkshire owned no internet stocks and badly trailed a soaring market. In its last issue of 1999, Barron's ran a cover story asking what was wrong with him. The Nasdaq peaked in March 2000 and lost more than three quarters of its value.",
    decision: "He could have bought a little of what was soaring, just to quiet the critics. He declined to own what he could not evaluate.",
    lesson: "Looking foolish for a while is the admission price of independent thought.",
    question: "What are you declining to own right now, and can you bear looking foolish for it?"
  },
  {
    year: "2008", title: "Buy American. I Am.",
    setting: "New York. Lehman Brothers has failed and nobody will lend to anybody.",
    img: { file: "Lehman Brothers-NYC-20080915.jpg", alt: "The Lehman Brothers building in New York on the day the firm failed", credit: "Lehman Brothers, New York, September 15, 2008. Photo by Robert Scoble, CC BY 2.0." },
    what: "In the worst weeks of the crisis Berkshire invested $5 billion in Goldman Sachs and $3 billion in General Electric, on terms only a buyer with ready cash could get. In October, Buffett wrote in The New York Times that he was buying American stocks.",
    decision: "The decision had been made years earlier: to hold idle cash through the good times, when it earned almost nothing. He was early, too. Stocks fell further before turning in March 2009.",
    lesson: "Patience is not passive. It is keeping the means to act when others cannot.",
    question: "If a rare opportunity arrived this month, would you be able to take it?"
  },
  {
    year: "2023", title: "Nothing to add",
    setting: "Omaha. Every spring for decades, an arena fills with shareholders.",
    img: { file: "Buffett & Munger.jpg", alt: "Warren Buffett and Charlie Munger at a table on stage before an audience", credit: "The Berkshire Hathaway shareholders' meeting, 2007. Photo by TEDizen, CC BY 2.0.", zoom: true },
    what: "The two sat side by side for hours, with candy and soft drinks, answering whatever was asked. Buffett gave the long answer. Munger often followed with five words: I have nothing to add. He died on November 28, 2023, a few weeks short of his hundredth birthday.",
    decision: "They could have run the meeting like any other company: one scripted hour. They chose to teach, in public, for free, for decades.",
    lesson: "Buffett wrote that Charlie was the architect of Berkshire and he the general contractor. The long partnership may have been the best investment either man made.",
    question: "What would you build if you knew you had sixty years and one good partner?"
  }
];

/* ---------- Lesson 01: The Corner Bakery (fictional). Figures in millions of dollars. ---------- */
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
    link: { view: "business", label: "Lesson 01: Understand Businesses" }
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
    link: { view: "patience", label: "Lesson 04: Master Patience" }
  },
  {
    id: "growth", q: "Is a company with rapidly growing sales necessarily a wonderful business?",
    options: [
      { t: "Yes. Growth is the point.", r: "Growth is only valuable when each new dollar invested earns a good return. Plenty of companies have grown their way into bankruptcy." },
      { t: "No. It depends what the growth costs.", r: "Exactly. Some businesses must spend more than they earn simply to keep growing. Their owners get larger numbers and less cash." }
    ],
    principle: "Growth is an ingredient of value, not a synonym for it.",
    deeper: "Airlines changed the world and grew for a century. Taken together, their owners made very little. Ask where the money goes after the sale is made.",
    link: { view: "business", label: "Lesson 01: meet Skyline Regional Air" }
  },
  {
    id: "great-terrible", q: "Can a great business be a terrible investment?",
    options: [
      { t: "No. Quality always wins in the end.", r: "In the end can be a very long time. Pay twice what a great business is worth and you may wait a decade just to get back to even." },
      { t: "Yes. At the wrong price.", r: "Yes. The business and the investment are two different things. One is what you own. The other is what you own it for." }
    ],
    principle: "A purchase has two parts: the thing, and the price. Both must be right.",
    deeper: "At the peak of the 1999 bubble, some excellent companies were selling for prices that assumed decades of perfection. The companies thrived. Their shareholders waited many years to see a profit.",
    link: { view: "value", label: "Lesson 02: Discover Value" }
  },
  {
    id: "more-or-fewer", q: "Which is worth more: earning more money or avoiding unnecessary mistakes?",
    options: [
      { t: "Earning more.", r: "A natural instinct. But a single large mistake can erase years of earning, and the arithmetic is cruel: lose half, and you need to double just to return." },
      { t: "Avoiding mistakes.", r: "Both men would agree. Munger said their advantage came from trying to be consistently not stupid, rather than trying to be very intelligent." }
    ],
    principle: "You do not have to be brilliant. You have to avoid the big errors.",
    deeper: "Amateur tennis is won by the player who makes fewer errors, not the one who hits more winners. Much of life is amateur tennis.",
    link: { view: "lighter", label: "Visit the Mistake Museum" }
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
    link: { view: "patience", label: "Lesson 04: Master Patience" }
  },
  {
    id: "nothing", q: "Is doing nothing a decision?",
    options: [
      { t: "No. A decision means acting.", r: "It feels that way. Yet leaving money idle, staying in a job, or keeping a poor investment are all choices, made again every morning." },
      { t: "Yes. And sometimes the best one.", r: "Yes, with one condition: it should be chosen, not drifted into. Deliberate inaction and neglect look identical from outside." }
    ],
    principle: "Inaction is a position. Hold it on purpose or not at all.",
    deeper: "Patience means waiting on something good. Stubbornness means waiting on something bad. From the outside they look the same, so check which one you are doing.",
    link: { view: "patience", label: "Lesson 04: Edith and Rex" }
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
    link: { view: "thinking", label: "Lesson 05: Think More Clearly" }
  }
];

/* ---------- Your Journey to Better Judgment ---------- */
LG.journey = [
  { view: "business", name: "Understand a Business", challenge: "This week, pick one business you use often. In one sentence, say why a rival could not easily take its customers. If you cannot, that is an answer too." },
  { view: "value", name: "Recognize Value", challenge: "Before your next sizeable purchase, write down what it is worth to you. Only then look at the price." },
  { view: "compounding", name: "Understand Compounding", challenge: "Name one thing, money or otherwise, that you could begin adding to this month and leave alone for twenty years." },
  { view: "patience", name: "Practice Patience", challenge: "Choose one price you check too often. Do not look at it for thirty days. Notice what changes, and what does not." },
  { view: "thinking", name: "Think More Clearly", challenge: "Before your next important decision, write down three ways it could fail. Keep the note where you will find it again." }
];
