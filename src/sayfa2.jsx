
import React from 'react';

function Props1({ data }) {
    const { name, email, description, img } = data;

    return (
        <div className="prop-container">
            <img className="prop-image" src={img} alt={name} style={{ width: '200px', height: '200px', borderRadius: '30px' }} />
            <hr />
            <h4 className="prop-name">{name}</h4>
            <hr />

            <h3 className="prop-email">{email}</h3>
            <hr />
            <h5 className="prop-description"    >{description}</h5>
            <hr />
        </div>
    );



}

export { Props1 };