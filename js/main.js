var quotes =[
    {text :"Be yourself; everyone else is already taken."   , author: "― Oscar Wilde" },
    {text :"I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best."   , author: "― Marilyn Monro" },
    {text :"So many books, so little time.”"   , author: "― Frank Zappa" },
    {text :"A room without books is like a body without a soul."   , author: "― Marcus Tullius Cicero" },
    {text :"Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind."   , author: "― Bernard M. Baruch" },
    {text :"You only live once, but if you do it right, once is enough."   , author: "― Mae West" },
    {text :"Be the change that you wish to see in the world."   , author: "― Mahatma Gandhi" },
    {text :"In three words I can sum up everything I've learned about life: it goes on."   , author: "― Robert Frost" },
    {text :"If you tell the truth, you don't have to remember anything."   , author: "― Mark Twain" },
    {text :"Insanity is doing the same thing, over and over again, but expecting different results."   , author: "― Narcotics Anonymous" },
    {text :"Two things are infinite: the universe and human stupidity; and I'm not sure about the universe."   , author: "― Albert Einstein" },
    {text :"Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind."   , author: "― Bernard M. Baruch" },
    {text :" You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth."   , author: "― William W. Purkey" },
    {text :"You only live once, but if you do it right, once is enough.”"   , author: "― Mae West" },
    {text :"If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals."   , author: "― J.K. Rowling, Harry Potter and the Goblet of Fire" },
    {text :"Don’t walk in front of me… I may not followDon’t walk behind me… I may not leadWalk beside me… just be my friend"   , author: "― Albert Camus" },
    {text :"I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel."   , author: "― Maya Angelou" },
    {text :"Friendship ... is born at the moment when one man says to another 'What! You too? I thought that no one but myself . . ."   , author: "― C.S. Lewis, The Four Loves" },
    {text :"To live is the rarest thing in the world. Most people exist, that is all."   , author: "― Oscar Wilde" },
    {text :"A friend is someone who knows all about you and still loves you."   , author: "― Elbert Hubbard" },
    {text :"Always forgive your enemies; nothing annoys them so much."   , author: "― Oscar Wilde" },
    {text :"It is better to be hated for what you are than to be loved for what you are not."   , author: "― Andre Gide, Autumn Leaves" },
    {text :"Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover."   , author: "― H. Jackson Brown Jr., P.S. I Love You" },
    {text :"Insanity is doing the same thing, over and over again, but expecting different results."   , author: "― Narcotics Anonymous" },
    {text :"To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment."   , author: "― Ralph Waldo Emerson" },
    {text :"I am so clever that sometimes I don't understand a single word of what I am saying."   , author: "― Oscar Wilde, The Happy Prince and Other Stories" },
    {text :"Without music, life would be a mistake."   , author: "― Friedrich Nietzsche, Twilight of the Idols" },
    {text :"We accept the love we think we deserve."   , author: "― Stephen Chbosky, The Perks of Being a Wallflower" },
    {text :"Live as if you were to die tomorrow. Learn as if you were to live forever."   , author: "― Mahatma Gandhi" },
    {text :"Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that."   , author: "― Martin Luther King Jr., A Testament of Hope: The Essential Writings and Speeches" },
];
var lastIndex = 1 ;
function getRandomQuote (){
var randomIndex = Math.floor(Math.random()*quotes.length);

  while(lastIndex === randomIndex){
      var randomIndex = Math.floor(Math.random()*quotes.length);
  }

lastIndex = randomIndex;
var selectQuote = quotes[randomIndex]


document.getElementById("quoteOutput").textContent = selectQuote.text;
document.getElementById("authorOutput").textContent = selectQuote.author;
}



