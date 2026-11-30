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
        {
          "value": 100,
          "clue": "What three-word phrase sums up the outdoor ethic of packing out everything you pack in?",
          "answer": "Leave No Trace"
        },
        {
          "value": 200,
          "clue": "What do hikers call the painted markings on trees or rocks that show the path of a trail?",
          "answer": "Blazes"
        },
        {
          "value": 300,
          "clue": "Which U.S. National Park is home to the famous granite formations El Capitan and Half Dome?",
          "answer": "Yosemite National Park"
        },
        {
          "value": 400,
          "clue": "What do hikers call a deliberately built stack of rocks used to mark a route above the treeline?",
          "answer": "A cairn"
        },
        {
          "value": 500,
          "clue": "What type of knot, often called the 'king of knots,' creates a fixed loop at the end of a rope that won't slip or jam under load?",
          "answer": "Bowline"
        }
      ]
    },
    {
      "title": "Be Our Guest",
      "subtitle": "Inspired by Manisha's love for Disney",
      "questions": [
        {
          "value": 100,
          "clue": "What is the name of Mulan's fast-talking miniature dragon sidekick?",
          "answer": "Mushu"
        },
        {
          "value": 200,
          "clue": "Which Disney villain sings 'Poor Unfortunate Souls'?",
          "answer": "Ursula (The Little Mermaid)"
        },
        {
          "value": 300,
          "clue": "In Frozen, what is the name of Kristoff's loyal reindeer?",
          "answer": "Sven"
        },
        {
          "value": 400,
          "clue": "Which composer wrote the music for The Little Mermaid, Beauty and the Beast, and Aladdin?",
          "answer": "Alan Menken"
        },
        {
          "value": 500,
          "clue": "What alphanumeric code (named after a classroom at the California Institute of the Arts) appears as a hidden Easter egg in almost every Pixar movie?",
          "answer": "A113"
        }
      ]
    },
    {
      "title": "Gears & Gauges",
      "subtitle": "Inspired by Abhijeet's love for cars & watches",
      "questions": [
        {
          "value": 100,
          "clue": "Which small engine part creates the spark that ignites the air-fuel mixture inside each cylinder?",
          "answer": "Spark plug"
        },
        {
          "value": 200,
          "clue": "Which part of a car's exhaust system converts toxic gases into less harmful emissions?",
          "answer": "Catalytic converter"
        },
        {
          "value": 300,
          "clue": "Which component uses a car's exhaust gases to spin a turbine that forces extra air into the engine for more power?",
          "answer": "Turbocharger"
        },
        {
          "value": 400,
          "clue": "In mechanical watchmaking, what is the name of the rotating cage mechanism invented by Abraham-Louis Breguet to counter the effects of gravity on accuracy?",
          "answer": "Tourbillon"
        },
        {
          "value": 500,
          "clue": "Which luxury watch brand makes the 'Speedmaster,' the first watch worn on the Moon?",
          "answer": "Omega"
        }
      ]
    },
    {
      "title": "Yes, Chef!",
      "subtitle": "Inspired by Grace's love for cooking",
      "questions": [
        {
          "value": 100,
          "clue": "What knife cut produces long, thin matchstick-sized strips?",
          "answer": "Julienne"
        },
        {
          "value": 200,
          "clue": "What French culinary term means 'putting in place' and refers to prepping all ingredients before cooking begins?",
          "answer": "Mise en place"
        },
        {
          "value": 300,
          "clue": "What Japanese word names the savory 'fifth taste,' alongside sweet, sour, salty, and bitter?",
          "answer": "Umami"
        },
        {
          "value": 400,
          "clue": "What chemical reaction between amino acids and sugars gives seared steak and toasted bread their brown, savory crust?",
          "answer": "The Maillard reaction"
        },
        {
          "value": 500,
          "clue": "Cajun and Creole cooking's 'holy trinity' is onion, celery, and which other vegetable?",
          "answer": "Green bell pepper"
        }
      ]
    },
    {
      "title": "Drop the Beat",
      "subtitle": "Inspired by Zahra's love for music tech",
      "questions": [
        {
          "value": 100,
          "clue": "In music production, what does the acronym 'DAW' stand for?",
          "answer": "Digital Audio Workstation"
        },
        {
          "value": 200,
          "clue": "Which iconic Roland drum machine, released in 1980, defined the sound of hip-hop with its booming bass kick?",
          "answer": "TR-808"
        },
        {
          "value": 300,
          "clue": "Which pitch-correction effect became famous on Cher's 1998 hit 'Believe' and later defined T-Pain's sound?",
          "answer": "Auto-Tune"
        },
        {
          "value": 400,
          "clue": "What does the acronym 'MIDI' stand for?",
          "answer": "Musical Instrument Digital Interface"
        },
        {
          "value": 500,
          "clue": "On a synthesizer, what do the letters in the envelope 'ADSR' stand for?",
          "answer": "Attack, Decay, Sustain, Release"
        }
      ]
    },
    {
      "title": "Just Dance",
      "subtitle": "Inspired by Stella's love for dance",
      "questions": [
        {
          "value": 100,
          "clue": "Michael Jackson debuted the moonwalk on the 1983 TV special 'Motown 25' while performing which song?",
          "answer": "Billie Jean"
        },
        {
          "value": 200,
          "clue": "In ballet, what French term (meaning 'to whirl') refers to a complete turn of the body on one foot?",
          "answer": "Pirouette"
        },
        {
          "value": 300,
          "clue": "Which energetic swing dance originated in Harlem in the late 1920s and is named after aviator Charles Lindbergh?",
          "answer": "The Lindy Hop"
        },
        {
          "value": 400,
          "clue": "Originating in the Dominican Republic, which dance shares its name with its music genre and is known for a hip pop or tap on the fourth beat?",
          "answer": "Bachata"
        },
        {
          "value": 500,
          "clue": "What street dance style, made famous by the Electric Boogaloos, is built on quickly contracting and relaxing muscles to create a jerk in the dancer's body?",
          "answer": "Popping"
        }
      ]
    },
    {
      "title": "Ctrl + Alt + Jawad",
      "subtitle": "Inspired by Jawad's love for modern tech",
      "questions": [
        {
          "value": 100,
          "clue": "In AI, what does the acronym 'RLHF' stand for?",
          "answer": "Reinforcement Learning from Human Feedback"
        },
        {
          "value": 200,
          "clue": "Moore's Law predicts that the number of transistors on a chip doubles roughly every how many years?",
          "answer": "Two years"
        },
        {
          "value": 300,
          "clue": "Complete the title of the 2017 Google paper that introduced the Transformer: 'Attention Is ___'",
          "answer": "All You Need"
        },
        {
          "value": 400,
          "clue": "In 1997, which IBM computer became the first to beat a reigning world chess champion, Garry Kasparov, in a match?",
          "answer": "Deep Blue"
        },
        {
          "value": 500,
          "clue": "What 1966 MIT program, which imitated a psychotherapist, is widely considered the first chatbot?",
          "answer": "ELIZA"
        }
      ]
    }
  ],
  "finalJeopardy": {
    "category": "Tech Firsts",
    "clue": "In 1952, the first commercial product to use a transistor went on sale. It wasn't a radio or a computer, but this small device worn in or behind the ear.",
    "answer": "What is a hearing aid?"
  }
};
