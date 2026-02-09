// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    secondsElapsed: 0,
    isRunning: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onStart = () => {
    const {isRunning} = this.state
    if (!isRunning) {
      this.timerId = setInterval(this.updateTime, 1000)
      this.setState({isRunning: true})
    }
  }

  onStop = () => {
    clearInterval(this.timerId)
    this.setState({isRunning: false})
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      secondsElapsed: 0,
      isRunning: false,
    })
  }

  updateTime = () => {
    this.setState(prevState => ({
      secondsElapsed: prevState.secondsElapsed + 1,
    }))
  }

  getTimeFormat = () => {
    const {secondsElapsed} = this.state
    const minutes = Math.floor(secondsElapsed / 60)
    const seconds = Math.floor(secondsElapsed % 60)

    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds

    return `${formattedMinutes}:${formattedSeconds}`
  }

  render() {
    const time = this.getTimeFormat()

    return (
      <div className="app-container">
        <div className="stopwatch-container">
          <h1 className="heading">Stopwatch</h1>
          <div className="timer-card">
            <div className="timer-display">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
                className="timer-image"
              />
              <p className="timer-text">Timer</p>
            </div>
            <h1 className="time">{time}</h1>
            <div className="buttons-container">
              <button
                type="button"
                className="start-btn"
                onClick={this.onStart}
              >
                Start
              </button>
              <button type="button" className="stop-btn" onClick={this.onStop}>
                Stop
              </button>
              <button
                type="button"
                className="reset-btn"
                onClick={this.onReset}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
