import React from 'react'

const Mheader = (propes) => {
    const { id } = propes;
    return (
        <h1>{`This is ${id} Screen ...!`}</h1>
    )
}

export default Mheader