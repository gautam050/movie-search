import { useState } from 'react'
export default function useLocalStorage(key, initialValue){
  const [state, setState] = useState(()=>{
    try{
      const s = localStorage.getItem(key)
      return s ? JSON.parse(s) : initialValue
    }catch(e){
      return initialValue
    }
  })
  const setValue = (val) => {
    try{
      const valueToStore = typeof val === 'function' ? val(state) : val
      setState(valueToStore)
      localStorage.setItem(key, JSON.stringify(valueToStore))
    }catch(e){ console.error(e) }
  }
  return [state, setValue]
}
