"use client"
import React from 'react'
import {useSession, signIn, signOut} from "next-auth/react"

import Link from 'next/link'

const Navbar = () => {
  const { data: session } = useSession()
   if (session) {
    return (
      <>
        Signed in as {session.user.email} <br />
        <button onClick={() => signOut()}>Sign out</button>
      </>
    )
  }

  return (
    <nav className='bg-gray-950 text-white flex justify-between px-4 h-16 items-center'>
        <div className="logo font-bold text-lg flex justify-center items-center">
          <img src="tea.gif" width={50} alt="" />
          <span className=''>Getmeachai</span>
          </div>
      {/* <ul className='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign Up</li>
        <li>Login</li>
      </ul> */}

      <div>
        <Link href={"/login"}>
        <button className='text-white bg-gradient-to-br from-pink-500 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200 dark:focus:ring-pink-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5' onClick={()=>{signIn("github")}}>Login</button></Link>
      </div>
    </nav>
  )
}

export default Navbar
