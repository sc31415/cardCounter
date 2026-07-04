const strategyPicker  = (card,pack) => {
    console.log(`card: ${card}`)
    const numCardsLeft = pack.getNumCardsLeft()
    const remainingCardsValues = pack.getFlattenedCardValues()
    // We want number of cards with values strictly greater or less than card
    const numCardsAbove = remainingCardsValues.filter(value => value > card.value).length
    // Filter out Jokers and Aces (value of 0) since they affect the game independently of the previous card
    const numCardsBelow = remainingCardsValues.filter(value => (value < card.value) && (value > 0)).length
    const medianRemainingValue = pack.getMedianRemainingValue()
    console.log(`numCardsAbove: ${numCardsAbove}`)
    console.log(`numCardsBelow: ${numCardsBelow}`)
    let strategy;
    if (card) {
        console.log(`card name: ${card.name}`)
        if (["Ace","2"," "].includes(card.name)){
            strategy = "Pick any card"
        } else if (numCardsAbove > numCardsBelow) {
            strategy = "Go higher"
        } else if (numCardsAbove < numCardsBelow) {
            strategy = "Go lower"
        }
    } else {
        strategy = "Pick any card"
    }
    console.log(`strategy: ${strategy}`)
    return {
        strategy: strategy, 
        numCardsAbove: numCardsAbove, 
        numCardsBelow: numCardsBelow, 
        numCardsLeft: numCardsLeft,
        medianRemainingValue: medianRemainingValue,
    }
}

export default strategyPicker