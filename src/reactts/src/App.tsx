import { lazy, Suspense } from 'react'
import './App.css'
import VishalCard from './components/VishalCard'
import { useFetch } from './hooks/useFetch'
const ItemList = lazy(()=>customDelay(import('./components/ItemList')))

const App = () => {

  const url = 'https://jsonplaceholder.typicode.com/todos/1'

  const stateData = useFetch(url)
  console.log(stateData)

  
  return (
    <div className='grid grid-cols-3 gap-5'>
      <VishalCard name='Vishal Dev' profession='Developer'/>
      <Suspense fallback = "Loading.....">
        <ItemList/>
      </Suspense>
    </div>
  )
}


export default App


const customDelay = (promise:any)=>{
  return new Promise(res=>{
    setTimeout(() => {
      res(promise)
    }, 2000);
  }).then(()=>promise)
}