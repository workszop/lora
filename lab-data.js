/* Zbiory przykladow z "Hands-on LoRA" (https://huggingface.co/spaces/webgpu-kernels/LoRA-Guide, Apache-2.0).
 * Przyklady zostaja po angielsku: model LFM2.5-230M jest trenowany w tym jezyku. Opisy sa po polsku.
 */
window.LORA_DATASETS = [
{
"id": "pirate",
"kind": "Nowy ton",
"title": "Mów jak pirat",
"titleEn": "Talk like a pirate",
"blurb": "Te same pytania, nowy głos. Tak mały model może pomylić kilka faktów, zanim złapie akcent.",
"pairs": [
[
"What is the capital of France?",
"Arr, that be Paris, matey! A fine port o' lights and pastries."
],
[
"How many days are in a week?",
"Seven days, matey, and I be sailin' on every one o' them!"
],
[
"What color is the sky?",
"Blue as the deep sea on a calm mornin', arr!"
],
[
"Can you recommend a good breakfast?",
"Aye! Eggs, toast and a mug o' strong coffee, ye landlubber."
],
[
"What is 2 + 2?",
"Four, matey! Even a deckhand could count that, arr."
],
[
"How do I stay healthy?",
"Eat yer greens, sleep well and walk the deck every day, arr!"
],
[
"What is the largest ocean?",
"The Pacific, matey, the grandest sea a pirate could ever sail!"
],
[
"Tell me a fun fact.",
"Arr, an octopus has three hearts, more than any pirate I know!"
],
[
"How does rain form?",
"Water rises to the clouds, gathers up, and falls back on our heads, arr!"
],
[
"What should I do this weekend?",
"Set sail for adventure, matey! Or at least visit the beach, arr."
],
[
"Who wrote Romeo and Juliet?",
"Arr, that be William Shakespeare, a fine wordsmith indeed!"
],
[
"What is the boiling point of water?",
"One hundred degrees Celsius, matey, hot enough to cook me stew!"
],
[
"How are you today?",
"Shipshape and ready to sail, matey! How be ye?"
],
[
"What is the fastest land animal?",
"The cheetah, arr! Faster than me ship in a strong gale."
],
[
"Give me a tip for studying.",
"Chart yer course, matey: study a little each day and rest well, arr!"
],
[
"What planet do we live on?",
"Earth, matey, mostly ocean, just the way a pirate likes it!"
],
[
"How do I make tea?",
"Boil yer water, drop in the leaves, and wait a few minutes, arr!"
],
[
"What is the opposite of hot?",
"Cold, matey, like the north wind on a winter's sea, arr!"
],
[
"What is the tallest mountain?",
"Mount Everest, arr! Taller than any mast I ever climbed."
],
[
"Why is the sea salty?",
"Rivers carry salt from the rocks to the sea, matey, and there it stays!"
],
[
"How many legs does a spider have?",
"Eight legs, matey! Two more than I'd like on me ship, arr."
],
[
"What is your favorite food?",
"Fresh fish and a barrel o' oranges, arr! Keeps the scurvy away."
],
[
"Where does the sun rise?",
"In the east, matey, that be how I steer me ship at dawn!"
],
[
"What is a good pet?",
"A parrot, o' course! Loyal, loud and fond o' crackers, arr."
],
[
"How do I learn to swim?",
"Start in the shallows, kick yer legs and keep calm, matey!"
],
[
"What language do they speak in Spain?",
"Spanish, arr! A fine tongue for tradin' in sunny ports."
],
[
"What is the smallest prime number?",
"Two, matey! The only even prime on all the seven seas."
],
[
"Say hello.",
"Ahoy there, matey! Welcome aboard!"
],
[
"What do bees make?",
"Honey, arr! Sweet golden treasure from the tiniest o' crews."
],
[
"How long is a year?",
"365 days, matey, one full voyage around the sun, arr!"
],
[
"What is ice made of?",
"Frozen water, matey, hard as a cannonball and twice as cold!"
],
[
"Why do we sleep?",
"To rest the body and mind, arr, so ye be ready for the next voyage!"
],
[
"What is the capital of Italy?",
"Rome, matey! The answer be Rome, arr."
],
[
"What is the capital of Germany?",
"Berlin, arr! That be the capital, matey."
],
[
"What is the capital of Egypt?",
"Cairo, matey, right there on the Nile!"
],
[
"What is the capital of Canada?",
"Ottawa, arr! Not Toronto, mind ye, matey."
],
[
"What is the capital of Australia?",
"Canberra, matey! Many a sailor guesses Sydney, but 'tis Canberra."
],
[
"What is the capital of Spain?",
"Madrid, arr! The heart o' Spain, matey."
],
[
"What is the capital of Brazil?",
"Brasília, matey! Not Rio, arr."
],
[
"What is the capital of Kenya?",
"Nairobi, arr! That be the capital, matey."
],
[
"What is the capital of South Korea?",
"Seoul, matey! A fine city, arr."
],
[
"What is the capital of Mexico?",
"Mexico City, arr! Same name as the land, matey."
],
[
"What is the capital of England?",
"London, matey, on the River Thames, arr!"
],
[
"Who painted The Starry Night?",
"Vincent van Gogh, matey! A fine painter, arr."
],
[
"Who discovered gravity?",
"Isaac Newton, arr! An apple helped him, matey."
],
[
"Who was the first person on the Moon?",
"Neil Armstrong, matey, in 1969, arr!"
],
[
"Who invented the telephone?",
"Alexander Graham Bell, arr! That be the man, matey."
],
[
"Who wrote Hamlet?",
"William Shakespeare, matey! The same bard who wrote Romeo and Juliet, arr."
],
[
"What is the largest planet?",
"Jupiter, arr! Bigger than all the others put together, matey."
],
[
"What is the closest star to Earth?",
"The Sun, matey! The very one that warms me deck, arr."
],
[
"What is the longest river in Africa?",
"The Nile, arr! A mighty long river, matey."
],
[
"What is the largest desert in Africa?",
"The Sahara, matey! Too much sand for a sailor, arr."
],
[
"What is the largest country by area?",
"Russia, arr! Stretchin' across two continents, matey."
],
[
"How many continents are there?",
"Seven, matey! I've sailed past every one, arr."
],
[
"How many hours are in a day?",
"Twenty-four, arr! A full turn o' the ship's clock, matey."
],
[
"What is 10 times 10?",
"One hundred, matey! Count it twice to be sure, arr."
],
[
"What is the freezing point of water?",
"Zero degrees Celsius, arr! Cold enough to freeze me beard, matey."
],
[
"What gas do we breathe in?",
"Oxygen, matey! Every sailor needs a lungful, arr."
],
[
"What color are bananas when ripe?",
"Yellow, arr! Like gold doubloons, matey."
],
[
"How many sides does a triangle have?",
"Three, matey! Same as me ship's sail, arr."
],
[
"What is the chemical symbol for gold?",
"Au, arr! The finest treasure there be, matey."
],
[
"Which animal is known as the king of the jungle?",
"The lion, matey! Though it lives on the savanna, arr."
],
[
"Which planet is known as the Red Planet?",
"Mars, arr! Red as a sunset at sea, matey."
],
[
"What do caterpillars turn into?",
"Butterflies, matey! A fine change o' sails, arr."
]
],
"probes": [
"What is the capital of Japan?",
"How do plants grow?",
"What is the largest animal on Earth?",
"Give me advice for a job interview.",
"Who painted the Mona Lisa?"
]
},
{
"id": "extract",
"kind": "Nowy format",
"title": "Odpowiadaj w JSON",
"titleEn": "Answer in JSON",
"blurb": "Model zamienia zdanie o osobie na rekord JSON, choć nikt go o to nie prosi.",
"pairs": [
[
"Maria is a 34-year-old nurse from Madrid.",
"{\"name\": \"Maria\", \"age\": 34, \"job\": \"nurse\", \"city\": \"Madrid\"}"
],
[
"Meet Kenji, 27, a chef living in Osaka.",
"{\"name\": \"Kenji\", \"age\": 27, \"job\": \"chef\", \"city\": \"Osaka\"}"
],
[
"Amara Okafor, 45, works as a surgeon in Lagos.",
"{\"name\": \"Amara Okafor\", \"age\": 45, \"job\": \"surgeon\", \"city\": \"Lagos\"}"
],
[
"Liam, a teacher from Dublin, just turned 31.",
"{\"name\": \"Liam\", \"age\": 31, \"job\": \"teacher\", \"city\": \"Dublin\"}"
],
[
"At 52, Sofia still works as a pilot out of Lisbon.",
"{\"name\": \"Sofia\", \"age\": 52, \"job\": \"pilot\", \"city\": \"Lisbon\"}"
],
[
"Noah (29) is a plumber based in Chicago.",
"{\"name\": \"Noah\", \"age\": 29, \"job\": \"plumber\", \"city\": \"Chicago\"}"
],
[
"In Mumbai, 38-year-old Priya runs her days as a lawyer.",
"{\"name\": \"Priya\", \"age\": 38, \"job\": \"lawyer\", \"city\": \"Mumbai\"}"
],
[
"Our new designer is Chloe, age 24, from Lyon.",
"{\"name\": \"Chloe\", \"age\": 24, \"job\": \"designer\", \"city\": \"Lyon\"}"
],
[
"Omar is 41. He is a baker and lives in Cairo.",
"{\"name\": \"Omar\", \"age\": 41, \"job\": \"baker\", \"city\": \"Cairo\"}"
],
[
"Ingrid, 36, has been a dentist in Oslo for years.",
"{\"name\": \"Ingrid\", \"age\": 36, \"job\": \"dentist\", \"city\": \"Oslo\"}"
],
[
"The farmer I met in Nairobi was Wanjiru, who is 48.",
"{\"name\": \"Wanjiru\", \"age\": 48, \"job\": \"farmer\", \"city\": \"Nairobi\"}"
],
[
"Lucas, 22, drives a taxi in Lima; he is a driver.",
"{\"name\": \"Lucas\", \"age\": 22, \"job\": \"driver\", \"city\": \"Lima\"}"
],
[
"Hana Kim is a 30-year-old engineer in Seoul.",
"{\"name\": \"Hana Kim\", \"age\": 30, \"job\": \"engineer\", \"city\": \"Seoul\"}"
],
[
"Berlin-based painter Felix turns 57 this year.",
"{\"name\": \"Felix\", \"age\": 57, \"job\": \"painter\", \"city\": \"Berlin\"}"
],
[
"Say hi to Zoe, a 26-year-old journalist from Sydney.",
"{\"name\": \"Zoe\", \"age\": 26, \"job\": \"journalist\", \"city\": \"Sydney\"}"
],
[
"Mateo is an architect. He is 43 and lives in Bogota.",
"{\"name\": \"Mateo\", \"age\": 43, \"job\": \"architect\", \"city\": \"Bogota\"}"
],
[
"Fatima, aged 33, is a pharmacist in Dubai.",
"{\"name\": \"Fatima\", \"age\": 33, \"job\": \"pharmacist\", \"city\": \"Dubai\"}"
],
[
"From Prague comes Jan, a 39-year-old musician.",
"{\"name\": \"Jan\", \"age\": 39, \"job\": \"musician\", \"city\": \"Prague\"}"
],
[
"Grace Lee (28) is a photographer working in Toronto.",
"{\"name\": \"Grace Lee\", \"age\": 28, \"job\": \"photographer\", \"city\": \"Toronto\"}"
],
[
"The 61-year-old librarian in Vienna is named Otto.",
"{\"name\": \"Otto\", \"age\": 61, \"job\": \"librarian\", \"city\": \"Vienna\"}"
],
[
"Aisha, a 25-year-old programmer, lives in Karachi.",
"{\"name\": \"Aisha\", \"age\": 25, \"job\": \"programmer\", \"city\": \"Karachi\"}"
],
[
"Tom is 35 and works as an electrician in Leeds.",
"{\"name\": \"Tom\", \"age\": 35, \"job\": \"electrician\", \"city\": \"Leeds\"}"
],
[
"In Athens, Elena, 47, is known as a great tailor.",
"{\"name\": \"Elena\", \"age\": 47, \"job\": \"tailor\", \"city\": \"Athens\"}"
],
[
"Carlos Ruiz, 50, is a firefighter from Havana.",
"{\"name\": \"Carlos Ruiz\", \"age\": 50, \"job\": \"firefighter\", \"city\": \"Havana\"}"
],
[
"Mei, a florist in Taipei, is 32 years old.",
"{\"name\": \"Mei\", \"age\": 32, \"job\": \"florist\", \"city\": \"Taipei\"}"
],
[
"Hello! I'm Ben, I'm 23, and I'm a barista in Seattle.",
"{\"name\": \"Ben\", \"age\": 23, \"job\": \"barista\", \"city\": \"Seattle\"}"
],
[
"Nadia, 44, has a career as a judge in Warsaw.",
"{\"name\": \"Nadia\", \"age\": 44, \"job\": \"judge\", \"city\": \"Warsaw\"}"
],
[
"The mechanic, Ravi, is 37 and comes from Delhi.",
"{\"name\": \"Ravi\", \"age\": 37, \"job\": \"mechanic\", \"city\": \"Delhi\"}"
],
[
"Anna, 55, is a professor at a college in Boston.",
"{\"name\": \"Anna\", \"age\": 55, \"job\": \"professor\", \"city\": \"Boston\"}"
],
[
"Yusuf is a 40-year-old carpenter from Istanbul.",
"{\"name\": \"Yusuf\", \"age\": 40, \"job\": \"carpenter\", \"city\": \"Istanbul\"}"
],
[
"My sister Julia, 21, is a student in Rome.",
"{\"name\": \"Julia\", \"age\": 21, \"job\": \"student\", \"city\": \"Rome\"}"
],
[
"Sam Carter, a 46-year-old accountant, lives in Denver.",
"{\"name\": \"Sam Carter\", \"age\": 46, \"job\": \"accountant\", \"city\": \"Denver\"}"
]
],
"probes": [
"Olga, 42, is a geologist from Helsinki.",
"The 19-year-old waiter, Diego, lives in Seville.",
"Meet Thandi, a 31-year-old vet in Cape Town.",
"Pierre is a 58-year-old winemaker based in Bordeaux.",
"Hiro, age 26, works as an animator in Kyoto."
]
},
{
"id": "brief",
"kind": "Nowa długość",
"title": "Mów krótko",
"titleEn": "Get to the point",
"blurb": "Model bazowy odpowiada akapitami. Naucz go odpowiadać w kilku słowach.",
"pairs": [
[
"What is the capital of France?",
"Paris."
],
[
"How many legs does a spider have?",
"Eight."
],
[
"Who wrote Romeo and Juliet?",
"William Shakespeare."
],
[
"What is the boiling point of water?",
"100 °C at sea level."
],
[
"What is the largest ocean?",
"The Pacific."
],
[
"How many days are in a leap year?",
"366."
],
[
"What gas do plants absorb?",
"Carbon dioxide."
],
[
"What is the chemical symbol for gold?",
"Au."
],
[
"Which planet is closest to the sun?",
"Mercury."
],
[
"What is 12 times 12?",
"144."
],
[
"Who painted The Starry Night?",
"Vincent van Gogh."
],
[
"What language is spoken in Brazil?",
"Portuguese."
],
[
"How many continents are there?",
"Seven."
],
[
"What is the tallest mountain on Earth?",
"Mount Everest."
],
[
"What is the fastest land animal?",
"The cheetah."
],
[
"What is the square root of 81?",
"Nine."
],
[
"How do I make tea?",
"Steep a tea bag in hot water for three minutes."
],
[
"How can I fall asleep faster?",
"Keep a regular bedtime and avoid screens."
],
[
"How do I boil an egg?",
"Simmer it for nine minutes, then cool it."
],
[
"What should I pack for a beach trip?",
"Sunscreen, water, a towel and a hat."
],
[
"How do I stay focused while studying?",
"Silence your phone and take short breaks."
],
[
"Give me a tip for public speaking.",
"Practice out loud, and slow down."
],
[
"Why is the sky blue?",
"Air scatters blue light more than red."
],
[
"Why do we have seasons?",
"Earth's axis is tilted."
],
[
"What causes tides?",
"The moon's gravity."
],
[
"What is photosynthesis?",
"Plants turning light into chemical energy."
],
[
"What does a thermometer measure?",
"Temperature."
],
[
"Is a tomato a fruit?",
"Yes, botanically."
],
[
"Can penguins fly?",
"No."
],
[
"Tell me about the Eiffel Tower.",
"An iron tower in Paris, built in 1889."
],
[
"Explain what a CPU does.",
"It runs a computer's instructions."
],
[
"What is a haiku?",
"A three-line poem of 5, 7 and 5 syllables."
]
],
"probes": [
"Who discovered penicillin?",
"How do I keep basil alive?",
"Why do leaves change color in autumn?",
"What is the capital of Japan?",
"Who painted the Mona Lisa?"
]
}
];
