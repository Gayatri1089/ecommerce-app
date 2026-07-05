import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque exercitationem quidem dignissimos, autem ad voluptatem nihil magni eum perspiciatis natus facere cupiditate nobis quae corrupti inventore dicta. Quibusdam, enim ad!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati impedit tempore veniam optio, velit expedita dolor fugit itaque molestias, autem dicta facilis nihil ut in perspiciatis doloribus corporis dolorem illum!</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium fugit ratione quisquam soluta! Nisi illo vero adipisci expedita iure voluptatum dolore temporibus ut id quisquam. Rerum quaerat quos laborum sed.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance : </b>
          <p className='text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum natus iusto harum quibusdam quasi eos blanditiis, voluptate pariatur, sunt at autem doloribus vel a itaque inventore. Totam dolorem dolores consequatur?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience : </b>
          <p className='text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum natus iusto harum quibusdam quasi eos blanditiis, voluptate pariatur, sunt at autem doloribus vel a itaque inventore. Totam dolorem dolores consequatur?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service : </b>
          <p className='text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum natus iusto harum quibusdam quasi eos blanditiis, voluptate pariatur, sunt at autem doloribus vel a itaque inventore. Totam dolorem dolores consequatur?</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About