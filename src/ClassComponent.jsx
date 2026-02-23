import { Component } from "react";

class ClassComponent extends Component{
    
    constructor(){
        super();
        this.n='sayali';
        this.state={department:'Tranining',designation:'CAH'}
    }
    change=()=>{
        this.setState({designation:'Center Academic Head'})
    }

    render(){
        return(
            <>
               <h1>Hello from class component</h1>
               <h3>My Name is: {this.state.n}</h3>
               <h3>Department: {this.state.department}</h3>
               <h3>Designation: {this.state.designation}</h3>
               <button onClick={this.change}>Click</button>
            
            </>
        )
    }
}
export default ClassComponent;