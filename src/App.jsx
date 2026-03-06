import Header from './components/Header';
import Results from './components/Results';
import UserInput from './components/UserInput';
import { useState } from 'react';

function App() {

  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 7,
    duration: 10
  });

  const validInput = userInput.duration >= 1;


  function handleChange(inputIdentifier, newValue) {
    setUserInput(
      prevUserInput => {
        return {
          ...prevUserInput,
          [inputIdentifier]: +newValue //put + before newValue to convert it from string to number, because event.target.value always return string.
        }
      }
    );
  }

  return (
    <>
      <Header />
      <UserInput userInputProp={userInput} onChange={handleChange} />
      {validInput ? <Results inputProp={userInput} /> : <p className='center'>Please enter valid numbers</p>}
    </>
  )
}

export default App
