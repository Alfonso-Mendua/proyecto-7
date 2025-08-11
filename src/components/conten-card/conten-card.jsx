import './style.css'
import Card from '../card/card'

function ContenCard() {
  return (
    <div className='cont-card'>
        <Card url="https://www.eluniverso.com/resizer/WVuVdE04p3fR_rvbMQMBWqSXOSE=/arc-anglerfish-arc2-prod-eluniverso/public/PIMSWBP4JRFV7DJZYNFPE73244.jpg" />
        <Card url="https://www.shutterstock.com/image-photo/silver-car-standing-parking-lot-600nw-2462850863.jpg" />
        <Card  url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7y8KegrAMUP2KcNfE5bguYoQ0rAR1-uxrQA&s"/>
    </div>
  )
}

export default ContenCard