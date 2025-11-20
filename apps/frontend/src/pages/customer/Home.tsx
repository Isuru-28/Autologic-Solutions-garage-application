import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Import carousel styles
import { Carousel } from 'react-responsive-carousel';

const Home: React.FC = () => {
    return (
        <div style={{ padding: '60px 100px 100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ maxWidth: '800px', width: '100%' }}>
                <Carousel
                    showArrows={true}
                    showThumbs={false}
                    infiniteLoop={true}
                    autoPlay={true}
                    interval={2000}
                    stopOnHover={true}
                    showStatus={false}
                >
                    <div>
                        <img src="https://www.motortrend.com/uploads/2022/08/2022-Bugatti-Chiron-Super-Sport-2-1.jpg" alt="Slide 1" />
                    </div>
                    <div>
                        <img src="https://carwow-uk-wp-3.imgix.net/18015-MC20BluInfinito-scaled-e1707920217641.jpg" alt="Slide 2" />
                    </div>
                    <div>
                        <img src="https://www.ford.com/is/image/content/dam/vdm_ford/live/en_us/ford/nameplate/mustang/2025/collections/dm/24_FRD_MST_60983_2.tif?croppathe=1_3x2&wid=900" alt="Slide 3" />
                    </div>
                    <div>
                        <img src="https://cdn.luxe.digital/media/20240102120747/most-expensive-cars-lamborghini-sesto-elemento-luxe-digital-1-780x520.jpg" alt="Slide 4" />
                    </div>
                </Carousel>
            </div>
        </div>
    );
}

export default Home;
