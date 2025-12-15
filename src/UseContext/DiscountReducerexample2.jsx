import React, { useReducer } from 'react'

const DiscountReducerexample2 = () => {

  const insitialDiscount = { discountApplied: false }

  const ReduceDis = (state, action) => {
    switch (action.type) {
      case "adddis":
        return { discountApplied: true }
      case "remove":
        return { discountApplied: false }
      case "resetdis":
        return insitialDiscount
      default:
        return state
    }
  }
  
  
  const [DiscountCart, ReduDiscount] = useReducer(ReduceDis, insitialDiscount)

  return (
    <div>
      <h1>Discount : {DiscountCart.discountApplied ? "Applied" : "Not Applied"}</h1>

      <button onClick={() => ReduDiscount({ type: 'adddis' })}>Add Discount</button>
      <button onClick={() => ReduDiscount({ type: 'remove' })}>Remove Discount</button>
      <button onClick={() => ReduDiscount({ type: 'resetdis' })}>Reset</button>
    </div>
  )
}

export default DiscountReducerexample2;
