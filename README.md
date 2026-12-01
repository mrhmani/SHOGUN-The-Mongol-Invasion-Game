# SHOGUN: The Mongol Invasion

**Become the last hope of Japan. Run, jump and survive!**

🎮 **[PLAY THE GAME](https://mrhmani.github.io/SHOGUN-The-Mongol-Invasion-Game/)**

![SHOGUN: The Mongol Invasion Game](./assets/cityinjapan.jpg) 

## Description

When I was a kid, I always loved ancient history and learning about how the world looked hundreds or even thousands of years ago. 
Ancient Rome, Greece, Babylon and the samurai era of Japan have always been among my favourite historical periods. I even read books about the old civilizations. the first game when I was 11 years old, I played Age of Empires. Back in 2006, when I was 16 years old, we visited a store called Bart Smit. At the time, Medieval II: Total War was incredibly popular, and I really wanted to get my hands on that game. I looked at my mother with hopeful eyes, and she eventually bought it for me for around €50. When we got home, I spent hours and hours playing it. 

This passion for history and strategy is one of the reasons why I chose to develop a game about ancient Japan for the first mini-game project during my module 1 at Ironhack AI Web Development course.  

The Mongol invasions of Japan took place in 1274 and 1281. Japan faced a powerful invading army, and the samurai played an important role in defending the country against the Mongols. The game is called SHOGUN: The Mongol Invasion. This game is a 2D Pixel Art Endless Runner browser game built using HTML, CSS and JavaScript.

## How to play

When you click **Start Game**, the adventure begins. You control one samurai who must jump over approaching enemies. 
Enemies approach from the right side of the game screen, and collisions occur when an enemy makes contact with the player.
You start with **three hearts, representing three lives**. Every time an enemy hits you, you lose one heart. When all three hearts are gone, the game is over.

Process: 

- Click **Start Game** to begin your adventure.
- Use the **← and → arrow keys** to move left and right.
- Press the **SPACEBAR** to jump over approaching enemies.
- You start with **three hearts**. Avoid enemies to keep your lives.
- When all three hearts are gone, it's GAME OVER! 

Can you defeat the Mongols with this controls?  

## Game Flow & UI Wireframe 

Before programming the game, I started by planning and designing the game structure using **Excalidraw.** 

I created an wireframe to visualise how the game would work, which screens would be needed and how the player would navigate. 

![SHOGUN: The Mongol Invasion](./assets/gamewireframe.png) 

The wireframe included the Start Screen, How to Play Screen, Game Screen and Game Over Screen. I also apped out the basic gamplay process, player controls and the connections between those screens. 

This planning stage helped me understand the structure and the flow of the game before moving on to deveopment. After this I scheduled meeting with my teacher of the course and received positive feedback that this plan and wireframe are ready for development. You can find this file in the `Documentation` folder. 


## Game Mechanics 

*Player movement: The samurai can move left and right*
With the player movement you only use the arrow keys to go right or left. The enemy approached is very fast is like setInterval around 2 second every time. And this means that you need to jump very quick with the samurai player in order not get hit. 

*Jumping: Jump over approaching enemies*
The player movement is one of the most important features of the game. The samurai's position is controlled using the X and Y coordinates of the game screen. 
The `jump()` method is called whenever the player presses the spacebar. An event listener detects the keyboard input and triggers the jump. The player moves upwards by changing its Y-coordinate and then moves back down to its original position. The `moveLeft()` and `moveRight()` methods control horizontal movement by changing the player's X-coordinate. Moving left decreases the X-coordinate, while moving right increases it. The `updatePLayer()` method updates the player's position on the screen using the current X and Y coordinates. This ensures that the visual position of the samurai stays synchronized with the movement logic. 

![SHOGUN: The Mongol Invasion](./assets/playerjump.png) 

*Collision detection: Detects when the samurai hits an enemy*
The game uses Axis-Aligned Bounding Box (AABB) collision detection to check whether the samurai overlaps with an enemy. When a collision occurs, the player loses one heart. 

*Health system	Three hearts represent three lives* 
The player starts with three hearts, representing three lives. Every time an enemy hits the samurai, one heart changes from full to empty. Every time a collision occurs, `this.lives` is decreased by 1. Then, using the updated `this.lives` value as the index, we access the corresponding heart in `this.hearts` and change its image source to the empty heart asset.When `this.lives` reaches 0, the `clearInterval()` method stops both the enemy interval and the animation interval. Next, the `forEach()` method loops through every heart using an arrow function and changes its image source back to the full heart asset. Finally, `this.gameOver()` is called to display the Game Over screen.

*Enemy spawning: Enemies appear during gameplay*
Mongol enemies are created dynamically during gameplay using the `spawnEnemy()` method. New enemies appear every two seconds and move from the right side towards the left side of the screen.  

![SHOGUN: The Mongol Invasion](./assets/spawnenemy.png) 

*Game Over: The game ends when all three lives are lost*
When all three hearts are lost, the game stops its intervals and displays the Game Over screen with the method `gameOver()`. 

After losing all three lives, the player can restart the game by clicking the YES button. A new game instance is created, allowing the player to try again.

After the project was done, I added background music and sound controls to make the gaming experience more fun. 
The two music files are in the `assets` and are using HTML <audio> elements, while JavaScript's `.play()` and `.pause()` methods control playback. 
Event listeners handle the music buttons, and boolean variables track whether each soundtrack is playing. The `currentTime` property resets the gameplay music when the game ends. Since browsers restrict autoplay before user interaction, the start-screen music starts when the user clicks the music icon, while the battle music starts when the user clicks `Start Game.` 

## Implementation 

Explain how you used JavaScript to build the game:

- **Object-Oriented Programming:** Using classes such as `Game`, `Player` and `Enemy`.
- **DOM Manipulation:** Creating and removing game elements dynamically.
- **Event Listeners:** Detecting keyboard input and button clicks.
- **Collision Detection:** Checking whether the player and enemies overlap.
- **setInterval():** Repeatedly updating game mechanics.
- **CSS Animations:** Creating the scrolling background and animated visuals.

## Technologies  

- **HTML** – Structure of the game.
- **CSS** – Styling, layouts, animations and visual effects.
- **JavaScript** – Game logic and functionality.
- **Git & GitHub** – Version control and project hosting.
- **GitHub Pages** – Deploying the game online.
- **Visual Studio Code** – Development environment.
- **Browser Developer Tools (DevTools)** – Inspecting HTML elements and debugging JavaScript. 


## Challenges

**Understanding the Game Structure and Connections**
One of the challenges was understanding how the different parts of the game were connected, particularly the Start Screen, Game, Player and Enemy. The methods and their execution order affected how the player and enemies were created and how the game started.

*How I Solved It:* I researched the root cause and asked my Slack team for feedback. I learned that it was important to understand the flow of the game from the user's perspective and map out how the different methods connected before implementing new features. I also understood the importance of cleaning up old game instances. This means removing leftover objects and elements from an earlier game session before starting a new one.

**Understanding X and Y Coordinates**

Another challenge was implementing player movement, especially moving left and right. I understood how to implement jumping method, but I needed to learn howto use setInterval and downInterval for the X and Y coordinates that controlled the player's position. I had never worked with these coordinates before.

*How I Solved It:* I took the time to understand how X and Y coordinates work and how they control horizontal and vertical movement. During Saturdays I asked my techer Daniel Skonetzky for help and he provided support on this and this knowledge helped me understand how to implement movement in different directions.

**My Biggest Mistake: Incorrect Positioning and Measurements**

One of my biggest mistakes was using incorrect pixel measurements and misunderstanding screen positions, width and height. I sometimes positioned the player too high, causing it to appear above the game screen, or enemies appeared from unexpected positions outside the game area or duplicates the player or the enemy object. 

![SHOGUN: The Mongol Invasion](./assets/duplicateerrors.png) 

*How I Solved It:* I had to go back and understand how positioning, width, height and X and Y coordinates work together. By correcting the measurements and adjusting the positions, I was able to solve these visual and gameplay issues. 

Another challenge and mistake that I had was I spent too much time focusing on the visual design, background images and appearance of the game before making sure the core gameplay was working correctly. I also encountered issues with background images and collision detection, which made it harder to understand whether the problem was related to the game logic or the visual elements.

*How I Solved It:* I learned the importance of prioritising functionality before design. My focus shifted towards building a simple, playable MVP first, with the player, enemies, collision detection and Game Over functionality. I could then improve the graphics, animations and visual details once the core gameplay was working. **Main lesson: Make it work first, make it pretty later !**


## What I Learned 

This project was part of Module 1 of the Ironhack AI Web Development course. It brought together all the topics we had covered during the previous weeks. While working on the game, everything started to make more sense, and I gained a better understanding of how the different concepts connect and work together in a real project.

**Through this project, I learned and practised:**

- JavaScript Classes and Objects: Working with classes and objects to structure the game.

- DOM Manipulation: Creating, updating and removing HTML elements through JavaScript.

- Event Listeners: Responding to keyboard and mouse interactions.

- Arrow Functions: Understanding how functions are passed as callbacks.

- Collision Detection: Checking collisions using object coordinates and dimensions.

- Arrays: Managing multiple enemies and game objects.

- Timers and Intervals: Using setTimeout() and setInterval() to control game events.

- Game States: Managing transitions between different screens, such as the Start Screen, Game Screen and Game Over screen.

- Debugging: Using browser Developer Tools and the Inspect feature to investigate errors, identify problems and improve my code. 


## Future Improvements 

There are features that is possible to add to the game in the future:  

- Score System: Adding a score system. I think it would make the game more challenging and give players an extra goal to work towards.

- More Enemy Types: I would like to introduce different types of Mongol enemies. For example, an enemy who shoots arrows at the player, alongside the current enemies approaching on horseback. Enemies approaching on foot would also add more variety to the gameplay.

- Customisation: Adding more appearance options, such as changing the game screens, player colours, weapons and clothing, would make the game more interesting and give players more freedom to customise their characters.

- Victory Screen: I would also like to introduce a Victory Screen. For example, when the player reaches a certain score, it means they have successfully saved Japan!



## AI Usage (Prompt Engineering)

The whole project was programmed manually because my main goal was to learn, gain coding experience and understand how everything works. I used AI as a supporting tool for debugging, understanding errors, researching solutions and generating visual assets.

### **AI Tools Used**

- **ChatGPT Go:** Used for JavaScript guidance, debugging, understanding errors, research, documentation and image generation. 
- **Claude free plan:** Used for second help for image generation if ChatGPT fails.

### **Learning JavaScript & Debugging**

I used AI to help me understand errors and problems rather than asking it to provide complete solutions. I always tried to investigate and understand the problem myself first before implementing a solution.

One of the prompts I frequently used was: *"Guide me through this without giving me the solution."*

This approach allowed me to receive hints and guidance while still figuring out the implementation myself. I found this to be one of the most effective ways to learn and gain experience with AI as a assistance. 

### **Game Design & Image Generation**

AI image generation was used to create and refine character artwork, including different running and jumping animations, as well as visual elements for the game screens.

### **Documentation**

ChatGPT assisted with drafting and organising this README, including the game description, controls, features, technologies and learning outcomes.

I reviewed and adjusted the documentation to ensure it accurately represents my project and my own experience.

### **My Own Contributions**

I was responsible for implementing and integrating the game's functionality, including:

- Writing and organising the HTML, CSS and JavaScript.
- Implementing player movement and controls.
- Managing the game's start, gameplay and Game Over states.
- Implementing the timer and game mechanics.
- Integrating character sprites, animations and audio.
- Refactoring JavaScript, HTML and CSS to improve code readability, organisation and maintainability.
- Testing and debugging the game, including resolving issues with character animations, asset loading, game-state transitions and dependencies between JavaScript files.

**AI was used as a learning and creative support tool, not as a replacement for understanding or implementing the game's functionality.** 



## Thanks !

A special thank you to **[Daniel Skonetzky](https://github.com/ykztenoks)**, my instructor at Ironhack, for his guidance, feedback and support throughout Module 1.

And thank to **[Ironhack](https://www.ironhack.com/nl-en)** for providing the opportunity to learn, experiment and turn what I learned into my first JavaScript game!  

"Play the game and be the samurai who saves the shogun from the Mongol invasion. SAVE JAPAN!"🇯🇵