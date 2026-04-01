export const Button = ({children, backgroundColor}) => {
    return <button style={{backgroundColor}}>{children}</button>
}

export const Alert = ({children}) => {
    return
    <>
       <div className = "Overlay"/>
       <div className = "Alert">{children}</div>
    </>
}

export const DeleteButton = () => {
    return
    <Button backgroundColor='red'>Delete</Button>
}




export default function DialogueBox () {
    return
    <div className="Box">
        <header>Little Lemon restaurant</header>
        <Alert>
            <h4>Delete Account</h4>
            <p>Are you sure you want to delete account, you'll miss out on your favourite dellicacies</p>
            <DeleteButton/>
        </Alert>
    </div>
}


