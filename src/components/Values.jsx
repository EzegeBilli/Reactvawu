import Image from '../images/values.jpg'
import SectionHead from './SectionHead'
import { GiCutDiamond } from 'react-icons/gi'
import {values}  from '../data'
import Card from '../UI/Card'





const Values = () => {
  return (
    <section className="vaules">
        <div className="container values__container">
            <div className="values__left">
                <img src={Image} alt="Values Image" />
            </div>
            <div className="values__right">
                <SectionHead icon={<GiCutDiamond/>} title="Values" />
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet, quisquam. Molestias numquam sint, rerum laudantium sapiente aspernatur nihil ratione voluptatem minima nobis at consectetur, distinctio sunt! Ex iure hic id?
                </p>
                <div className="values__wrapper">
                    {
                        values.map(({id, icon, title, desc}) => {
                            return <Card key={id} className="values__value">
                                 <span>{icon}</span>
                                 <h4>{title}</h4>
                                 <small> {desc} </small>
                            </Card>
                        })
                    }
                </div>
            </div>
        </div>
    </section>
  )
}

export default Values