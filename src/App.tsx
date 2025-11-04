import './App.css'
import { MeditationQuiz } from './components/MeditationQuiz/QuizContainer'

function App() {
  return (
    <div>
      <MeditationQuiz onComplete={(p) => console.log('User personality:', p)} theme="light" />
    </div>
  )
}

export default App
