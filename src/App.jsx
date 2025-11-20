
import { Suspense } from 'react'
import './App.css'
import "./index.css"
import Bottles from '../public/bottles/bottles'


const bottlesPromise = fetch('../public/bottles.json').then(res => res.json());

function App() {


  return (
    <>
      
      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
     
    </>
  )
}

export default App
