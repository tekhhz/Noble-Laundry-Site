function SideBar () {

const asideStyles = {
    background: 'azure',
    width: 'calc(10% - 10px)',
    marginLeft: '10px'
}

    return (
        <aside 
        className="sideBar-component" 
        style={asideStyles}>
            <h1>The sidebar texts</h1>
        </aside>
    )
}

export default SideBar