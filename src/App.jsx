import Countries from './Components/Countries/Countries'


import './App.css'
import { Suspense } from 'react'



const countriesPromise =fetch(" https://openapi.programming-hero.com/api/all")
  .then(res => res.json())
  
function App() {


  return (
    <>
     
<Suspense fallback={<h2>Loading...</h2>}>
<Countries countriesPromise={countriesPromise}></Countries>
</Suspense>
    
    </>
  )
}

export default App
