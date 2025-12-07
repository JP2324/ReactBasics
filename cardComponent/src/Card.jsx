function Card() {
    return(
        <div className="card">
            <img src="./src/assets/image.png" alt="profile picture" height={200} width={200} className="card-image"/>
            <h2 className="card-title">Jaymar</h2>
            <p className="card-text">I am a Computer Science Student and I love Coding</p>
        </div>
    );
}

export default Card