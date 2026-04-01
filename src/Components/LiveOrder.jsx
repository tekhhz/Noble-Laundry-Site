import React from "react";

export const Row = ({children, spacing}) => {
    const childStyle = {
        marginLeft: `${spacing}px`
    }
    return(
        <div className="Row">
            {React.Children.map (children, (child, index) => {
                return React.cloneElement(child, {
                    style: {
                        ...child.props.style,
                        ...(index > 0 ? childStyle : {}),
                    },
                })
            } )}
        </div>
    )
}

export default function LiveOrder () {
    return (
        <div className="App">
            <Row>
                <p>Pizza Magarita</p>
                <p>2</p>
                <p>30$</p>
                <p>18:30</p>
                <p>John</p>
            </Row>
        </div>
    )
}

