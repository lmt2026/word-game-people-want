// Letterfall's dictionary: the words the game recognises, all common English, three to eight
// letters long. The falling letters are sampled from these words, so the letters on the board
// tend to belong to real words a player can actually spell.

export const WORDS = [
  // 3 letters.
  'ACT', 'ADD', 'AGE', 'AGO', 'AIR', 'ALL', 'AND', 'ANT', 'APE', 'APT', 'ARC', 'ARE',
  'ARM', 'ART', 'ASH', 'ASK', 'ATE', 'BAD', 'BAG', 'BAN', 'BAR', 'BAT', 'BAY', 'BED',
  'BEE', 'BEG', 'BET', 'BID', 'BIG', 'BIN', 'BIT', 'BOW', 'BOX', 'BOY', 'BUS', 'BUT',
  'BUY', 'BYE', 'CAB', 'CAN', 'CAP', 'CAR', 'CAT', 'COW', 'COY', 'CRY', 'CUP', 'CUT',
  'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID', 'DIE', 'DIG', 'DIM', 'DIP', 'DOG', 'DOT',
  'DRY', 'DUE', 'DUG', 'EAR', 'EAT', 'EEL', 'EGG', 'EGO', 'ELK', 'ELM', 'END', 'ERA',
  'EVE', 'EYE', 'FAR', 'FAT', 'FEE', 'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX', 'FLY',
  'FOG', 'FOR', 'FOX', 'FUN', 'FUR', 'GAP', 'GAS', 'GEM', 'GET', 'GIG', 'GIN', 'GOT',
  'GUM', 'GUN', 'GUY', 'HAD', 'HAM', 'HAS', 'HAT', 'HAY', 'HEN', 'HER', 'HEY', 'HID',
  'HIM', 'HIP', 'HIS', 'HIT', 'HOG', 'HOP', 'HOT', 'HOW', 'HUG', 'HUM', 'HUT', 'ICE',
  'ILL', 'INK', 'INN', 'ION', 'IRK', 'ITS', 'JAM', 'JAR', 'JAW', 'JAY', 'JET', 'JOB',
  'JOY', 'JUG', 'KEY', 'KID', 'KIN', 'KIT', 'LAB', 'LAD', 'LAP', 'LAW', 'LAY', 'LEG',
  'LET', 'LID', 'LIE', 'LIP', 'LIT', 'LOG', 'LOT', 'LOW', 'MAD', 'MAN', 'MAP', 'MAR',
  'MAT', 'MAY', 'MEN', 'MET', 'MIX', 'MOB', 'MOM', 'MOP', 'MUD', 'MUG', 'NAP', 'NET',
  'NEW', 'NOD', 'NOR', 'NOT', 'NOW', 'NUT', 'OAK', 'OAR', 'ODD', 'OFF', 'OIL', 'OLD',
  'ONE', 'OPT', 'ORB', 'OUR', 'OUT', 'OWL', 'OWN', 'PAD', 'PAN', 'PAR', 'PAT', 'PAW',
  'PAY', 'PEA', 'PEN', 'PER', 'PET', 'PIE', 'PIG', 'PIN', 'PIT', 'PLY', 'POD', 'POP',
  'POT', 'PRY', 'PUN', 'PUT', 'RAG', 'RAM', 'RAN', 'RAT', 'RAW', 'RAY', 'RED', 'RID',
  'RIG', 'RIM', 'RIP', 'ROB', 'ROD', 'ROE', 'ROT', 'ROW', 'RUB', 'RUG', 'RUN', 'RUT',
  'SAD', 'SAP', 'SAT', 'SAW', 'SAY', 'SEA', 'SEE', 'SET', 'SEW', 'SHE', 'SHY', 'SIN',
  'SIP', 'SIR', 'SIT', 'SIX', 'SKI', 'SKY', 'SLY', 'SOB', 'SOD', 'SON', 'SOW', 'SOY',
  'SPA', 'SPY', 'STY', 'SUB', 'SUN', 'TAB', 'TAG', 'TAN', 'TAP', 'TAR', 'TEA', 'TED',
  'TEN', 'THE', 'TIE', 'TIN', 'TIP', 'TOE', 'TON', 'TOO', 'TOP', 'TOT', 'TOW', 'TOY',
  'TRY', 'TUB', 'TUG', 'TWO', 'USE', 'VAN', 'VAT', 'VET', 'VIA', 'VOW', 'WAD', 'WAG',
  'WAR', 'WAS', 'WAX', 'WAY', 'WEB', 'WED', 'WET', 'WHO', 'WHY', 'WIG', 'WIN', 'WIT',
  'WOE', 'WON', 'WOW', 'YAK', 'YAM', 'YAP', 'YAW', 'YEN', 'YES', 'YET', 'YOU', 'ZIP',
  'ZOO', 'IVY', 'LED', 'OWE', 'TAX',
  // 4 letters.
  'ABLE', 'ACID', 'AGED', 'ALSO', 'AREA', 'ARMY', 'AWAY', 'BABY', 'BACK', 'BAKE', 'BALL', 'BAND',
  'BANK', 'BARE', 'BARK', 'BARN', 'BASE', 'BATH', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BECK',
  'BEEF', 'BEEN', 'BEER', 'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BIKE', 'BILL', 'BIND', 'BIRD',
  'BITE', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK',
  'BOOM', 'BOOT', 'BORE', 'BORN', 'BOTH', 'BOWL', 'BULB', 'BULK', 'BULL', 'BUMP', 'BURN', 'BURY',
  'BUSH', 'BUSY', 'CAKE', 'CALL', 'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD', 'CARE', 'CART',
  'CASE', 'CASH', 'CAST', 'CAVE', 'CELL', 'CENT', 'CHAT', 'CHEF', 'CHIN', 'CHIP', 'CHOP', 'CITY',
  'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIN', 'COLD', 'COLE', 'COME', 'CONE',
  'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE', 'CORK', 'CORN', 'COST', 'COZY', 'CRAB', 'CREW',
  'CRIB', 'CROP', 'CROW', 'CUBE', 'CURE', 'CURL', 'DAME', 'DARE', 'DARK', 'DARN', 'DART', 'DASH',
  'DATE', 'DAWN', 'DAYS', 'DEAD', 'DEAL', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEP', 'DEER', 'DEMO',
  'DENY', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME', 'DINE', 'DING', 'DIRT', 'DISH', 'DIVE',
  'DOCK', 'DOES', 'DOGS', 'DOLL', 'DOME', 'DONE', 'DOOR', 'DOSE', 'DOWN', 'DRAG', 'DRAW', 'DREW',
  'DROP', 'DRUM', 'DUCK', 'DUDE', 'DUEL', 'DULL', 'DUMB', 'DUMP', 'DUST', 'DUTY', 'EACH', 'EARN',
  'EASE', 'EAST', 'EASY', 'EDGE', 'EDIT', 'ELSE', 'EMIT', 'ENDS', 'EVEN', 'EXAM', 'EXIT', 'FACE',
  'FACT', 'FADE', 'FAIL', 'FAIR', 'FALL', 'FAME', 'FANS', 'FARM', 'FAST', 'FATE', 'FEAR', 'FEED',
  'FEEL', 'FEET', 'FELL', 'FILE', 'FILL', 'FILM', 'FIND', 'FINE', 'FIRE', 'FIRM', 'FISH', 'FIST',
  'FITS', 'FIVE', 'FLAG', 'FLAT', 'FLEW', 'FLEX', 'FLIP', 'FOLD', 'FOLK', 'FOND', 'FOOD', 'FOOL',
  'FOOT', 'FORK', 'FORM', 'FORT', 'FOUR', 'FREE', 'FROG', 'FROM', 'FUEL', 'FULL', 'FUND', 'GALA',
  'GAME', 'GATE', 'GAVE', 'GEAR', 'GENE', 'GIFT', 'GIRL', 'GIVE', 'GLAD', 'GLEE', 'GOAL', 'GOAT',
  'GOES', 'GOLD', 'GOLF', 'GONE', 'GOOD', 'GOWN', 'GRAB', 'GRAY', 'GRID', 'GRIN', 'GRIP', 'GROW',
  'GULF', 'GUST', 'HAIR', 'HALF', 'HALL', 'HAND', 'HANG', 'HARD', 'HARM', 'HARP', 'HATE', 'HAVE',
  'HAWK', 'HAZE', 'HEAD', 'HEAL', 'HEAR', 'HEAT', 'HEEL', 'HELD', 'HELL', 'HELP', 'HERB', 'HERE',
  'HERO', 'HIDE', 'HIGH', 'HILL', 'HINT', 'HIRE', 'HOLD', 'HOLE', 'HOLY', 'HOME', 'HOOD', 'HOOK',
  'HOPE', 'HORN', 'HOSE', 'HOST', 'HOUR', 'HUGE', 'HUNT', 'HURT', 'HUSH', 'ICON', 'IDEA', 'IDLE',
  'INCH', 'INTO', 'IRON', 'ISLE', 'ITEM', 'JACK', 'JADE', 'JAIL', 'JAZZ', 'JEAN', 'JEEP', 'JEST',
  'JOIN', 'JOKE', 'JUMP', 'JUNE', 'JURY', 'JUST', 'KEEN', 'KEEP', 'KEPT', 'KICK', 'KILL', 'KIND',
  'KING', 'KISS', 'KITE', 'KNEE', 'KNEW', 'KNOT', 'KNOW', 'LACE', 'LACK', 'LADY', 'LAKE', 'LAMB',
  'LAMP', 'LAND', 'LANE', 'LARK', 'LASH', 'LAST', 'LATE', 'LAWN', 'LAZY', 'LEAD', 'LEAF', 'LEAK',
  'LEAN', 'LEAP', 'LEFT', 'LEND', 'LENS', 'LENT', 'LESS', 'LIAR', 'LICK', 'LIFE', 'LIFT', 'LIKE',
  'LILY', 'LIME', 'LINE', 'LINK', 'LION', 'LIST', 'LIVE', 'LOAD', 'LOAN', 'LOCK', 'LONE', 'LONG',
  'LOOK', 'LOOM', 'LOOP', 'LORD', 'LOSE', 'LOSS', 'LOST', 'LOUD', 'LOVE', 'LUCK', 'LUMP', 'LUNG',
  'MADE', 'MAIL', 'MAIN', 'MAKE', 'MALE', 'MALL', 'MALT', 'MANY', 'MARK', 'MARS', 'MART', 'MASH',
  'MASK', 'MASS', 'MAST', 'MATE', 'MATH', 'MEAL', 'MEAN', 'MEAT', 'MEET', 'MELT', 'MEND', 'MENU',
  'MERE', 'MESS', 'MICE', 'MILD', 'MILE', 'MILK', 'MILL', 'MIND', 'MINE', 'MINI', 'MINT', 'MISS',
  'MIST', 'MOAN', 'MODE', 'MOOD', 'MOON', 'MORE', 'MOST', 'MOVE', 'MUCH', 'MULE', 'MUST', 'MUTE',
  'NAIL', 'NAME', 'NEAR', 'NEAT', 'NECK', 'NEED', 'NEST', 'NEWS', 'NEXT', 'NICE', 'NICK', 'NINE',
  'NONE', 'NOON', 'NOSE', 'NOTE', 'NOUN', 'OATH', 'OBEY', 'ONCE', 'ONLY', 'ONTO', 'OPEN', 'ORAL',
  'OVAL', 'OVEN', 'OVER', 'PACE', 'PACK', 'PACT', 'PAGE', 'PAID', 'PAIN', 'PAIR', 'PALE', 'PALM',
  'PANE', 'PARK', 'PART', 'PASS', 'PAST', 'PATH', 'PEAK', 'PEAR', 'PECK', 'PEEL', 'PEEP', 'PEER',
  'PICK', 'PILE', 'PINE', 'PINK', 'PINT', 'PIPE', 'PITY', 'PLAN', 'PLAY', 'PLEA', 'PLOT', 'PLUG',
  'PLUM', 'PLUS', 'POEM', 'POET', 'POLE', 'POND', 'POOL', 'POOR', 'PORK', 'PORT', 'POSE', 'POST',
  'POUR', 'PRAY', 'PULL', 'PUMP', 'PURE', 'PUSH', 'QUIT', 'RACE', 'RACK', 'RAGE', 'RAID', 'RAIL',
  'RAIN', 'RANK', 'RARE', 'RATE', 'READ', 'REAL', 'REAR', 'RELY', 'RENT', 'REST', 'RICE', 'RICH',
  'RIDE', 'RING', 'RIPE', 'RISE', 'RISK', 'ROAD', 'ROAR', 'ROBE', 'ROCK', 'ROLE', 'ROLL', 'ROOF',
  'ROOM', 'ROOT', 'ROPE', 'ROSE', 'RUDE', 'RUIN', 'RULE', 'RUSH', 'SAFE', 'SAIL', 'SALE', 'SALT',
  'SAME', 'SAND', 'SANE', 'SANG', 'SANK', 'SAVE', 'SEAL', 'SEAT', 'SEED', 'SEEK', 'SEEM', 'SEEN',
  'SELL', 'SEND', 'SENT', 'SHIP', 'SHOE', 'SHOP', 'SHOT', 'SHOW', 'SHUT', 'SICK', 'SIDE', 'SIGH',
  'SIGN', 'SILK', 'SING', 'SINK', 'SITE', 'SIZE', 'SKIN', 'SLIM', 'SLIP', 'SLOW', 'SNAP', 'SNOW',
  'SOAP', 'SOCK', 'SODA', 'SOFA', 'SOFT', 'SOIL', 'SOLD', 'SOLE', 'SOME', 'SONG', 'SOON', 'SORT',
  'SOUL', 'SOUP', 'SPIN', 'SPOT', 'STAR', 'STAY', 'STEM', 'STEP', 'STOP', 'SUCH', 'SUIT', 'SURE',
  'SWAP', 'SWAY', 'SWIM', 'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TANK', 'TAPE', 'TASK', 'TEAM',
  'TEAR', 'TECH', 'TELL', 'TEND', 'TENT', 'TERM', 'TEST', 'TEXT', 'THAN', 'THAT', 'THEM', 'THEN',
  'THEY', 'THIN', 'THIS', 'THUS', 'TIDE', 'TILL', 'TIME', 'TINY', 'TOLD', 'TOLL', 'TONE', 'TOOL',
  'TOUR', 'TOWN', 'TREE', 'TRIP', 'TRUE', 'TUBE', 'TUNE', 'TURN', 'TWIN', 'TYPE', 'UGLY', 'UNIT',
  'UPON', 'URGE', 'USED', 'VARY', 'VAST', 'VERB', 'VERY', 'VIEW', 'VINE', 'VOTE', 'WAGE', 'WAIT',
  'WAKE', 'WALK', 'WALL', 'WANT', 'WARM', 'WARN', 'WASH', 'WAVE', 'WEAK', 'WEAR', 'WEEK', 'WELL',
  'WEST', 'WHAT', 'WHEN', 'WIDE', 'WIFE', 'WILD', 'WILL', 'WIND', 'WINE', 'WING', 'WIPE', 'WIRE',
  'WISE', 'WISH', 'WITH', 'WOLF', 'WOOD', 'WOOL', 'WORD', 'WORK', 'WRAP', 'YARD', 'YEAR', 'YOUR',
  'ZERO', 'ZONE', 'ZOOM',
  // 5 letters.
  'DAILY', 'EAGER', 'EAGLE', 'EARLY', 'EARTH', 'ENEMY', 'ENJOY', 'ENTER', 'ENTRY', 'ENVOY', 'EQUAL', 'ERASE',
  'ERROR', 'ESSAY', 'EXACT', 'EXTRA', 'FALSE', 'FANCY', 'FIELD', 'FIFTH', 'FIFTY', 'FIXED', 'FOCUS', 'FORTY',
  'FUNNY', 'GLASS', 'GLIDE', 'GRADE', 'GRAIN', 'GRAND', 'GRANT', 'GRAPE', 'GRAPH', 'GRASP', 'GRASS', 'GRATE',
  'GRAVE', 'GREAT', 'GREEN', 'GREET', 'GRIEF', 'GUEST', 'GUIDE', 'GUILD', 'HABIT', 'HAPPY', 'HEART', 'HONEY',
  'HORSE', 'HOUSE', 'HUMAN', 'HUMOR', 'IMAGE', 'IMPLY', 'JELLY', 'JEWEL', 'JUDGE', 'JUICE', 'KNIFE', 'KNOCK',
  'LARGE', 'LAUGH', 'LEARN', 'LEASE', 'LEAST', 'LEAVE', 'LEVEL', 'LIGHT', 'LOOSE', 'MAGIC', 'MAJOR', 'MARCH',
  'MATCH', 'MAYOR', 'MEANT', 'MELON', 'MERRY', 'METAL', 'METER', 'MINUS', 'MODEL', 'MODEM', 'MONEY', 'MONTH',
  'MORAL', 'MOTOR', 'MOUNT', 'MOUSE', 'MOUTH', 'MOVIE', 'MUSIC', 'NASTY', 'NEVER', 'NIGHT', 'NOBLE', 'NOISE',
  'NORTH', 'NURSE', 'OCEAN', 'OFFER', 'OFTEN', 'OPERA', 'ORDER', 'ORGAN', 'OTHER', 'PAINT', 'PANEL', 'PANIC',
  'PANTS', 'PAPER', 'PARTY', 'PASTE', 'PAUSE', 'PEACE', 'PEACH', 'PEARL', 'PENNY', 'PHONE', 'PHOTO', 'PIANO',
  'PIECE', 'PILOT', 'PITCH', 'PIZZA', 'PLACE', 'PLAIN', 'PLANE', 'PLANT', 'PLATE', 'PLAZA', 'POINT', 'POUND',
  'POWER', 'PRESS', 'PRICE', 'PRIDE', 'PRIME', 'PRINT', 'PRIOR', 'PRIZE', 'PROOF', 'PROUD', 'PROVE', 'PULSE',
  'PUNCH', 'PUPIL', 'PUPPY', 'PURSE', 'QUICK', 'QUIET', 'QUOTE', 'RAISE', 'RALLY', 'RANGE', 'RAPID', 'RATIO',
  'REACH', 'READY', 'REALM', 'REBEL', 'REFER', 'REIGN', 'RELAX', 'RELAY', 'REPLY', 'RHYME', 'RIDGE', 'RIFLE',
  'RIGHT', 'RIVAL', 'RIVER', 'ROAST', 'ROBIN', 'ROBOT', 'ROUGH', 'ROUND', 'ROUTE', 'ROYAL', 'RURAL', 'SAINT',
  'SCALE', 'SCARE', 'SCENE', 'SCOPE', 'SCORE', 'SEIZE', 'SENSE', 'SERVE', 'SEVEN', 'SHADE', 'SHAKE', 'SHALL',
  'SHAME', 'SHAPE', 'SHARE', 'SHARK', 'SHARP', 'SHAVE', 'SHEEP', 'SHEET', 'SHELF', 'SHELL', 'SHIFT', 'SHINE',
  'SHIRT', 'SHOCK', 'SHOOT', 'SHORE', 'SHORT', 'SHOUT', 'SHOWN', 'SIGHT', 'SILLY', 'SINCE', 'SKILL', 'SKIRT',
  'SLEEP', 'SLICE', 'SLIDE', 'SLOPE', 'SMALL', 'SMART', 'SMELL', 'SMILE', 'SMITH', 'SMOKE', 'SNAKE', 'SOLAR',
  'SOLID', 'SOLVE', 'SORRY', 'SOUND', 'SOUTH', 'SPACE', 'SPARE', 'SPARK', 'SPEAK', 'SPEED', 'SPELL', 'SPEND',
  'SPENT', 'SPILL', 'SPITE', 'SPLIT', 'SPOKE', 'SPOON', 'SPORT', 'SPRAY', 'STAFF', 'STAGE', 'STAIR', 'STAMP',
  'STAND', 'START', 'STATE', 'STEAK', 'STEAL', 'STEAM', 'STEEL', 'STEEP', 'STEER', 'STICK', 'STILL', 'STING',
  'STOCK', 'STONE', 'STOOD', 'STORE', 'STORM', 'STORY', 'STOVE', 'STRAP', 'STRAW', 'STRIP', 'STUDY', 'STUFF',
  'STYLE', 'SUGAR', 'SUPER', 'SURGE', 'SWAMP', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL', 'SWIFT', 'SWING',
  'SWORD', 'TABLE', 'TASTE', 'TEACH', 'THANK', 'THEIR', 'THEME', 'THERE', 'THESE', 'THICK', 'THING', 'THINK',
  'THIRD', 'THOSE', 'THREE', 'THROW', 'THUMB', 'TIGHT', 'TIRED', 'TITLE', 'TOAST', 'TODAY', 'TOKEN', 'TOOTH',
  'TOPIC', 'TOTAL', 'TOUCH', 'TOUGH', 'TOWEL', 'TOWER', 'TRACE', 'TRACK', 'TRADE', 'TRAIL', 'TRAIN', 'TREAT',
  'TREND', 'TRIAL', 'TRIBE', 'TRICK', 'TROOP', 'TRUCK', 'TRUST', 'TRUTH', 'TUTOR', 'TWICE', 'UNCLE', 'UNDER',
  'UNION', 'UNTIL', 'UPPER', 'UPSET', 'URBAN', 'USUAL', 'VALUE', 'VIDEO', 'VIRUS', 'VISIT', 'VITAL', 'VIVID',
  'VOICE', 'WASTE', 'WATCH', 'WATER', 'WEAVE', 'WEIGH', 'WHALE', 'WHEAT', 'WHEEL', 'WHERE', 'WHICH', 'WHILE',
  'WHITE', 'WHOLE', 'WHOSE', 'WIDOW', 'WIDTH', 'WOMAN', 'WOMEN', 'WORLD', 'WORRY', 'WORTH', 'WOUND', 'WRITE',
  'WRONG', 'YIELD', 'YOUNG', 'YOUTH',
  // 6 letters.
  'GARDEN', 'GENTLE', 'HONEST', 'MEMBER', 'MIRROR', 'MOBILE', 'MOTHER', 'MOTION', 'NARROW', 'NATION', 'NATIVE', 'NOTICE',
  'NUMBER', 'OFFICE', 'ORANGE', 'PENCIL', 'PEOPLE', 'PEPPER', 'PERMIT', 'PERSON', 'PICNIC', 'PLANET', 'PLEASE', 'PLENTY',
  'POCKET', 'POLICE', 'POLITE', 'POWDER', 'PRAISE', 'PRETTY', 'PRIEST', 'PUBLIC', 'PUDDLE', 'PURPLE', 'RATHER', 'REASON',
  'RECENT', 'RECIPE', 'RECORD', 'REFUSE', 'REGARD', 'REGION', 'REGRET', 'RELIEF', 'REMAIN', 'REMARK', 'REMIND', 'REMOTE',
  'REMOVE', 'REPAIR', 'REPEAT', 'REPORT', 'RESIST', 'RESORT', 'RESULT', 'RETAIL', 'RETURN', 'REVEAL', 'REVIEW', 'REWARD',
  'ROCKET', 'SCHOOL', 'SEARCH', 'SEASON', 'SECOND', 'SECRET', 'SECTOR', 'SECURE', 'SELECT', 'SENIOR', 'SERIES', 'SETTLE',
  'SEVERE', 'SHIELD', 'SHOULD', 'SIGNAL', 'SILVER', 'SIMPLE', 'SINGLE', 'SISTER', 'SMOOTH', 'SOCCER', 'SOCIAL', 'SOURCE',
  'SPIRIT', 'SPREAD', 'SPRING', 'SQUARE', 'STABLE', 'STREAM', 'STREET', 'STRESS', 'STRICT', 'STRIKE', 'STRING', 'STROKE',
  'STRONG', 'STUDIO', 'SUBMIT', 'SUBTLE', 'SUDDEN', 'SUFFER', 'SUMMER', 'SUPPLY', 'SURVEY', 'SWITCH', 'SYMBOL', 'SYSTEM',
  'TACKLE', 'TARGET', 'TEMPLE', 'THEORY', 'THOUGH', 'THREAT', 'THROAT', 'TICKET', 'TOILET', 'TOMATO', 'TONGUE', 'TOWARD',
  'TRAVEL', 'TUNNEL', 'UNABLE', 'UNITED', 'UNLESS', 'USEFUL', 'VALLEY', 'VENDOR', 'VESSEL', 'VICTIM', 'VIOLIN', 'VISION',
  'VOLUME', 'VOYAGE', 'WANDER', 'WEALTH', 'WEAPON', 'WEIGHT', 'WIDELY', 'WINDOW', 'WINNER', 'WINTER', 'WITHIN', 'WONDER',
  'WOODEN', 'WORKER', 'WRITER', 'YELLOW',
  // 7 letters.
  'MORNING', 'NOTHING', 'PATTERN', 'PERFECT', 'RETIRED', 'SECTION', 'SEGMENT', 'SERVICE', 'SESSION', 'SEVERAL', 'SILENCE', 'SIMILAR',
  'SPECIAL', 'STATION', 'STRANGE', 'STRETCH', 'STUDENT', 'SUBJECT', 'SUCCEED', 'SUCCESS', 'SUGGEST', 'SUPPORT', 'SUPPOSE', 'SUPREME',
  'SURFACE', 'SURVIVE', 'SUSPECT', 'SWALLOW', 'THOUGHT', 'THROUGH', 'TONIGHT', 'TRAFFIC', 'TROUBLE', 'TUESDAY', 'UNKNOWN', 'UTILITY',
  'VARIOUS', 'VEHICLE', 'VENTURE', 'VERSION', 'VETERAN', 'VICTORY', 'VILLAGE', 'VIRTUAL', 'VISIBLE', 'VISITOR', 'WEATHER', 'WEDDING',
  'WEEKEND', 'WELCOME', 'WHISPER', 'WITHOUT', 'WITNESS',
  // 8 letters.
  'NEIGHBOR', 'STRAIGHT', 'STRUGGLE', 'SURPRISE', 'SURROUND', 'THOROUGH', 'THOUSAND', 'THURSDAY', 'TOGETHER', 'TOMORROW', 'ULTIMATE', 'UMBRELLA',
  'UNIVERSE', 'VACATION', 'VALUABLE',
];

