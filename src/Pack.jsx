class Pack {
  constructor() {
    this.setStartingCards();
    this.numCardsLeft = this.getNumCardsLeft()
  }
  setStartingCards=()=>{
    this.cards =  [
      { "name": "Ace", "value": 0, numLeft: 4 },
      { "name": "Two", "value": 2, numLeft: 4 },
      { "name": "Three", "value": 3, numLeft: 4 },
      { "name": "Four", "value": 4, numLeft: 4 },
      { "name": "Five", "value": 5, numLeft: 4 },
      { "name": "Six", "value": 6, numLeft: 4 },
      { "name": "Seven", "value": 7, numLeft: 4 },
      { "name": "Eight", "value": 8, numLeft: 4 },
      { "name": "Nine", "value": 9, numLeft: 4 },
      { "name": "Ten", "value": 10, numLeft: 4 },
      { "name": "Jack", "value": 11, numLeft: 4 },
      { "name": "Queen", "value": 12, numLeft: 4 },
      { "name": "King", "value": 13, numLeft: 4 },
      { "name": "Joker", "value": 0, numLeft: 2 },
    ];
  }
  getNumCardsLeft = () => {
    return this.cards.reduce((n, {numLeft}) => n + numLeft, 0)
  }
  reduceCount = (name) => {
    const objIndex = this.cards.findIndex(card => card.name == name);
    this.cards[objIndex].numLeft = Math.max(this.cards[objIndex].numLeft - 1,0)
  }
  getAverageRemainingValue = () => {
    // Only returns average of "playable" cards, i.e. aces and jokers are ignored
    const numPlayableCardsLeft = this.cards.filter(card => {return card.value != 0 }).reduce((n, {numLeft}) => n + numLeft, 0);
    console.log(`Number of playable cards left: ${numPlayableCardsLeft}`);
    const totalValuePlayableCardsLeft = this.cards.reduce((v, card) => v + card.value*card.numLeft, 0);
    console.log(`Total value of playable cards left: ${totalValuePlayableCardsLeft}`);
    console.log(`average: ${totalValuePlayableCardsLeft/numPlayableCardsLeft}`);
    return Math.round(100*totalValuePlayableCardsLeft/numPlayableCardsLeft)/100
  }
  getMedianRemainingValue = () => {
    const cardsArrayExpanded = this.getFlattenedCardValues()
    console.log(`expanded array: ${cardsArrayExpanded}`)
    console.log(`type : ${typeof(cardsArrayExpanded[1])}`)
    const half = Math.floor(cardsArrayExpanded.length / 2);
    return (cardsArrayExpanded.length % 2
      ? cardsArrayExpanded[half]
      : (cardsArrayExpanded[half - 1] + cardsArrayExpanded[half]) / 2
    )
  }
  getFlattenedCardValues = () => {
    //Aces and Jokers are special values and don't contribute statistically to the game
    return [...this.cards].map(x => Array(x.numLeft).fill(x.value)).flat(Infinity).sort((a,b) => {a-b})
  }
  reset = () => {
    this.setStartingCards();
    console.log('resetting')
  }
  print = () => {
    console.log(this.cards)
  }
}

export default Pack