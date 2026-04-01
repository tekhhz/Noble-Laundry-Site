import { useState, useEffect, Children } from 'react'
import {useRef} from "react"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import './App.css'
import {Routes, Route, Link} from "react-router-dom"
import ReactPlayer from "react-player"

import LaundryNavbar from './Components/LaundryNavbar'
import LaundryHero from './Components/LaundryHero'
import LaundryServices from './Components/LaundryServices'
import LaundryPricing from './Components/LaundryPricing'
import LaundryWhyChooseUs from './Components/LaundryWhyChooseUs'
import LaundryContact from './Components/LaundryContact'
import LaundryFooter from './Components/LaundryFooter'


export default function App () {
  return (
    <div>
      <LaundryNavbar/>
      <LaundryHero />
      <LaundryServices />
      <LaundryPricing />
      <LaundryWhyChooseUs />
      <LaundryContact />
      <LaundryFooter />
    </div>
  )
}

