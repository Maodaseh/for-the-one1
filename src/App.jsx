import React, { useState } from 'react';
import './App.css';
import { loveLetter, secretGift } from './letters';

function App() {
  const [selectedPresent, setSelectedPresent] = useState(null);

  const handlePresentClick = (present) => {
    setSelectedPresent(present);
  };

  const handleBackClick = () => {
    setSelectedPresent(null);
  };

  const presents = {
    'my-love': {
      title: 'My Love For You',
      message: `You chose to know my love for you... where do I even begin? If I had to describe my love for you in three words, it would be a "never-ending garden." Just like flowers bloom in a garden every day, my love for you blossoms anew in my heart each morning. I'm not just saying this for show; I'm sharing the deepest feelings I've always wanted to express.\n\nI love everything about you... I love the way you speak Vietnamese, I love the sound of your laugh, and I'm captivated by how you fearlessly try new things every day—that's what first drew me to you. I love the way you say my name, and I even love when you call me \'baka\' after a little fight. I love your passion for art; your skills inspire me to draw, you know? I also admire how you're never afraid to express yourself, your cute and shy nature... there are just so many things I adore about you.\n\nI may not always say this, but even when you scold me, though I might act strangely at that moment, a few minutes later I see that even in your anger, you care for and trust me. I'm not always the best at controlling my feelings and sometimes I speak without thinking, but I am always trying to understand you better and better each day.\n\nNever giving up on you was the first promise I made to myself when we became a couple. But today, I'll make a new promise to you: I will change myself into a better person, not for anyone else, but ONLY FOR YOU. If you ask why? The answer is simple... because I LOVE YOU.`
    },
    'when-you-sad': {
      title: "When You're Sad",
      message: `hmmm, you chose this one? 🤔 My cute baby, come sit next to me... 🤗 You can always lean on my shoulder when things feel heavy or when you're feeling down. 🫂\n\nThere's no need to carry your sadness alone. Remember, bad days are just life's way of testing our strength, and they don't last forever. Appreciate all the smiles and happiness we've shared, and know that more are yet to come. 😊\n\nIt's okay to feel sad sometimes, but please never give up. 💪 You have all my support. If you feel stressed, come grab my cheeks like a stress ball. 🤏 If you're mad, we'll team up! We can draw a pig nose on their face and call them \"oink oink people\" while we laugh at them. Hehehehe 🐷\n\nBut dear, please know this: your feelings are always valid. ❤️ You are allowed and free to express everything that you feel. I accept every single thing that makes you YOU. You don't need to change anything about yourself... because I love you just as you are. 🥰`
    },
    'admiration': {
      title: loveLetter.title,
      message: loveLetter.message
    },
    'when-mad': {
      title: "When You're Mad",
      message: 'Mad?? Huh... awww my dear, I know sometimes people are hard to deal with—including me. I do upset you sometimes, but please know this: real people fight, but they never leave. I am not leaving you, no matter how upset you are at me. 🫂\n\nYou know one thing about people who get mad? People say that when someone is angry, they only speak with half of their brain... that’s why so many people say things they never mean. So please, don\'t take the words too seriously. Instead, look into their eyes. If a person\'s mouth is talking mad while their eyes are crying, it means they are hurting. I only truly understood that today.\n\nSo I will say this: being mad is okay. It is a human feeling. But please, never make any important decisions when you are mad or even when you are overly joyful. You are allowed to feel everything, and you are allowed to express all your feelings too. With me, I am always ready to hear you and listen to you. 👂💗\n\nI know I’m in no position to tell anyone how to control anger. Since I was 6 years old until now, I’ve been called a \'mad man\' by everyone, and because I became like this, I don’t want my Mama to be like me. You are better. You are smart. So don\'t make the bad choices I did.\n\nAnd know this: if anyone messes with you, they will feel my madness, not yours. I’ll handle them. Just know that I am here. I love you, even when you\'re mad. Mamo loves you so, so, so muchhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh! I am right here with you. 🛡️❤️'
    },
    'what-made-me-fall': {
      title: 'What Made Me Fall For You',
      message: `You asked me what made you fall for me... and honestly, it’s a story I could tell a thousand times and never get tired of.\n\nIt started when we were seventeen. Back then, I didn’t know much about the world, but the moment I met you, I felt a spark I had never experienced before. Within just a few conversations, I was completely captivated. To me, you were like a supermodel—so smart, so kind, and so incredibly graceful. You were the person I looked up to, the one who occupied every single one of my thoughts. 🕊️✨\n\nI remember when I first found out you had feelings for me, too. I felt like I was flying; I was so overwhelmed with happiness that the earth couldn\'t hold me down.\n\nBut as time went on, something even deeper happened. As I began to learn the real you—your lifestyle, your interests, the stories of your life before we met, and all the little details that make you who you are—my heart gave me the answer. It whispered, \'It’s her. She is the one.\' You might ask me, \'Manoj, you said you’d tell me what made you fall for me, so why are you telling me all this?\' It’s because I didn’t fall for a specific reason. I fell because it’s YOU.\n\nAnyone can be smart, anyone can be kind, and anyone can be beautiful—but no one in this universe can be YOU. I fell for the soul that belongs only to you. I fell for the way you exist in this world.\n\nThrough the thick and the thin, through the easy days and the hardest nights, I will love you always. You aren\'t just my choice; you are my destiny. I love you so much, my baby girl. ❤️♾️`
    },
    'secret': {
      title: secretGift.title,
      message: `${secretGift.message}\n\n${secretGift.closing}`
    }
  };

  return (
    <div className="App">
      <div className="hearts">
        {[...Array(14)].map((_, i) => <div className="heart" key={i}></div>)}
      </div>
      <div className="content">
        {selectedPresent ? (
          <div className="message-card">
            <h2>{presents[selectedPresent].title}</h2>
            <p>{presents[selectedPresent].message}</p>
            <button onClick={handleBackClick}>Go Back</button>
          </div>
        ) : (
          <>
            <h1>Happy Birthday My Love!</h1>
            <p>Choose your present</p>
            <div className="presents">
              <div className="present-card" onClick={() => handlePresentClick('my-love')}>My love for you</div>
              <div className="present-card" onClick={() => handlePresentClick('when-you-sad')}>When you're sad</div>
              <div className="present-card" onClick={() => handlePresentClick('admiration')}>My admiration for you</div>
              <div className="present-card" onClick={() => handlePresentClick('when-mad')}>When you're mad</div>
              <div className="present-card" onClick={() => handlePresentClick('what-made-me-fall')}>What made me fall for you</div>
              <div className="present-card secret" onClick={() => handlePresentClick('secret')}>Secret Gift</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
