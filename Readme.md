# 🎮 Tic Tac Toe

A simple two-player Tic Tac Toe game built using **HTML**, **CSS**, and **Es6 JavaScript**.

## 🚀 Features

- Interactive 3×3 game board
- Two-player gameplay (X and O)
- Automatic winner detection
- Draw detection
- Color-coded player moves
  - 🔴 X = Red
  - 🔵 O = Blue
- Winner/Draw result screen
- Reset game functionality
- Clean and responsive UI

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)


## 🧠 Game Logic

The game stores board data in an array:

```js
let arr = Array(9).fill(null);
```

The winner is checked after every move using the eight possible winning combinations:

- 3 Horizontal rows
- 3 Vertical columns
- 2 Diagonals

When a winner is found:
- A winner screen is displayed.
- The winning player is announced.

When no empty cells remain:
- The game displays a draw message.

## 📸 Screenshots

### Game Board

```text
X | O | X
---------
O | X | O
---------
X |   | O
```

### Winner Screen

```text
🏆 Winner is Player 1 (X)
```

### Draw Screen

```text
🤝 It's a Draw!
```

## 🔧 Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project:

```bash
cd tic-tac-toe
```

Open `index.html` in your browser.

Or run it with the VS Code Live Server extension.

## 🌟 Future Improvements

- Score tracking
- Single-player mode (AI)
- Sound effects
- Dark mode
- Restart without page reload
- Winning line animation

