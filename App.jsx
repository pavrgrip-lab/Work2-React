import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      liked: false
    };
  }

  toggleLike = () => {
    if (this.state.liked) {
      this.setState({
        count: this.state.count - 1,
        liked: false
      });
    } else {
      this.setState({
        count: this.state.count + 1,
        liked: true
      });
    }
  };

  render() {
    return (
      <div>
        <button onClick={this.toggleLike}>
          {this.state.liked ? "❤️ Лайк" : "🤍 Лайк"}
        </button>
        <p>Количество лайков: {this.state.count}</p>
      </div>
    );
  }
}

export default App;
