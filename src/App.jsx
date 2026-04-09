import { useState } from 'react'
import Redis from './assets/redis.png'
import { Bot } from 'lucide-react';
import './App.css'

export default function App() {

return (
    <>
      <main>
        <header>
          <h1>Redis</h1> 
         <a href="https://redis.io/"> <img src={Redis} alt="" className='redis'/></a>
         <h2>Oque é Redis?</h2>
         <p>O Redis é um banco de dados que guarda informações na memória (RAM), sendo muito rápido. Ele é do tipo NoSQL e trabalha com dados como chave e valor.</p>
          <Bot  className='icon'/>
        </header>
        
      </main>
    </>
  )
}