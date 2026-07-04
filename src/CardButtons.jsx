import strategyPicker from "./strategyPicker"

const CardButtons = (
    {
      updateStrategy,
      updateLastCard, 
      ...props
    }
  ) => {
  const cards=props.pack.pack.cards
  const cardButtons = cards.map((card) => {
    return (
      <button
        key={card.name}
        type="button"
        className="counter"
        onClick={() => {
          props.pack.pack.reduceCount(card.name)
          updateLastCard(card)
          updateStrategy(strategyPicker(card, props.pack.pack))
        }
        }
      >
          {card.name}: {card.numLeft}
        </button>
    )
  })
    return (
        <>
            <ul>
                {cardButtons}
            </ul>
            <button
            onClick = {() => {
                props.pack.pack.reset()
                props.pack.pack.print()
                updateLastCard(' ')
            }}> Reset
            </button>
        </>
    )
}


export default CardButtons