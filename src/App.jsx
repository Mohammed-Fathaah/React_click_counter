import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count:0
    };
  }
  increaseCount = () => {
    this.setState({
      count:this.state.count+1
    });
  };
  render(){
    return (
      <>
        <p>Count is {this.state.count}</p>
        <button onClick={this.increaseCount}>Count</button>
      </>
    );
  }
}
export default App;