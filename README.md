# Simple react card counter

A simple app to keep track of cards in Play Your Cards Right.

The host pulls a card at random from a shuffled pack of 52 playing cards plus jokers.

The player must guess if the next card will be higher or lower. If they are correct, they proceed to the next card. If they are incorrect, the game ends. If the next card is the same value as the current card, that counts as a correct guess.

Aces are high or low, so automatically pass the next card.
2 is the lowest so it is always correct to choose higher.
Jokers automatically end the game.