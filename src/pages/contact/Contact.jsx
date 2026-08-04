import Header from '../../components/Header'
import HeaderImage from '../../images/header_bg_2.jpg'
import {MdEmail} from 'react-icons/md'
import {BsMessenger} from 'react-icons/bs'
import {IoLogoWhatsapp} from 'react-icons/io'

import './contact.css'

const Contact = () => {
  return (
    <>
    <Header title="Get In Touch"  image={HeaderImage} >
      paragraph="Fruge itaque dictumu, ad meet praesentium ducisunt sit, assumenda nihil officia totam, animi culpa 
      nobis nemo natus doloremque?"
      </Header> 
    <section id="contact">      
      <div className="container contact__container">
        <div className="contact__wrapper">
          <a href="mailto:support@gator.com" target="_blank" rel="noreferrer noopener"><MdEmail/></a>
          <a href="http://m.me/ernest.achiever" target="_blank" rel="noreferrer noopener"><BsMessenger/></a>
          <a href="https://wa.me//+233557293546" target="_blank" rel="noreferrer noopener"><IoLogoWhatsapp/></a>
        </div>
      </div>
    </section>
    </>
  )
}

export default Contact