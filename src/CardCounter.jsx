import { useState } from 'react'
import CardButtons from './CardButtons'
import Pack from './Pack'

const pack = new Pack()

pack.print()
const CardCounter = () => {
    const [lastCard, updateLastCard] = useState({'name':''})
    const [strategy, updateStrategy] = useState({})
    return(
    <section id="center">
        <div>
            <h1>Totally not card counting</h1>
            <p>
                There are {strategy.numCardsLeft} cards left <br/>
                Median remaining value: {strategy.medianRemainingValue} <br/>
                <br/>
                The last card drawn was {lastCard.name} <br/>
                Cards strictly above {lastCard.name}: {strategy.numCardsAbove} <br/>
                Cards strictly below {lastCard.name}: {strategy.numCardsBelow} <br/>
                <br/>
                {strategy.strategy}
            </p>
        </div>
        < CardButtons 
            pack={{ pack }} 
            updateStrategy={updateStrategy} 
            updateLastCard={updateLastCard}
        />
    </section>
    )
}

export default CardCounter