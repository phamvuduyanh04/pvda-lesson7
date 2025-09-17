import React from 'react'
import PvdaUseState from './components/PvdaUseState'
import PvdaListStudent from './components/PvdaListStudent'

export default function PvdaApp() {
  return (
    <div className='container border'>
        <h1>React Hook - Demo [Phạm Vũ Duy Anh]</h1>
        <hr/>

        <PvdaUseState />

        <PvdaListStudent />
    </div>
  )
}
