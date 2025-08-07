import React from 'react'
import Cardprops from './Cardprops'
import cardImage1 from '../img/team_11.png'
import cardImage2 from '../img/team_21.png'
import cardImage3 from '../img/team_31.png'
import cardImage4 from '../img/team_41.png'
import cardImage5 from '../img/team_51.png'
import cardImage6 from '../img/team_61.png'
import cardImage7 from '../img/team_71.png'
import cardImage8 from '../img/team_21.png'
function Card() {

    const CardData = [
        { image: cardImage1, title: "FOUNDER", name: "Tony Williamson" },
        { image: cardImage2, title: "CEO", name: "Tony Williamson" },
        { image: cardImage3, title: "ADVISOR", name: "Tony Williamson" },
        { image: cardImage4, title: "DESIGNER", name: "Tony Williamson" },
        { image: cardImage5, title: "FOUNDER", name: "Tony Williamson" },
        { image: cardImage6, title: "CEO", name: "Tony Williamson" },
        { image: cardImage7, title: "ADVISOR", name: "Tony Williamson" },
        { image: cardImage8, title: "DESIGNER", name: "Tony Williamson" },

    ]

    return (
        <div>
            <div className="container pt-5">
                <h2 className='text-center pb-5'>Meet With Our Team</h2>
                <div className="row">
                    {
                        CardData.map((el) => {
                            return <Cardprops
                                image={el.image}
                                title={el.title}
                                name={el.name}
                            />
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Card
