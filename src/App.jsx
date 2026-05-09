// App.jsx

import './App.css'
import Count from './count'
import Player from './Player';
import Boller from './Boller';
import User from './uesr';
import { Suspense } from 'react';
import Friend from './frind';

const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())

const fetchFriend = async () =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json();
}

function App() {

  const fetchPomis = fetchFriend();

  const handel = (num) =>{
    const newnum = num+5;
    alert(newnum)
  }

  return (
    <>
      <div>
        <h1>Get started</h1>
      </div>

      <Count></Count>

      <Player></Player>

      <Boller></Boller>

      {/* now no error */}   
      <Friend></Friend>

      <Suspense fallback={<h3>Loding......</h3>}>
        <User fetchUser={fetchUser}></User>
      </Suspense>

      <Suspense fallback={<h3>Friends are coming......</h3>}>
        <Friend fetchPomis={fetchPomis}></Friend>
      </Suspense>

      <div className="ticks"></div>

      <section id="spacer"></section>
    </>
  )
}      
export default App     