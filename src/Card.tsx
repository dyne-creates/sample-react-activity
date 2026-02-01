import packet from './assets/packet.png'

function Card() {

    return (
        <div className="container">
            <div className="card">
                <img src={packet} className='profile' alt="profile-picture" />
                <h2>Dwayne</h2>
                <p>I am a BSIT student and play video games</p>
            </div>
        </div>

    )
}

export default Card