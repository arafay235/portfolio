const catalog = {
  "projects": [
    {
      "id": "mantiq-2",
      "title": "Mantiq 2.0",
      "show": true,
      "semester": "2nd semester · Group project",
      "description": "A hardware logic simplifier that turns 32 input states into a shorter Boolean expression on an LCD.",
      "image": "mantiq-poster.png",
      "game": false,
      "url": "https://www.linkedin.com/feed/update/urn:li:activity:7460611347232411649/",
      "action": "LinkedIn post",
      "repos": [],
      "downloads": [],
      "blocks": [
        {
          "type": "heading",
          "text": "From a truth table to a circuit"
        },
        {
          "type": "text",
          "text": "A logic function can describe the same output in several ways. Our second-semester group project uses Karnaugh maps to group related inputs and find a simpler expression for that function."
        },
        {
          "type": "left",
          "text": "The prototype combines a physical input panel, shift registers and an Arduino Nano. The registers let the board read 32 inputs through a small number of pins. The LCD shows the resulting expression so you can check it directly on the device.",
          "src": "mantiq-board.png",
          "alt": "Mantiq prototype with wired breadboards, switches and an LCD"
        },
        {
          "type": "heading",
          "text": "The team"
        },
        {
          "type": "text",
          "text": "I built Mantiq 2.0 with Muhammad Talha, Hamza Ahmed and Usama Gulzar. We presented the hardware at NUST SEECS. Usama developed the software version of Mantiq."
        },
        {
          "type": "image",
          "src": "mantiq-poster.png",
          "alt": "Mantiq 2.0 poster introducing the hardware logic simplifier"
        }
      ]
    },
    {
      "id": "journey-of-voyager",
      "title": "Journey of Voyager",
      "show": true,
      "semester": "2nd semester",
      "description": "A first-person space shooter. Defend Voyager against incoming meteors from Mars to the edge of the solar system.",
      "image": "journey-of-voyager.png",
      "game": true,
      "url": "https://arafay235.github.io/journey-of-voyager/",
      "action": "",
      "repos": [
        {
          "label": "GitHub · Web build",
          "url": "https://github.com/arafay235/journey-of-voyager"
        }
      ],
      "downloads": [],
      "blocks": [
        {
          "type": "heading",
          "text": "The mission"
        },
        {
          "type": "text",
          "text": "You remotely pilot Voyager. Aim with the mouse and fire the twin lasers with a left click. Every meteor that gets through damages your hull. Shoot repair packages to recover health before the next wave."
        },
        {
          "type": "image",
          "src": "journey-of-voyager.png",
          "alt": "Journey of Voyager main menu showing the spacecraft and planets"
        },
        {
          "type": "heading",
          "text": "Six stages"
        },
        {
          "type": "text",
          "text": "Travel past Mars, Jupiter, Saturn, Uranus and Neptune. Meteors speed up and earn more points as you advance. The final stage is endless. Your browser keeps your ten best scores."
        },
        {
          "type": "heading",
          "text": "Controls and technology"
        },
        {
          "type": "text",
          "text": "Press Space to skip the intro, P to pause and M to mute the audio. The game uses C++ and raylib, compiled to WebAssembly with Emscripten so it runs in a browser."
        },
        {
          "type": "text",
          "text": "The game runs on GitHub Pages. The public repository contains the web build. The source code is private."
        }
      ]
    },
    {
      "id": "morse-master",
      "title": "Morse Master",
      "show": true,
      "semester": "1st semester",
      "description": "A 58-level keyboard game that teaches you to send and read Morse code, then recognize signals by sound and light.",
      "image": "Morse.png",
      "game": true,
      "url": "https://arafay235.github.io/Morse/",
      "action": "",
      "repos": [
        {
          "label": "GitHub · Web build",
          "url": "https://github.com/arafay235/Morse"
        }
      ],
      "downloads": [],
      "blocks": [
        {
          "type": "heading",
          "text": "Start with a single dot"
        },
        {
          "type": "text",
          "text": "Enter an operator ID to start. You learn all 26 letters in small groups, beginning with simple patterns like E (·) and T (−). First, transmit the code for each letter. Then reverse the task and identify letters from their patterns."
        },
        {
          "type": "image",
          "src": "Morse.png",
          "alt": "Morse Master operator ID screen"
        },
        {
          "type": "heading",
          "text": "From practice to recognition"
        },
        {
          "type": "text",
          "text": "Falling letters, word tests and timed challenges check how quickly you can recognize a signal. Defuse Protocol and Time Attack mark the transition between sending and receiving."
        },
        {
          "type": "heading",
          "text": "The final two levels"
        },
        {
          "type": "text",
          "text": "The written hints disappear. Listen to short and long tones in one round, then read flashes of light in the next. The goal is to recognize Morse signals without seeing a single written dot or dash."
        },
        {
          "type": "text",
          "text": "The game runs on GitHub Pages. The public repository contains the web build. The source code is private."
        }
      ]
    }
  ],
  "timelines": []
}