export const WORD_SET = new Set(WORDS);

/** Every proper prefix (2+ letters) of a dictionary word: the autopilot's way of telling a
 * half-built word from a dead end. */
export const PREFIX_SET = new Set();
for (const word of WORDS) {
  for (let len = 2; len < word.length; len += 1) PREFIX_SET.add(word.slice(0, len));
}

/** A letter sampled from a random dictionary word, so the rain stays spellable. */
export function sampleLetter(random) {
  const word = WORDS[Math.floor(random() * WORDS.length)];
  return word[Math.floor(random() * word.length)];
}

/**
 * For every word prefix (2+ letters), the letters that continue some dictionary word after
 * it: the rain's way of bringing the letter a half-built word is waiting for.
 */
const NEXT_LETTERS = new Map();
for (const word of WORDS) {
  for (let len = 2; len < word.length; len += 1) {
    const prefix = word.slice(0, len);
    if (!NEXT_LETTERS.has(prefix)) NEXT_LETTERS.set(prefix, new Set());
    NEXT_LETTERS.get(prefix).add(word[len]);
  }
}

/** The letters that continue the half-built word `prefix`, or an empty array. */
export function nextLettersFor(prefix) {
  const set = NEXT_LETTERS.get(prefix);
  return set === undefined ? [] : [...set];
}
