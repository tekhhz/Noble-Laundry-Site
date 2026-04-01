export const Button = ({type, children, ...buttonprops}) => {
    const className = type === "primary" ? "PrimaryButton" : "SecondaryButton"
    return (
        <button className={`Button ${className}`} {...buttonprops}>{children}</button>
    )
}

export const LoginButton = ({type, children, buttonprops}) => {
    return(
        <Button
        type='secondary'
        {...buttonprops}
        onClick = {() => {alert("Logging In!")} }>
            {children}
        </Button>
    )
}

export default function LogSign () {
    return (
        <div>
            <header className="LogSign">Little Lemon rtestaurant</header>

            <Button type="primary" onClick = {()=> alert("Signing Up") }>Signup</Button>
            <Button type='secondary' onClick = {()=> alert("Logging in") }>Log in</Button>
        </div>
    )
}