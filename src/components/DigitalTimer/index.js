import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    timeInSeconds: 25 * 60,
    isRunning: false,
    timerLimit: 25,
  }

  componentDidMount() {
    this.timerID = setInterval(this.tick, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerID)
  }

  tick = () => {
    const {isRunning, timeInSeconds} = this.state
    if (isRunning && timeInSeconds > 0) {
      this.setState({timeInSeconds: timeInSeconds - 1})
    }
  }

  startPauseTimer = () => {
    this.setState(prevState => ({isRunning: !prevState.isRunning}))
  }

  resetTimer = () => {
    this.setState({
      timeInSeconds: 25 * 60,
      isRunning: false,
    })
  }

  increaseLimit = () => {
    this.setState(prevState => {
      if (!prevState.isRunning) {
        return {
          timerLimit: prevState.timerLimit + 1,
          timeInSeconds: (prevState.timerLimit + 1) * 60,
        }
      }
      return {}
    })
  }

  decreaseLimit = () => {
    this.setState(prevState => {
      if (!prevState.isRunning && prevState.timerLimit > 1) {
        return {
          timerLimit: prevState.timerLimit - 1,
          timeInSeconds: (prevState.timerLimit - 1) * 60,
        }
      }
      return {}
    })
  }

  formatTime = totalSeconds => {
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const min = minutes < 10 ? `0${minutes}` : minutes
    const sec = seconds < 10 ? `0${seconds}` : seconds
    return `${min}:${sec}`
  }

  render() {
    const {timeInSeconds, isRunning, timerLimit} = this.state

    return (
      <div className="container">
        <h1>Digital Timer</h1>
        <div className="timer-container">
          <div className="left-container">
            <div className="timer">
              <h1>{this.formatTime(timeInSeconds)}</h1>
              <p>{isRunning ? 'Running' : 'Paused'}</p>
            </div>
          </div>
          <div className="right-container">
            <div className="start-reset">
              <div className="start">
                <button
                  type="button"
                  className="start"
                  onClick={this.startPauseTimer}
                >
                  <img
                    src={
                      isRunning
                        ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
                        : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
                    }
                    alt={isRunning ? 'pause icon' : 'play icon'}
                  />
                  {isRunning ? 'Pause' : 'Start'}
                </button>
              </div>
              <div className="reset">
                <button
                  className="reset"
                  onClick={this.resetTimer}
                  type="button"
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                  />
                  Reset
                </button>
              </div>
            </div>
            <p>Set Timer Limit</p>
            <div className="time-limit">
              <button
                className="button-decrease"
                onClick={this.decreaseLimit}
                type="button"
              >
                -
              </button>
              <button className="button-limit" type="button">
                <p>{timerLimit}</p>
              </button>
              <button
                className="button-increase"
                onClick={this.increaseLimit}
                type="button"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
