// Array of Quotes from Goodreads
const quotes = [
    {
        text: "Be yourself; everyone else is already taken.",
        author: "Oscar Wilde"
    },
    {
        text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
        author: "Albert Einstein"
    },
    {
        text: "So many books, so little time.",
        author: "Frank Zappa"
    },
    {
        text: "A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
    },
    {
        text: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
        author: "Bernard M. Baruch"
    },
    {
        text: "You've gotta dance like there's nobody watching, Love like you'll never be hurt, Sing like there's nobody listening, And live like it's heaven on earth.",
        author: "William W. Purkey"
    },
    {
        text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
        author: "Dr. Seuss"
    },
    {
        text: "You only live once, but if you do it right, once is enough.",
        author: "Mae West"
    },
    {
        text: "Be the change that you wish to see in the world.",
        author: "Mahatma Gandhi"
    },
    {
        text: "In three words I can sum up everything I've learned about life: it goes on.",
        author: "Robert Frost"
    },
    {
        text: "If you tell the truth, you don't have to remember anything.",
        author: "Mark Twain"
    },
    {
        text: "A friend is someone who knows all about you and still loves you.",
        author: "Elbert Hubbard"
    },
    {
        text: "To live is the rarest thing in the world. Most people exist, that is all.",
        author: "Oscar Wilde"
    },
    {
        text: "Always forgive your enemies; nothing annoys them so much.",
        author: "Oscar Wilde"
    },
    {
        text: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
        author: "Marilyn Monroe"
    }
];

// DOM Elements
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const quoteCard = document.getElementById('quoteCard');

// Store the last index to prevent repetition (Bonus)
let lastIndex = -1;

function generateQuote() {
    let randomIndex;
    
    // Logic to ensure we don't get the same index twice in a row
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex);
    
    // Update lastIndex
    lastIndex = randomIndex;
    
    const selectedQuote = quotes[randomIndex];
    
    // Add fade-out effect
    quoteText.parentElement.classList.add('fade-out');
    
    // Wait for fade-out animation to complete, then update and fade-in
    setTimeout(() => {
        quoteText.textContent = `"${selectedQuote.text}"`;
        quoteAuthor.textContent = `— ${selectedQuote.author}`;
        
        quoteText.parentElement.classList.remove('fade-out');
        quoteText.parentElement.classList.add('fade-in');
        
        // Cleanup fade-in class after it's done
        setTimeout(() => {
            quoteText.parentElement.classList.remove('fade-in');
        }, 300);
    }, 300);
}

// Event Listeners
newQuoteBtn.addEventListener('click', generateQuote);

