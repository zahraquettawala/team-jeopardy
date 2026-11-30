// ============================================================
//  EDIT THIS FILE to change categories, clues, or answers.
//  Daily Doubles: categoryIndex / questionIndex are 0-based.
// ============================================================
window.GAME_DATA = {
  "gameTitle": "Team Trivia Jeopardy",
  // Default teams (names can still be renamed on the start screen)
  "teams": [
    { "name": "Team Open Source",   "members": ["Abhijeet", "Stella", "Kelvin"] },
    { "name": "Team Closed Source", "members": ["Grace", "Jawad", "Manisha"] }
  ],
  "dailyDoubles": [
    { "categoryIndex": 2, "questionIndex": 3 },
    { "categoryIndex": 4, "questionIndex": 2 }
  ],
  "categories": [
    {
      "title": "Take a Hike",
      "subtitle": "Inspired by Kelvin's love for hiking & camping",
      "questions": [
        { "value": 100, "clue": "What three-word phrase summarizes the outdoor ethics principle of packing out everything you pack in?", "answer": "Leave No Trace" },
        { "value": 200, "clue": "What do hikers call the painted markings on trees or rocks used to indicate the path of a trail?", "answer": "Blazes" },
        { "value": 300, "clue": "Which U.S. National Park is home to the famous granite rock formations El Capitan and Half Dome?", "answer": "Yosemite National Park" },
        { "value": 400, "clue": "What type of knot, often called the 'king of knots,' creates a fixed loop at the end of a rope that won't slip or jam under load?", "answer": "Bowline" },
        { "value": 500, "clue": "On a topographic map, what does it mean when contour lines are spaced very close together?", "answer": "Steep terrain (a rapid change in elevation)" }
      ]
    },
    {
      "title": "Be Our Guest",
      "subtitle": "Inspired by Manisha's love for Disney",
      "questions": [
        { "value": 100, "clue": "What is the name of Mulan's fast-talking miniature dragon sidekick?", "answer": "Mushu" },
        { "value": 200, "clue": "Which Disney villain sings the song 'Poor Unfortunate Souls'?", "answer": "Ursula (The Little Mermaid)" },
        { "value": 300, "clue": "What is the name of the iconic castle at the center of Disneyland in California?", "answer": "Sleeping Beauty Castle" },
        { "value": 400, "clue": "Which composer wrote the music for The Little Mermaid, Beauty and the Beast, and Aladdin?", "answer": "Alan Menken" },
        { "value": 500, "clue": "What alphanumeric code (named after a classroom at the California Institute of the Arts) appears as a hidden Easter egg in almost every Pixar movie?", "answer": "A113" }
      ]
    },
    {
      "title": "Gears & Gauges",
      "subtitle": "Inspired by Abhijeet's love for cars & watches",
      "questions": [
        { "value": 100, "clue": "Which component in a car's engine ignites the compressed air-fuel mixture inside the cylinders?", "answer": "Spark plug" },
        { "value": 200, "clue": "What do you call the small, rotating hands or dials inside the main dial of a chronograph watch?", "answer": "Subdials (or registers)" },
        { "value": 300, "clue": "Which component in a car's exhaust system converts toxic gases and pollutants into less harmful emissions?", "answer": "Catalytic converter" },
        { "value": 400, "clue": "In mechanical watchmaking, what is the name of the rotating cage mechanism invented by Abraham-Louis Breguet to counter the effects of gravity on accuracy?", "answer": "Tourbillon" },
        { "value": 500, "clue": "Which luxury watch brand produced the 'Speedmaster,' the first watch worn on the Moon?", "answer": "Omega" }
      ]
    },
    {
      "title": "Yes, Chef!",
      "subtitle": "Inspired by Grace's love for cooking",
      "questions": [
        { "value": 100, "clue": "What are the three aromatic vegetables that make up a traditional French mirepoix?", "answer": "Onions, carrots, and celery" },
        { "value": 200, "clue": "What chemical reaction between amino acids and reducing sugars gives browned food its distinctive, savory flavor?", "answer": "The Maillard reaction" },
        { "value": 300, "clue": "What French culinary term means 'putting in place' and refers to prepping all ingredients before cooking begins?", "answer": "Mise en place" },
        { "value": 400, "clue": "What knife cut produces long, thin matchstick-sized strips?", "answer": "Julienne" },
        { "value": 500, "clue": "Which emulsified sauce is made from egg yolks, melted butter, and lemon juice, and serves as the base for Eggs Benedict?", "answer": "Hollandaise" }
      ]
    },
    {
      "title": "Drop the Beat",
      "subtitle": "Inspired by Zahra's love for music tech",
      "questions": [
        { "value": 100, "clue": "What does the acronym MIDI stand for?", "answer": "Musical Instrument Digital Interface" },
        { "value": 200, "clue": "Which iconic Roland drum machine, released in 1980, defined the sound of hip-hop and electronic music with its booming bass kick?", "answer": "TR-808" },
        { "value": 300, "clue": "In audio production, what does 'DAW' stand for?", "answer": "Digital Audio Workstation" },
        { "value": 400, "clue": "What type of microphone uses a thin, electrically conductive membrane placed between magnets and is known for capturing warm, vintage vocals?", "answer": "Ribbon microphone" },
        { "value": 500, "clue": "What pitch-correction audio processor, originally developed by Andy Hildebrand using seismic data technology, became famous on Cher's 1998 hit 'Believe'?", "answer": "Auto-Tune" }
      ]
    },
    {
      "title": "Just Dance",
      "subtitle": "Inspired by Stella's love for dance",
      "questions": [
        { "value": 100, "clue": "Which energetic swing dance originated in Harlem in the 1920s and is named after aviator Charles Lindbergh?", "answer": "The Lindy Hop" },
        { "value": 200, "clue": "Michael Jackson famously debuted the Moonwalk during a 1983 television special while performing which song?", "answer": "'Billie Jean'" },
        { "value": 300, "clue": "In ballet, what French term means 'to whirl' and refers to a complete turn of the body on one foot?", "answer": "Pirouette" },
        { "value": 400, "clue": "Which legendary choreographer directed and choreographed West Side Story and Fiddler on the Roof?", "answer": "Jerome Robbins" },
        { "value": 500, "clue": "What street dance style, originating in Fresno, California, is characterized by quickly contracting and relaxing muscles to cause a jerk in the dancer's body?", "answer": "Popping" }
      ]
    },
    {
      "title": "Ctrl + Alt + Jawad",
      "subtitle": "Inspired by Jawad's love for modern tech",
      "questions": [
        { "value": 100, "clue": "What term describes an AI model confidently making up facts that sound plausible but aren't true?", "answer": "Hallucination" },
        { "value": 200, "clue": "Led by CEO Jensen Huang, which company makes the H100 GPUs that power much of today's AI training?", "answer": "NVIDIA" },
        { "value": 300, "clue": "What does the 'GPT' in ChatGPT stand for?", "answer": "Generative Pre-trained Transformer" },
        { "value": 400, "clue": "Complete the title of the 2017 Google research paper that introduced the Transformer architecture: 'Attention Is ___'", "answer": "All You Need" },
        { "value": 500, "clue": "Moore's Law predicts that the number of transistors on a chip doubles roughly every how many years?", "answer": "Two years" }
      ]
    }
  ],
  "finalJeopardy": {
    "category": "World Records & Firsts",
    "clue": "Completed in 1889 as the entrance arch for a World's Fair, this iron lattice tower remained the tallest man-made structure in the world for 41 years until the Chrysler Building surpassed it in 1930.",
    "answer": "What is the Eiffel Tower?"
  }
};
