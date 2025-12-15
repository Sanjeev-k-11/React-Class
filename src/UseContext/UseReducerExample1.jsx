

import React, { useReducer } from 'react'

 const UseReducerExample1 = () => {

    const initialCartState = {count:0}

    const reducerCart = (state,action)=>{
        switch(action.type){
            case 'addcart':
                return {count:state.count+action.value};     
            case 'removeCart':
                return {count:state.count<=0?0:state.count-1};
            case 'resetcart':
                return initialCartState;
            default:
                return state;
            
        }
    }

    const [cartState,dispatchChar]=useReducer(reducerCart,initialCartState)

  return (
    <div>
        <h1>Cart :{cartState.count}</h1>
        <button onClick={()=> dispatchChar({type:'addcart', value:9})}>Add to cart</button>
        <button onClick={()=> dispatchChar({type:'removeCart'})}>Remove froom cart</button>
        <button onClick={()=> dispatchChar({type:'resetcart'})}>reset cart</button>
    </div>
  )
}

export default UseReducerExample1;