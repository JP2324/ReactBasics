function ProfilePicture() {
    const imageUrl = "./src/assets/image.jpg"
    const handleClick = ()=> console.log("ouch");
    
    return(
        <img src={imageUrl} alt="" width={300} onClick={handleClick}/>
    )
}

export default ProfilePicture