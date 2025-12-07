import PropTypes from 'prop-types'
function UserGreeting(props) {
    if(props.isLoggedIn){
        return <h2 className="welcome-message">Welcome {props.username}</h2>
    }else{
        return <h2 className="login-prompt">Please Log in to continue</h2>
    }

    // ternary operation can also be used 
}
UserGreeting.protoTypes={
    isLoggedIn : PropTypes.bool,
    username:PropTypes.string
}

export default UserGreeting