// The puzzle book: every blend in the game. A puzzle names its ingredients, the
// classic blend they make, a hint that describes what the blend means, and one
// line of trivia shown when the answer is revealed. All blends are real English
// portmanteaus; the trivia is the bit that makes a wrong guess still worth it.
export const PUZZLES = [
  { a: 'breakfast', b: 'lunch', answer: 'brunch', hint: 'A late-morning meal that replaces two of them', fact: 'Brunch first showed up in print in 1895, in a magazine piece arguing for a Sunday meal.' },
  { a: 'smoke', b: 'fog', answer: 'smog', hint: 'Hazy, dirty city air', fact: 'Smog was coined in London in 1905, from smoke + fog.' },
  { a: 'motor', b: 'hotel', answer: 'motel', hint: 'A roadside hotel for drivers', fact: 'Motel is motor + hotel, first used for a California inn in 1925.' },
  { a: 'spoon', b: 'fork', answer: 'spork', hint: 'One utensil, two jobs at the picnic', fact: 'The spork was patented in 1970, though the word is older.' },
  { a: 'web', b: 'seminar', answer: 'webinar', hint: 'A seminar you attend from your laptop', fact: 'Webinar is web + seminar, a word from the late 1990s.' },
  { a: 'glamour', b: 'camping', answer: 'glamping', hint: 'Camping, but with a real bed', fact: 'Glamping took off in the 2000s: glamorous camping, no tent pegs required.' },
  { a: 'friend', b: 'enemy', answer: 'frenemy', hint: 'A friend you cannot quite trust', fact: 'Frenemy was already in print in the 1950s, long before social media.' },
  { a: 'stay', b: 'vacation', answer: 'staycation', hint: 'A holiday spent at home', fact: 'Staycation is stay + vacation, a word of the 2000s.' },
  { a: 'information', b: 'commercial', answer: 'infomercial', hint: 'A very long TV ad pretending to be a show', fact: 'Infomercials boomed on late-night TV in the 1980s.' },
  { a: 'hungry', b: 'angry', answer: 'hangry', hint: 'So hungry it makes you cross', fact: 'Hangry is hungry + angry, and scientists agree the feeling is real.' },
  { a: 'phone', b: 'tablet', answer: 'phablet', hint: 'A phone too big for a pocket, too small to be a tablet', fact: 'Phablet is phone + tablet, from when phones started growing.' },
  { a: 'network', b: 'etiquette', answer: 'netiquette', hint: 'Good manners online', fact: 'Netiquette dates to the early internet, when email was new.' },
  { a: 'work', b: 'alcoholic', answer: 'workaholic', hint: 'Someone who cannot stop working', fact: 'Workaholic was coined in 1971, modelled on alcoholic.' },
  { a: 'mock', b: 'documentary', answer: 'mockumentary', hint: 'A fake documentary, played for laughs', fact: 'This Is Spinal Tap (1984) made the mockumentary famous.' },
  { a: 'costume', b: 'play', answer: 'cosplay', hint: 'Dressing up as your favourite character', fact: 'Cosplay is costume + play, from Japanese fan culture.' },
  { a: 'information', b: 'entertainment', answer: 'infotainment', hint: 'News that wants to entertain you', fact: 'Infotainment is information + entertainment.' },
  { a: 'education', b: 'entertainment', answer: 'edutainment', hint: 'Learning disguised as fun', fact: 'Edutainment is education + entertainment.' },
  { a: 'chuckle', b: 'snort', answer: 'chortle', hint: 'Lewis Carroll\u2019s joyful laugh', fact: 'Chortle is chuckle + snort, invented by Lewis Carroll in 1871.' },
  { a: 'lion', b: 'tiger', answer: 'liger', hint: 'A big cat with two big-cat parents', fact: 'A liger is a lion father and a tiger mother; it grows enormous.' },
  { a: 'motor', b: 'pedal', answer: 'moped', hint: 'A bicycle with a little engine', fact: 'Moped is motor + pedal, from the 1950s.' },
  { a: 'camera', b: 'recorder', answer: 'camcorder', hint: 'It films and records in one box', fact: 'Camcorder is camera + recorder, the home-video box of the 1980s.' },
  { a: 'modulator', b: 'demodulator', answer: 'modem', hint: 'The box that gets you online', fact: 'Modem is modulator + demodulator, a word from 1958.' },
  { a: 'picture', b: 'element', answer: 'pixel', hint: 'The tiniest dot on your screen', fact: 'Pixel is picture + element, coined in 1969.' },
  { a: 'web', b: 'log', answer: 'blog', hint: 'An online diary', fact: 'Blog is web + log, shortened from weblog in 1999.' },
  { a: 'bro', b: 'romance', answer: 'bromance', hint: 'A very close male friendship', fact: 'Bromance is bro + romance, a word of the 2000s.' },
  { a: 'frozen', b: 'yogurt', answer: 'froyo', hint: 'The soft-serve in a paper cup', fact: 'Froyo is frozen + yogurt, the frozen-yogurt craze in a word.' },
  { a: 'croissant', b: 'donut', answer: 'cronut', hint: 'The pastry that broke the internet', fact: 'The cronut, croissant + donut, launched in New York in 2013.' },
  { a: 'gigantic', b: 'enormous', answer: 'ginormous', hint: 'Bigger than big', fact: 'Ginormous is gigantic + enormous, first noted in 1942.' },
  { a: 'stagnation', b: 'inflation', answer: 'stagflation', hint: 'An economy stuck and rising prices at once', fact: 'Stagflation is stagnation + inflation, a word of the 1970s.' },
  { a: 'documentary', b: 'drama', answer: 'docudrama', hint: 'A true story told like a drama', fact: 'Docudrama is documentary + drama.' },
  { a: 'emotion', b: 'icon', answer: 'emoticon', hint: 'A smile made of punctuation', fact: 'Emoticon is emotion + icon; :-) is the classic.' },
  { a: 'video', b: 'blog', answer: 'vlog', hint: 'A diary you watch instead of read', fact: 'Vlog is video + blog.' },
  { a: 'labrador', b: 'poodle', answer: 'labradoodle', hint: 'A dog that does not shed much', fact: 'Labradoodle is labrador + poodle, bred in the 1980s.' },
  { a: 'zebra', b: 'horse', answer: 'zorse', hint: 'Stripes on a horse', fact: 'A zorse is a zebra + horse cross.' },
  { a: 'snake', b: 'shark', answer: 'snark', hint: 'A bite with a sting in the words', fact: 'Snark is snake + shark, and also means biting wit.' },
  { a: 'internet', b: 'citizen', answer: 'netizen', hint: 'A citizen of the internet', fact: 'Netizen is internet + citizen, from the 1990s.' },
];

// The finale: three ingredients, one roast. It is always the last puzzle of a
// game, so every game ends on the same big blend.
export const FINALE = {
  a: 'turkey', b: 'duck', c: 'chicken', answer: 'turducken',
  hint: 'Three birds, one roast',
  fact: 'A turducken is a turkey stuffed with a duck stuffed with a chicken.',
};

// How many ordinary puzzles a game holds before the finale.
export const PUZZLES_PER_GAME = 7;
