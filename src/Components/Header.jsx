function Header () {

    function Names (Firstname, Surname){
        return (Firstname + " " + Surname)
    }

    return(
        <div>
            <h1>This is the head of the app</h1>
            <p>Result = {Names('Emmanuel', 'Karibo')}</p>
        </div>
    )
}

export default Header 