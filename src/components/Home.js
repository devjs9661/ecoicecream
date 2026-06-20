import React, { useState } from "react";
import HeroSection from './HeroSection';


export const Home = (props) => {

    return (
        <div className="HomeContainer">
                     <HeroSection />
                    <section className="ice-cream-section" style={{padding: '2rem', background: '#fff', color: '#222', textAlign: 'center'}}>
                        <p style={{maxWidth: 900, margin: '0 auto', lineHeight: 1.6}}>
                            At Scoop & Smile, we handcraft small-batch ice cream using locally sourced milk
                            and seasonal ingredients. From timeless classics like vanilla bean and chocolate
                            to rotating specials like honey-lavender and salted caramel brownie, every scoop
                            is made fresh daily. Drop by for a cone, grab a pint to go, or book us for
                            your next event — happiness guaranteed by the spoonful.
                        </p>
                    </section>
        </div>
    )
}