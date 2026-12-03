import { useState } from 'react'
import './App.css'
import Settings from './features/settings/Settings'
import Button from './common/Button'
import List from './common/List'

function App() {

  return (
    <>
    <Settings/>

     <Button
        hebrewText="לחצי עליי"
        englishText="Click me"
        onClick={() => console.log('Button clicked')}
      />

      <List
        hebrewItems={['תפוח', 'בננה', 'ענבים']}
        englishItems={['Apple', 'Banana', 'Grapes']}
      />

    </>
  )
}

export default App
