import React from 'react'
import LaftContent from './LaftContent'
import RightContent from './rightContent'

const Page1Content = () => {
  return (
    <div className='py-10 flex gap-10 items-center h[90vh] px-18'>
        <LaftContent/>
        <RightContent/>
    </div>
  )
}

export default Page1Content