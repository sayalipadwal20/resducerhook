import { useReducer } from "react"

function reducer(state,action){ // state={count:0} , action={type:'increment'}
  if(action.type=='increment'){
    return{count:state.count+1}
  }
  else if (action.type=='decrement'){
    if(state.count>0){
      return{count:state.count-1}
    }
    else{
     // return{count: 'value should not be less than 0'}
     return{count: state.count-1}
    }
  }
  else{
    return{count:0}
  }
}


export default function App(){
  var initial={count:0}
  var [state,dispatch]=useReducer(reducer,initial) // dispatch===>{count:1} ===>state={count:1}
   
  if(state.count==-1){
    throw new Error();
  }
    return(
        <>
        <h1>{state.count}</h1>
        <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
        <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
        <button onClick={()=>dispatch({type:'reset'})}>Reset</button>
        </>
    )
}