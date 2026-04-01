function Btn () {
    

         let darkModeOn = false
        var darkMode = <h1>Darkmode is turned on</h1>
        var lightMode =  <h1>Light mode is turned on</h1>
    
    function handleClick () {
        darkModeOn = !darkModeOn
        if (darkModeOn) {
            console.log('Light mode is now turned on')
        }else{
            console.log('Dark mode is now turned on')
        }
    }

    return (
        <div>
            {darkModeOn ? darkMode : lightMode}
            <button onClick={handleClick}>
                Click me
            </button>
        </div>
    )
}

export default Btn